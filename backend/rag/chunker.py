"""
Lit les fichiers Markdown scrapés et les découpe en chunks textuels avec métadonnées.
"""

from __future__ import annotations

import re
from dataclasses import dataclass, field
from pathlib import Path

KNOWLEDGE_ROOT = Path(__file__).parent / "knowledge"

# Limites de taille (en mots)
CHUNK_MAX_WORDS = 400
CHUNK_MIN_WORDS = 40


@dataclass
class Chunk:
    text: str
    source: str        # URL d'origine
    title: str         # Titre de la page
    origin: str        # "cy-tech" ou "cy-universite"
    chunk_index: int
    doc_id: str        # nom du fichier sans extension


def _parse_frontmatter(raw: str) -> tuple[dict, str]:
    """Extrait le frontmatter YAML simple (source/title) et le corps du document."""
    if not raw.startswith("---"):
        return {}, raw
    end = raw.find("---", 3)
    if end == -1:
        return {}, raw
    header = raw[3:end].strip()
    body = raw[end + 3:].strip()
    meta: dict[str, str] = {}
    for line in header.splitlines():
        if ":" in line:
            key, _, val = line.partition(":")
            meta[key.strip()] = val.strip()
    return meta, body


def _clean_body(body: str) -> str:
    """Supprime les lignes redondantes et le bruit de navigation."""
    lines = []
    seen: set[str] = set()
    for line in body.splitlines():
        stripped = line.strip()
        # Ignore lignes vides dupliquées ou très courtes (artefacts de nav)
        if stripped in seen and len(stripped) < 60:
            continue
        seen.add(stripped)
        lines.append(line)
    return "\n".join(lines)


def _split_by_headers(body: str) -> list[str]:
    """Découpe le corps MD sur les titres ## et ###."""
    pattern = re.compile(r"^#{2,3}\s+.+", re.MULTILINE)
    positions = [m.start() for m in pattern.finditer(body)] + [len(body)]
    sections: list[str] = []
    start = 0
    for pos in positions:
        chunk = body[start:pos].strip()
        if chunk:
            sections.append(chunk)
        start = pos
    return sections if sections else [body.strip()]


def _word_count(text: str) -> int:
    return len(text.split())


def _split_by_words(text: str, max_words: int, overlap: int = 50) -> list[str]:
    """Découpe un texte long en fenêtres glissantes (fallback si section trop grande)."""
    words = text.split()
    chunks = []
    i = 0
    while i < len(words):
        window = words[i : i + max_words]
        chunks.append(" ".join(window))
        i += max_words - overlap
    return chunks


def chunk_file(path: Path, origin: str) -> list[Chunk]:
    raw = path.read_text(encoding="utf-8", errors="ignore")
    meta, body = _parse_frontmatter(raw)
    body = _clean_body(body)

    source = meta.get("source", str(path))
    title = meta.get("title", path.stem)
    doc_id = path.stem

    sections = _split_by_headers(body)

    raw_chunks: list[str] = []
    buffer = ""
    for section in sections:
        if _word_count(buffer) + _word_count(section) <= CHUNK_MAX_WORDS:
            buffer = (buffer + "\n\n" + section).strip()
        else:
            if buffer:
                raw_chunks.append(buffer)
            # Si la section elle-même dépasse la limite, on la fragmente
            if _word_count(section) > CHUNK_MAX_WORDS:
                raw_chunks.extend(_split_by_words(section, CHUNK_MAX_WORDS))
                buffer = ""
            else:
                buffer = section
    if buffer:
        raw_chunks.append(buffer)

    return [
        Chunk(
            text=text,
            source=source,
            title=title,
            origin=origin,
            chunk_index=i,
            doc_id=doc_id,
        )
        for i, text in enumerate(raw_chunks)
        if _word_count(text) >= CHUNK_MIN_WORDS
    ]


def load_all_chunks() -> list[Chunk]:
    """Charge et découpe tous les fichiers des deux sources."""
    chunks: list[Chunk] = []
    for origin_dir in KNOWLEDGE_ROOT.iterdir():
        if not origin_dir.is_dir():
            continue
        origin = origin_dir.name  # "cy-tech" ou "cy-universite"
        for md_file in sorted(origin_dir.glob("*.md")):
            chunks.extend(chunk_file(md_file, origin))
    return chunks


if __name__ == "__main__":
    all_chunks = load_all_chunks()
    print(f"Total chunks générés : {len(all_chunks)}")
    # Aperçu
    for c in all_chunks[:3]:
        print(f"\n[{c.origin}] {c.title} — chunk {c.chunk_index}")
        print(c.text[:200])
