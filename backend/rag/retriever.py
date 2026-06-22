"""
Retriever : interroge ChromaDB pour trouver les chunks les plus pertinents.
Chargé en singleton pour éviter de recharger le modèle à chaque requête.
"""

from __future__ import annotations

from dataclasses import dataclass
from pathlib import Path
from functools import lru_cache

import logging

import chromadb
from chromadb.config import Settings as ChromaSettings
from sentence_transformers import SentenceTransformer

# Supprime le bruit de télémétrie ChromaDB
logging.getLogger("chromadb.telemetry").setLevel(logging.ERROR)

CHROMA_PATH = Path(__file__).parent / "chroma_db"
COLLECTION_NAME = "cy_knowledge"
EMBED_MODEL = "paraphrase-multilingual-mpnet-base-v2"

# Seuil de distance cosinus au-delà duquel le chunk est ignoré (0 = identique, 1 = opposé)
# Calibré à 0.55 : couvre les fiches manuelles et les chunks Moodle/ENT (~0.47-0.53)
# L'expansion de requête dans llm_client.py compense pour les termes rares
DISTANCE_THRESHOLD = 0.55


@dataclass
class RetrievedChunk:
    text: str
    source: str
    title: str
    origin: str
    score: float  # distance cosinus (plus bas = plus pertinent)


@lru_cache(maxsize=1)
def _get_model() -> SentenceTransformer:
    return SentenceTransformer(EMBED_MODEL)


@lru_cache(maxsize=1)
def _get_collection():
    client = chromadb.PersistentClient(
        path=str(CHROMA_PATH),
        settings=ChromaSettings(anonymized_telemetry=False),
    )
    return client.get_collection(COLLECTION_NAME)


def retrieve(query: str, k: int = 5) -> list[RetrievedChunk]:
    """
    Retourne les k chunks les plus proches de la requête.
    Filtre les chunks trop éloignés (score > DISTANCE_THRESHOLD).
    """
    model = _get_model()
    embedding = model.encode(query, normalize_embeddings=True).tolist()

    collection = _get_collection()
    results = collection.query(
        query_embeddings=[embedding],
        n_results=k,
        include=["documents", "metadatas", "distances"],
    )

    chunks: list[RetrievedChunk] = []
    for doc, meta, dist in zip(
        results["documents"][0],
        results["metadatas"][0],
        results["distances"][0],
    ):
        if dist <= DISTANCE_THRESHOLD:
            chunks.append(
                RetrievedChunk(
                    text=doc,
                    source=meta.get("source", ""),
                    title=meta.get("title", ""),
                    origin=meta.get("origin", ""),
                    score=round(dist, 4),
                )
            )

    return chunks


def format_context(chunks: list[RetrievedChunk]) -> str:
    """
    Formate les chunks récupérés en un bloc de contexte injectable dans le prompt.
    Retourne une chaîne vide si aucun chunk pertinent.
    """
    if not chunks:
        return ""
    parts = []
    for i, c in enumerate(chunks, 1):
        parts.append(
            f"[Source {i} — {c.title}]({c.source})\n{c.text}"
        )
    return "\n\n---\n\n".join(parts)
