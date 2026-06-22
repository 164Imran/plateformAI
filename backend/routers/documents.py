"""
Router pour l'upload et l'indexation de documents dans la base de connaissances RAG.

Workflow :
1. Upload du fichier (PDF / DOCX / PPTX / MD / TXT)
2. Conversion one-time → Markdown via backend.ingestion.converter
3. Sauvegarde dans backend/rag/knowledge/uploads/ avec frontmatter
4. Chunking via le chunker existant
5. Embedding + insertion dans ChromaDB (collection cy_knowledge)
6. Suppression du fichier temporaire

L'indexation est synchrone pour garder la simplicité ; déporter en background
task si les temps de traitement deviennent trop longs (> 30 s).
"""

from __future__ import annotations

import asyncio
import hashlib
import os
import re
import tempfile
import logging
from pathlib import Path

import chromadb
from chromadb.config import Settings as ChromaSettings
from fastapi import APIRouter, Depends, HTTPException, UploadFile

from backend.ingestion.converter import to_markdown, SUPPORTED_EXTENSIONS
from backend.rag.chunker import chunk_file
from backend.rag.indexer import CHROMA_PATH, COLLECTION_NAME
from backend.rag.retriever import _get_collection, _get_model
from backend.models.user import User
from backend.routers.auth import get_admin_user

logger = logging.getLogger(__name__)

router = APIRouter(prefix="/documents", tags=["documents"])

# Répertoire où les markdowns uploadés sont sauvegardés
UPLOADS_DIR = Path(__file__).parent.parent / "rag" / "knowledge" / "uploads"
UPLOADS_DIR.mkdir(parents=True, exist_ok=True)

# Taille max de fichier : 20 Mo
MAX_FILE_SIZE = 20 * 1024 * 1024


def _safe_stem(filename: str) -> str:
    """Génère un nom de fichier sûr (sans caractères spéciaux) à partir du nom original."""
    stem = Path(filename).stem
    slug = re.sub(r"[^\w\-]", "_", stem).lower()[:80]
    return slug or "document"


async def _index_document(markdown: str, filename: str, user_email: str) -> int:
    """
    Sauvegarde le Markdown dans le répertoire uploads et l'indexe dans ChromaDB.

    Returns:
        Nombre de chunks ajoutés à ChromaDB.
    """
    # 1. Générer un nom de fichier déterministe (évite les doublons)
    slug = _safe_stem(filename)
    content_hash = hashlib.md5(markdown.encode()).hexdigest()[:8]
    md_path = UPLOADS_DIR / f"{slug}_{content_hash}.md"

    # 2. Écrire avec frontmatter minimal — source sans email (ID aléatoire par document, non réversible)
    uploader_hash = hashlib.sha256(os.urandom(16) + user_email.encode()).hexdigest()[:12]
    frontmatter = f"---\nsource: upload:{uploader_hash}\ntitle: {Path(filename).stem}\n---\n\n"
    md_path.write_text(frontmatter + markdown, encoding="utf-8")

    # 3. Chunker — réutilise le chunker existant
    chunks = chunk_file(md_path, origin="uploads")
    if not chunks:
        logger.warning("Document '%s' a produit 0 chunks (trop court ou vide).", filename)
        return 0

    # 4. Embedding + insertion dans ChromaDB (dans un thread pour ne pas bloquer l'event loop)
    def _embed_and_insert() -> int:
        chroma_client = chromadb.PersistentClient(
            path=str(CHROMA_PATH),
            settings=ChromaSettings(anonymized_telemetry=False),
        )
        collection = chroma_client.get_or_create_collection(
            name=COLLECTION_NAME,
            metadata={"hnsw:space": "cosine"},
        )

        # Réutilise le singleton depuis retriever.py — évite de recharger 500MB à chaque upload
        model = _get_model()

        # IDs déterministes pour éviter les doublons
        chunk_ids = [
            hashlib.md5(f"{c.doc_id}::{c.chunk_index}::{c.text[:80]}".encode()).hexdigest()
            for c in chunks
        ]
        existing_ids = set(collection.get(ids=chunk_ids, include=[])["ids"])
        new_chunks = [(cid, c) for cid, c in zip(chunk_ids, chunks) if cid not in existing_ids]

        if not new_chunks:
            return 0

        ids = [cid for cid, _ in new_chunks]
        texts = [c.text for _, c in new_chunks]
        metadatas = [
            {
                "source": c.source,
                "title": c.title,
                "origin": c.origin,
                "chunk_index": c.chunk_index,
                "doc_id": c.doc_id,
            }
            for _, c in new_chunks
        ]
        embeddings = model.encode(texts, normalize_embeddings=True).tolist()
        collection.add(ids=ids, embeddings=embeddings, documents=texts, metadatas=metadatas)
        return len(ids)

    added = await asyncio.to_thread(_embed_and_insert)

    # Vide le cache ChromaDB pour que le document soit immédiatement retrievable
    # sans redémarrer le serveur (RAG-1)
    _get_collection.cache_clear()

    logger.info("Document '%s' : %d chunks ajoutés à ChromaDB.", filename, added)
    return added


@router.post("/upload")
async def upload_document(
    file: UploadFile,
    current: User = Depends(get_admin_user),
):
    """
    Upload un document, le convertit en Markdown et l'indexe dans le RAG.

    Formats acceptés : PDF, DOCX, PPTX, MD, TXT (max 20 Mo).
    """
    # Vérification extension
    ext = Path(file.filename or "").suffix.lower()
    if ext not in SUPPORTED_EXTENSIONS:
        raise HTTPException(
            status_code=400,
            detail=f"Format non supporté : '{ext}'. "
                   f"Formats acceptés : {', '.join(sorted(SUPPORTED_EXTENSIONS))}",
        )

    # Vérification de taille via Content-Length AVANT lecture complète en RAM
    content_length = file.headers.get("content-length") if file.headers else None
    if content_length and int(content_length) > MAX_FILE_SIZE:
        raise HTTPException(
            status_code=413,
            detail=f"Fichier trop volumineux ({int(content_length) // 1024} Ko). Maximum : 20 Mo.",
        )
    # Lecture bornée : lit par chunks pour ne pas charger un fichier géant d'un coup
    chunks_read: list[bytes] = []
    total = 0
    async for chunk in file:
        total += len(chunk)
        if total > MAX_FILE_SIZE:
            raise HTTPException(
                status_code=413,
                detail=f"Fichier trop volumineux (> 20 Mo).",
            )
        chunks_read.append(chunk)
    content = b"".join(chunks_read)

    # Sauvegarde temporaire
    with tempfile.NamedTemporaryFile(delete=False, suffix=ext) as tmp:
        tmp.write(content)
        tmp_path = tmp.name

    try:
        # Conversion → Markdown
        markdown = to_markdown(tmp_path, file.filename or "document")
    except ValueError as e:
        raise HTTPException(status_code=400, detail=str(e))
    finally:
        os.remove(tmp_path)

    if not markdown.strip():
        raise HTTPException(
            status_code=422,
            detail=(
                "Le document est vide ou scanné sans couche texte. "
                "Pour les PDFs scannés, une version OCR est nécessaire."
            ),
        )

    # Indexation dans ChromaDB
    chunks_added = await _index_document(markdown, file.filename or "document", current.email)

    # Retourner le contenu extrait (tronqué à 12 000 chars ≈ 3 000 tokens)
    # pour que le frontend l'injecte directement dans le message → le modèle
    # peut lire le document sans dépendre du retrieval sémantique.
    MAX_CONTENT_CHARS = 12_000
    content_preview = markdown[:MAX_CONTENT_CHARS]
    truncated = len(markdown) > MAX_CONTENT_CHARS

    return {
        "status": "indexed",
        "filename": file.filename,
        "chunks_added": chunks_added,
        "message": (
            f"{chunks_added} nouveaux chunks indexés."
            if chunks_added > 0
            else "Document déjà indexé (aucun nouveau chunk)."
        ),
        "content": content_preview,
        "truncated": truncated,
    }


@router.get("/uploads")
async def list_uploads(current: User = Depends(get_admin_user)):
    """Liste les documents uploadés dans la base de connaissances."""
    files = sorted(UPLOADS_DIR.glob("*.md"))
    return {
        "count": len(files),
        "files": [
            {
                "filename": f.name,
                "size_kb": round(f.stat().st_size / 1024, 1),
            }
            for f in files
        ],
    }
