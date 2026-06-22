"""
Convertisseur de documents → Markdown.

Principe : conversion one-time à l'upload.
Le Markdown résultant est ce qui est stocké dans ChromaDB.
Le fichier original est supprimé après conversion.
Gain estimé : ~23% sur les tokens input vs envoi brut.

Formats supportés : PDF, DOCX, PPTX, MD, TXT
"""

from pathlib import Path

import fitz          # pymupdf
from docx import Document
from pptx import Presentation

SUPPORTED_EXTENSIONS = {".pdf", ".docx", ".pptx", ".md", ".txt"}


def to_markdown(file_path: str, filename: str) -> str:
    """
    Convertit un document en Markdown.
    Appelé une seule fois à l'upload — le résultat est ce qui est indexé.

    Args:
        file_path: chemin absolu vers le fichier temporaire
        filename: nom original du fichier (utilisé pour détecter l'extension)

    Returns:
        Contenu Markdown extrait

    Raises:
        ValueError: si le format n'est pas supporté
    """
    ext = Path(filename).suffix.lower()

    if ext not in SUPPORTED_EXTENSIONS:
        raise ValueError(
            f"Format non supporté : {ext}. "
            f"Formats acceptés : {', '.join(sorted(SUPPORTED_EXTENSIONS))}"
        )

    match ext:
        case ".pdf":
            return _pdf_to_md(file_path)
        case ".docx":
            return _docx_to_md(file_path)
        case ".pptx":
            return _pptx_to_md(file_path)
        case ".md" | ".txt":
            with open(file_path, "r", encoding="utf-8", errors="replace") as f:
                return f.read()
        case _:
            raise ValueError(
                f"Format non supporté : {ext}. "
                f"Formats acceptés : {', '.join(sorted(SUPPORTED_EXTENSIONS))}"
            )


def _pdf_to_md(path: str) -> str:
    """
    Extraction texte natif via pymupdf.

    Si le PDF est scanné (pas de couche texte), le contenu sera vide —
    dans ce cas, la fonction retourne une chaîne vide.
    La gestion OCR (Pixtral) est hors scope MVP.
    """
    doc = fitz.open(path)
    pages = []
    for i, page in enumerate(doc):
        text = page.get_text("text").strip()
        if text:
            pages.append(f"## Page {i + 1}\n\n{text}")

    if not pages:
        # PDF scanné sans couche texte — à traiter manuellement
        return ""

    return "\n\n".join(pages)


def _docx_to_md(path: str) -> str:
    """
    Conversion DOCX → Markdown en préservant la hiérarchie des titres.
    Les tableaux sont ignorés dans cette version (V2 si besoin).
    """
    doc = Document(path)
    lines = []
    for para in doc.paragraphs:
        style = para.style.name
        text = para.text.strip()
        if not text:
            continue
        if "Heading 1" in style:
            lines.append(f"# {text}")
        elif "Heading 2" in style:
            lines.append(f"## {text}")
        elif "Heading 3" in style:
            lines.append(f"### {text}")
        else:
            lines.append(text)
    return "\n\n".join(lines)


def _pptx_to_md(path: str) -> str:
    """
    Extraction du texte de chaque slide.
    Chaque slide devient une section H2.
    """
    prs = Presentation(path)
    slides = []
    for i, slide in enumerate(prs.slides):
        content = [f"## Slide {i + 1}"]
        for shape in slide.shapes:
            if shape.has_text_frame:
                for para in shape.text_frame.paragraphs:
                    text = para.text.strip()
                    if text:
                        content.append(text)
        if len(content) > 1:  # au moins du contenu en dehors du titre de slide
            slides.append("\n\n".join(content))
    return "\n\n---\n\n".join(slides)
