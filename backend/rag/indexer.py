"""
Indexe tous les chunks dans ChromaDB avec des embeddings multilingues.
À lancer une seule fois (ou après un nouveau scraping) :
    python -m backend.rag.indexer
"""

from __future__ import annotations

import hashlib
from pathlib import Path

import logging

import chromadb
from chromadb.config import Settings as ChromaSettings

logging.getLogger("chromadb.telemetry").setLevel(logging.ERROR)
from sentence_transformers import SentenceTransformer

from backend.rag.chunker import Chunk, load_all_chunks

CHROMA_PATH = Path(__file__).parent / "chroma_db"
COLLECTION_NAME = "cy_knowledge"
EMBED_MODEL = "paraphrase-multilingual-mpnet-base-v2"

# Taille des batchs pour l'embedding (évite les pics mémoire)
BATCH_SIZE = 64


def _chunk_id(chunk: Chunk) -> str:
    """ID déterministe basé sur le contenu pour éviter les doublons à la réindexation."""
    raw = f"{chunk.doc_id}::{chunk.chunk_index}::{chunk.text[:80]}"
    return hashlib.md5(raw.encode()).hexdigest()


def build_index(force: bool = False) -> None:
    client = chromadb.PersistentClient(
        path=str(CHROMA_PATH),
        settings=ChromaSettings(anonymized_telemetry=False),
    )

    if force:
        try:
            client.delete_collection(COLLECTION_NAME)
            print("Collection existante supprimée.")
        except Exception:
            pass

    collection = client.get_or_create_collection(
        name=COLLECTION_NAME,
        metadata={"hnsw:space": "cosine"},
    )

    print(f"Chargement des chunks…")
    chunks = load_all_chunks()
    print(f"{len(chunks)} chunks chargés.")

    # Filtrer ceux déjà indexés — ne vérifie que les IDs candidats, pas toute la collection
    candidate_ids = [_chunk_id(c) for c in chunks]
    existing_ids = set(collection.get(ids=candidate_ids, include=[])["ids"])
    new_chunks = [c for c, cid in zip(chunks, candidate_ids) if cid not in existing_ids]
    if not new_chunks:
        print("Aucun nouveau chunk à indexer.")
        return
    print(f"{len(new_chunks)} nouveaux chunks à embedder…")

    model = SentenceTransformer(EMBED_MODEL)

    for batch_start in range(0, len(new_chunks), BATCH_SIZE):
        batch = new_chunks[batch_start : batch_start + BATCH_SIZE]
        texts = [c.text for c in batch]
        embeddings = model.encode(texts, show_progress_bar=False, normalize_embeddings=True)

        collection.add(
            ids=[_chunk_id(c) for c in batch],
            embeddings=embeddings.tolist(),
            documents=texts,
            metadatas=[
                {
                    "source": c.source,
                    "title": c.title,
                    "origin": c.origin,
                    "chunk_index": c.chunk_index,
                    "doc_id": c.doc_id,
                }
                for c in batch
            ],
        )
        done = min(batch_start + BATCH_SIZE, len(new_chunks))
        print(f"  {done}/{len(new_chunks)} chunks indexés…", end="\r")

    print(f"\nIndexation terminée. Collection : {collection.count()} documents au total.")


if __name__ == "__main__":
    import argparse

    parser = argparse.ArgumentParser(description="Indexe les docs CY dans ChromaDB")
    parser.add_argument("--force", action="store_true", help="Réindexe tout depuis zéro")
    args = parser.parse_args()
    build_index(force=args.force)
