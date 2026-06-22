# AAC Platform — Plan de développement complet (CLAUDE.md)
Version post-audit — remplace toutes les versions précédentes.
Intègre les résultats de l'audit complet du codebase (Mai 2026).

---

## ⚡ ÉTAT ACTUEL : PHASE 0 — DEV SOLO GRATUIT

**Modèle LLM utilisé actuellement : Gemini 2.0 Flash via Google AI Studio (gratuit, 1500 req/jour).**
Aucun appel à un modèle payant ne doit être fait à ce stade.
Anthropic Haiku 4.5 sera utilisé UNIQUEMENT à partir de la Phase 2
(lancement public aux étudiants).

Toutes les variables `.env` doivent pointer vers Gemini :
```bash
LLM_BASE_URL=https://generativelanguage.googleapis.com/v1beta/openai/
LLM_API_KEY=...                      # depuis aistudio.google.com
LLM_MODEL=gemini-2.0-flash
```

---

## 🚨 CORRECTIONS PRIORITAIRES — ISSUES D'AUDIT (À FAIRE AVANT TOUT DÉPLOIEMENT)

L'audit complet du codebase a révélé les problèmes suivants. Ils sont classés
par priorité décroissante. Aucune ouverture aux étudiants sans que les
CRITICAL et HIGH soient résolus.

### PRIORITÉ 1 — SÉCURITÉ CRITIQUE

**[SEC-1] Clé API Groq committée dans .env (CRITICAL)**
- Un `LLM_API_KEY` en clair et un `SECRET_KEY=dev_secret_change_me` sont dans
  le dépôt git — toute personne ayant accès au repo peut forger des JWT et
  consommer le quota Groq sans limite.
- Actions immédiates :
  1. Révoquer la clé Groq depuis le dashboard Groq maintenant
  2. `echo ".env" >> .gitignore`
  3. Créer `.env.example` avec des valeurs placeholder
  4. Purger l'historique git : `git filter-repo --path .env --invert-paths`
  5. Générer un nouveau `SECRET_KEY` : `openssl rand -hex 32`
- **Règle permanente : jamais de credentials réels dans le dépôt, même en privé.**

**[SEC-2] XSS via dangerouslySetInnerHTML sur les réponses LLM (CRITICAL)**
- `components/chat/assistant-message.tsx` applique une regex `**bold**` →
  `<strong>` puis render via `dangerouslySetInnerHTML`. Le LLM contrôle
  ce contenu. Une réponse prompt-injectée peut exécuter du JavaScript et
  voler le JWT depuis localStorage.
- Fix : remplacer le renderer custom par `react-markdown` +
  `rehype-sanitize`. Voir Section 9 (Frontend) pour l'implémentation complète.
- **Ne jamais utiliser dangerouslySetInnerHTML sur du contenu LLM.**

**[SEC-3] Upload de documents accessible à tout utilisateur authentifié (CRITICAL)**
- N'importe quel étudiant peut uploader un fichier contenant de fausses
  informations (fausses dates d'examen, mauvaises procédures) qui sera indexé
  dans la collection ChromaDB partagée et retourné à tous les utilisateurs via RAG.
- Fix : dans `routers/documents.py:126`, changer `Depends(get_current_user)`
  en `Depends(get_admin_user)`. Une ligne.

### PRIORITÉ 2 — SÉCURITÉ HAUTE

**[SEC-4] JWT stocké dans localStorage (HIGH)**
- `lib/api.ts` stocke le token en localStorage, lisible par tout JS de la page.
  Combiné à SEC-2, c'est un vecteur de hijacking de session complet.
- Fix : stocker les tokens dans des cookies `httpOnly` (Set-Cookie côté FastAPI,
  lecture automatique côté navigateur, invisible au JavaScript).

**[SEC-5] Pas de rate limiting sur les endpoints d'authentification (HIGH)**
- `/auth/token` et `/auth/register` n'ont aucune protection brute-force.
- Fix : ajouter `slowapi` (middleware FastAPI) — 10 req/min par IP sur `/auth/token`.
```bash
pip install slowapi
```
```python
# main.py
from slowapi import Limiter, _rate_limit_exceeded_handler
from slowapi.util import get_remote_address
from slowapi.errors import RateLimitExceeded

limiter = Limiter(key_func=get_remote_address)
app.state.limiter = limiter
app.add_exception_handler(RateLimitExceeded, _rate_limit_exceeded_handler)

# routers/auth.py
@router.post("/token")
@limiter.limit("10/minute")
async def login(request: Request, ...):
    ...
```

**[SEC-6] Pas de validation de taille sur les messages chat (HIGH)**
- Un utilisateur peut envoyer un message de 500 000 tokens, épuisant le quota
  journalier Groq en une requête.
- Fix dans `schemas/chat.py` :
```python
class MessageIn(BaseModel):
    role: str
    content: str = Field(..., max_length=32000)

class ChatRequest(BaseModel):
    messages: list[MessageIn] = Field(..., max_items=50)
    mode: str = "chat"
```

**[SEC-7] CORS hardcodé sur localhost (MEDIUM)**
- `main.py` liste localhost:3000/3001 en dur. En déploiement réel, le frontend
  sera bloqué à moins d'éditer le code.
- Fix : ajouter `frontend_url: str = "http://localhost:3000"` dans `config.py`
  et construire la liste CORS dynamiquement depuis les settings.

### PRIORITÉ 3 — ARCHITECTURE

**[ARCH-1] SQLite sans WAL (HIGH)**
- Sous charge concurrente (même 10 utilisateurs simultanés), les écritures
  seront sérialisées et provoqueront des pics de latence.
- Fix immédiat (dev) : ajouter dans `database.py` après création du moteur :
```python
from sqlalchemy import event

@event.listens_for(engine.sync_engine, "connect")
def set_sqlite_pragma(dbapi_connection, connection_record):
    cursor = dbapi_connection.cursor()
    cursor.execute("PRAGMA journal_mode=WAL")
    cursor.execute("PRAGMA synchronous=NORMAL")
    cursor.close()
```
- Fix long terme (Phase 2+) : migrer vers PostgreSQL + asyncpg.

**[ARCH-2] Alembic installé mais pas configuré (HIGH)**
- `database.py` utilise `create_all()` au démarrage — tout changement de schéma
  sur une instance déployée nécessite une intervention manuelle ou une perte de
  données.
- Fix : configurer Alembic maintenant, avant le premier déploiement réel.
```bash
alembic init alembic
# Éditer alembic.ini et alembic/env.py pour pointer sur les models
alembic revision --autogenerate -m "initial"
alembic upgrade head
```
- Remplacer `create_all()` par `alembic upgrade head` dans le script de
  démarrage. Ne jamais utiliser `create_all` en production.

**[ARCH-3] Race condition sur le check de quota (MEDIUM)**
- `services/quota.py:24-37` lit le compteur, vérifie, puis incrémente. Deux
  requêtes simultanées peuvent toutes deux passer le check à 99/100.
- Fix : utiliser un SELECT FOR UPDATE ou un UPDATE conditionnel :
```python
# Pattern correct avec SQLAlchemy async
result = await db.execute(
    update(Quota)
    .where(Quota.user_id == user_id, Quota.requests_chat < max_limit)
    .values(requests_chat=Quota.requests_chat + 1)
    .returning(Quota)
)
if not result.fetchone():
    raise HTTPException(429, "Quota mensuel atteint")
```

**[ARCH-4] Historique complet renvoyé à chaque requête (MEDIUM)**
- Le frontend envoie tous les messages de la conversation courante à chaque tour.
  Une conversation de 50 messages peut envoyer des dizaines de milliers de tokens.
- Fix : appliquer une fenêtre glissante côté frontend :
```typescript
// app/page.tsx — avant l'envoi
const CONTEXT_WINDOW = 20 // 10 échanges max
const boundedMessages = messages.slice(-CONTEXT_WINDOW)
```

**[ARCH-5] Pas de streaming réel — isStreaming est trompeur (MEDIUM)**
- L'endpoint chat est un POST bloquant. `isStreaming` n'est qu'un spinner.
  Pour les réponses longues (mode code, 8192 tokens), l'utilisateur attend
  10-30 secondes sans feedback.
- Fix : utiliser `FastAPI StreamingResponse` + `stream=True` sur le client
  OpenAI + Server-Sent Events côté frontend. À implémenter en Phase 1.

### PRIORITÉ 4 — RAG PIPELINE

**[RAG-1] lru_cache sur ChromaDB — uploads invisibles jusqu'au restart (HIGH)**
- `rag/retriever.py:_get_collection()` est mis en cache. Les documents uploadés
  via `/documents/upload` n'apparaissent jamais dans les résultats de retrieval
  jusqu'au redémarrage du serveur.
- Fix : appeler `_get_collection.cache_clear()` dans `documents.py` après
  chaque indexation réussie. Ou utiliser une instance singleton partagée.

**[RAG-2] SentenceTransformer réinstancié à chaque upload (MEDIUM)**
- `documents.py` instancie `SentenceTransformer(EMBED_MODEL)` à chaque upload
  (~2-5s, ~500MB RAM). Le retriever utilise `lru_cache` pour éviter ça mais
  `documents.py` contourne ce cache.
- Fix : importer et utiliser `_get_model()` depuis `retriever.py` dans
  `documents.py`.

**[RAG-3] Pas d'overlap entre chunks adjacents (MEDIUM)**
- Le chunking par sections démarre chaque chunk à froid. Du contenu qui s'étend
  sur deux sections est splitté sans contexte partagé.
- Fix : inclure les N derniers mots du chunk précédent comme préfixe du suivant
  (même logique que le fallback _split_by_words qui a déjà un overlap de 50 mots).

**[RAG-4] Threshold 0.55 non calibré (MEDIUM)**
- `DISTANCE_THRESHOLD = 0.55` est commenté comme "calibré" mais sans jeu de
  test, sans métriques recall/precision, sans moyen de détecter une dégradation.
- Fix (Phase 1) : construire un mini-dataset d'évaluation (50 paires
  question/réponse issues de la knowledge base CY Tech) et mesurer recall@k
  et precision@k comme test de régression.

**[RAG-5] Email utilisateur exposé dans les métadonnées RAG (MEDIUM)**
- Le champ `source: upload:user@cy-tech.fr` dans les chunks ChromaDB est
  renvoyé dans `rag_sources` de la réponse API. Tout utilisateur qui reçoit
  une réponse RAG-augmentée voit quel étudiant a uploadé quel document.
- Fix : remplacer l'email par un hash opaque ou un label générique dans les
  métadonnées source.

### PRIORITÉ 5 — OBSERVABILITÉ & QUALITÉ

**[OBS-1] Pas de logging structuré (MEDIUM)**
- Les appels `logger.info` et `logger.warning` existent mais sans configuration
  de logging. En production, ils produisent zéro output (root logger à WARNING).
- Fix : ajouter dans `main.py` :
```python
import logging
logging.basicConfig(
    level=logging.INFO,
    format="%(asctime)s | %(levelname)-8s | %(name)s | %(message)s",
    datefmt="%Y-%m-%d %H:%M:%S",
)
```
  Puis logger systématiquement : model, user_id, tokens, latence, mode, RAG
  hit/miss pour chaque requête LLM.

**[DEV-1] Pas de Docker, pas de process manager (HIGH)**
- `uvicorn` sans gunicorn ni supervisord ne redémarre pas en cas de crash.
  `next dev` est un serveur de développement, pas de production.
- Fix (Phase 1) : créer `docker-compose.yml` avec services fastapi + nextjs,
  utiliser `gunicorn -k uvicorn.workers.UvicornWorker`, ajouter nginx ou Caddy.

**[DEV-2] venv/ dans le dépôt (MEDIUM)**
- Vérifier et corriger :
```bash
echo "venv/" >> .gitignore
git rm -r --cached venv/   # si déjà tracké
git commit -m "chore: remove venv from tracking"
```

**[DEV-3] requirements(2).txt — nom non-standard (LOW)**
- Renommer en `requirements.txt`. Considérer `uv` + `uv.lock` pour des
  installations reproductibles.

**[CQ-1] Config llm_fallback_chain inutilisée (MEDIUM)**
- `config.py` définit `llm_fallback_chain` mais `llm_client.py` l'ignore et
  utilise une liste hardcodée. Le champ trompe les futurs opérateurs.
- Fix : soit implémenter le parsing du champ, soit le supprimer de `config.py`.

**[TEST-1] Zéro test sur le pipeline RAG (HIGH)**
- Il n'y a pas de tests pour : chunking, retrieval, embedding, déduplication
  ChromaDB, query expansion, converter.
- Fix : ajouter des tests unitaires pour `chunker.py`, `retriever.py` et
  `converter.py` avec ChromaDB mocké.

---

## 1. Projet

Plateforme IA pour **AAC (At All Cost) — CY Tech AI Lab**.
Donne aux étudiants de CY Tech / CY University un accès à un LLM de qualité
à prix coûtant (10€/an).

**Objectif final** : migration vers du modèle local self-hosted sur les GPU
de l'université (souveraineté des données, RGPD natif).

**Mission de l'asso** : service aux étudiants, zéro profit.

---

## 2. Réalité économique corrigée

| Phase | Période | Modèle | Cible utilisateurs | Coût mensuel estimé |
|-------|---------|--------|--------------------|--------------------:|
| **0 — Dev solo (ACTUELLE)** | **Maintenant → Août 2026** | **Gemini 2.0 Flash (free)** | **1 (toi)** | **0€** |
| 1 — Beta fermée | Sept 2026 | Haiku 4.5 via Anthropic | 10-15 testeurs | ~15€ |
| 2 — Lancement | Oct 2026 | Haiku 4.5 uniquement | 50 étudiants | ~80-120€ |
| 3 — Scale | Mars 2027 | Haiku 4.5 + Sonnet pour code | 100 étudiants | ~250-350€ |
| 4 — Migration | Été 2027 | NIM local sur GPU CY | Tous | ~0€ marginal |

**Budget annuel disponible** : 500€ (50 × 10€) + 3000€ subvention école = **3500€**.

---

## 3. Stack technique

### Backend
- Python 3.11+
- FastAPI + Uvicorn (prod : gunicorn -k UvicornWorker)
- SQLite (dev, avec WAL) → PostgreSQL (prod Phase 2+)
- SQLAlchemy async + **Alembic** (migrations obligatoires, pas de create_all)
- **python-cas** pour l'authentification CAS université
- python-jose (JWT), passlib (bcrypt) pour les sessions post-CAS
- **openai SDK** comme client LLM unique (compatible tous providers)
- **slowapi** pour le rate limiting sur les endpoints auth
- ChromaDB + sentence-transformers pour le RAG
- pymupdf, python-docx, python-pptx pour la conversion documents

### Frontend
- React + TypeScript + Vite
- Tailwind CSS + shadcn/ui
- **react-markdown + rehype-sanitize + remark-math + rehype-katex** pour le
  rendu des réponses LLM (obligatoire — remplace tout rendu custom)
- Tokens JWT dans **httpOnly cookies** (pas localStorage)

### Providers LLM (multi, switchables via .env)
- **Phase 0 (actuelle, dev solo)** : Gemini 2.0 Flash (gratuit, 1500 req/jour)
- Phase 0 alt (tests qualité ponctuels) : NVIDIA NIM (crédits gratuits)
- Phase 2+ (lancement public) : Anthropic Haiku 4.5
- Phase 4 (souveraineté) : NIM self-hosted sur GPU CY University

---

## 4. Configuration multi-provider (.env)

```bash
# === ACTIF — PHASE 0 : Gemini gratuit (1500 req/jour) ===
LLM_BASE_URL=https://generativelanguage.googleapis.com/v1beta/openai/
LLM_API_KEY=...                      # depuis aistudio.google.com (gratuit)
LLM_MODEL=gemini-2.0-flash

# === AUTH CAS ===
CAS_SERVER_URL=https://cas.cyu.fr    # À confirmer avec DNUM (Bruno Péan)
APP_BASE_URL=https://ton-app.vercel.app
FRONTEND_URL=http://localhost:3000   # Utilisé pour CORS — NE PAS hardcoder dans main.py
JWT_SECRET_KEY=...                   # générer avec: openssl rand -hex 32
JWT_ALGORITHM=HS256
JWT_EXPIRE_MINUTES=1440              # 24h

# === À ACTIVER PLUS TARD — Phase 2 lancement public (Anthropic Haiku) ===
# LLM_BASE_URL=https://api.anthropic.com/v1
# LLM_API_KEY=sk-ant-...
# LLM_MODEL=claude-haiku-4-5-20251001
```

**Règle absolue : `.env` dans `.gitignore`. Toujours. Sans exception.**
**Utiliser `.env.example` avec des placeholders pour la documentation.**

---

## 5. Ordre de construction strict

Suis cet ordre dans Claude Code. **Une étape = un seul fichier ou composant.**
Ne passe à l'étape suivante qu'après validation visuelle/fonctionnelle.

### BACKEND

1. `backend/config.py` — settings pydantic depuis .env (inclure `frontend_url`)
2. `backend/database.py` — setup SQLAlchemy async + PRAGMA WAL pour SQLite
3. `backend/models/user.py` — modèle User
4. `backend/models/usage.py` — logs d'usage
5. `backend/models/quota.py` — quotas mensuels (UniqueConstraint sur user_id/year/month)
6. `alembic/` — initialiser Alembic maintenant, avant les premières données
7. `backend/services/llm_client.py` — client OpenAI-compatible
8. `backend/services/quota.py` — check atomique (UPDATE WHERE ... RETURNING)
9. `backend/services/auth.py` — CAS client + génération JWT post-auth
10. `backend/routers/auth.py` — /auth/login + /auth/callback + /auth/me + rate limiting
11. `backend/routers/chat.py` — endpoint principal + validation taille messages
12. `backend/ingestion/converter.py` — convertisseur documents → Markdown
13. `backend/main.py` — app FastAPI + CORS dynamique depuis settings + logging config

### RAG (après que le chat de base marche)

14. `backend/rag/sources.py` — liste markdown manuelle
15. `backend/rag/chunker.py` — chunking avec overlap entre sections adjacentes
16. `backend/rag/ingestion.py` — chunk + embed + ChromaDB (réutiliser _get_model du retriever)
17. `backend/rag/retriever.py` — singleton retriever (cache_clear après upload)
18. `backend/scripts/build_rag.py` — script de build
19. `backend/routers/documents.py` — upload **restreint à get_admin_user**, source sans email
20. Intégration dans `backend/routers/chat.py` (modif ciblée)

### FRONTEND

21. Design system d'abord
22. Layout shell
23. Sidebar
24. Header
25. MessageList — avec react-markdown + rehype-katex (voir Section 9)
26. InputArea
27. Pages Login/Profile

---

## 6. AUTH — CAS Université

### Pourquoi CAS et pas OAuth2

Les universités françaises n'exposent généralement pas OAuth2. Le standard
dominant dans l'enseignement supérieur FR est **CAS (Central Authentication
Service)**. CY Cergy utilise très probablement CAS. À confirmer avec la DNUM
(Bruno Péan) avant toute implémentation.

### Démarches préalables

Contacter la DNUM pour obtenir :
1. L'URL exacte du serveur CAS (probablement `https://cas.cyu.fr`)
2. Le format de l'attribut `mail` dans le ticket CAS
3. Confirmer si un enregistrement formel du service est requis

### Implémentation backend

```bash
pip install python-cas
```

```python
# backend/services/auth.py
import cas
from fastapi import HTTPException
from backend.config import settings

cas_client = cas.CASClient(
    version=3,
    service_url=f"{settings.APP_BASE_URL}/auth/callback",
    server_url=settings.CAS_SERVER_URL
)

def verify_cas_ticket(ticket: str) -> dict:
    user, attributes, _ = cas_client.verify_ticket(ticket)
    if not user:
        raise HTTPException(status_code=401, detail="Ticket CAS invalide")
    email = attributes.get("mail", user)
    allowed = ["@cy-tech.fr", "@cyu.fr", "@u-cergy.fr"]
    if not any(email.endswith(d) for d in allowed):
        raise HTTPException(status_code=403, detail="Accès réservé aux étudiants CY")
    return {"uid": user, "email": email}
```

```python
# backend/routers/auth.py
from fastapi import APIRouter, Request
from fastapi.responses import RedirectResponse
from slowapi import Limiter
from slowapi.util import get_remote_address

limiter = Limiter(key_func=get_remote_address)
router = APIRouter(prefix="/auth")

@router.get("/login")
def login():
    return RedirectResponse(get_login_url())

@router.post("/token")
@limiter.limit("10/minute")
async def token(request: Request, form_data: OAuth2PasswordRequestForm = Depends()):
    # Auth locale dev uniquement
    ...

@router.get("/callback")
def callback(ticket: str):
    user_data = verify_cas_ticket(ticket)
    token = create_access_token({"sub": user_data["email"]})
    # Stocker en httpOnly cookie, pas en query param
    response = RedirectResponse(f"{settings.FRONTEND_URL}/")
    response.set_cookie(
        key="access_token",
        value=token,
        httponly=True,
        secure=True,        # HTTPS en prod
        samesite="lax",
        max_age=86400
    )
    return response
```

### Fallback Phase 0 (dev solo)

Utiliser auth email/password locale tant que la DNUM n'a pas répondu.
Isoler avec `AUTH_MODE=dev|cas` dans `config.py`. Le switch vers CAS ne
touche que `auth.py`.

---

## 7. PROMPT CACHING — Anthropic (Phase 2+)

**Cette section ne s'applique qu'à partir de la Phase 2 (Anthropic Haiku 4.5).**
Gemini n'a pas de mécanisme de caching équivalent.

### Implémentation dans llm_client.py

```python
# À utiliser UNIQUEMENT quand LLM_PROVIDER=anthropic (Phase 2+)
# Conditionner avec: if settings.LLM_PROVIDER == "anthropic"

import anthropic

SYSTEM_PROMPT = """Tu es un assistant universitaire pour les étudiants de CY Tech.
Tu réponds en français. Tu t'appuies UNIQUEMENT sur le contexte fourni.
Si l'information n'est pas dans le contexte, tu réponds :
'Je n'ai pas cette information. Contacte la scolarité ou consulte l'ENT.'
"""

def build_anthropic_messages(rag_chunks: str, question: str, history: list) -> dict:
    system = [
        {
            "type": "text",
            "text": SYSTEM_PROMPT,
            "cache_control": {"type": "ephemeral"}
        }
    ]
    # Fenêtre glissante : 20 messages max (10 échanges)
    bounded_history = history[-20:]
    rag_block = {
        "role": "user",
        "content": [
            {
                "type": "text",
                "text": f"Contexte universitaire :\n\n{rag_chunks}",
                "cache_control": {"type": "ephemeral"}
            },
            {"type": "text", "text": question}
        ]
    }
    return {"system": system, "messages": bounded_history + [rag_block]}
```

---

## 8. CONVERTISSEUR DOCUMENTS → MARKDOWN

### Principe

Toute conversion est one-time à l'upload. Le Markdown résultant est stocké
dans ChromaDB. Le fichier original est supprimé après conversion.

```bash
pip install pymupdf python-docx python-pptx
```

```python
# backend/ingestion/converter.py
from pathlib import Path
import fitz
from docx import Document
from pptx import Presentation

SUPPORTED_EXTENSIONS = {".pdf", ".docx", ".pptx", ".md", ".txt"}

def to_markdown(file_path: str, filename: str) -> str:
    ext = Path(filename).suffix.lower()
    if ext not in SUPPORTED_EXTENSIONS:
        raise ValueError(f"Format non supporté : {ext}")
    match ext:
        case ".pdf":  return _pdf_to_md(file_path)
        case ".docx": return _docx_to_md(file_path)
        case ".pptx": return _pptx_to_md(file_path)
        case ".md" | ".txt":
            return open(file_path, "r", encoding="utf-8").read()

def _pdf_to_md(path: str) -> str:
    doc = fitz.open(path)
    pages = []
    for i, page in enumerate(doc):
        text = page.get_text("text").strip()
        if text:
            pages.append(f"## Page {i + 1}\n\n{text}")
    return "\n\n".join(pages)

def _docx_to_md(path: str) -> str:
    doc = Document(path)
    lines = []
    for para in doc.paragraphs:
        style = para.style.name
        text = para.text.strip()
        if not text: continue
        if "Heading 1" in style:   lines.append(f"# {text}")
        elif "Heading 2" in style: lines.append(f"## {text}")
        elif "Heading 3" in style: lines.append(f"### {text}")
        else:                      lines.append(text)
    return "\n\n".join(lines)

def _pptx_to_md(path: str) -> str:
    prs = Presentation(path)
    slides = []
    for i, slide in enumerate(prs.slides):
        content = [f"## Slide {i + 1}"]
        for shape in slide.shapes:
            if shape.has_text_frame:
                for para in shape.text_frame.paragraphs:
                    text = para.text.strip()
                    if text: content.append(text)
        if len(content) > 1:
            slides.append("\n\n".join(content))
    return "\n\n---\n\n".join(slides)
```

### Router upload (admin uniquement)

```python
# backend/routers/documents.py
# CRITIQUE : get_admin_user, pas get_current_user
@router.post("/upload")
async def upload_document(
    file: UploadFile,
    user=Depends(get_admin_user)   # ← admin uniquement
):
    ext = Path(file.filename).suffix.lower()
    if ext not in SUPPORTED_EXTENSIONS:
        raise HTTPException(400, f"Format non supporté : {ext}")

    tmp_path = f"/tmp/{file.filename}"
    with open(tmp_path, "wb") as f:
        f.write(await file.read())

    markdown_content = to_markdown(tmp_path, file.filename)
    os.remove(tmp_path)

    if not markdown_content.strip():
        raise HTTPException(422, "Document vide ou scanné sans couche texte.")

    # Source sans email — hash opaque
    import hashlib
    source_id = hashlib.sha256(user.email.encode()).hexdigest()[:12]
    await index_document(markdown_content, file.filename, f"upload:{source_id}")

    # Vider le cache ChromaDB pour que le document soit immédiatement retrievable
    from backend.rag.retriever import _get_collection
    _get_collection.cache_clear()

    return {"status": "indexed", "filename": file.filename}
```

---

## 9. STRATÉGIE FRONTEND

### Règle absolue sur le rendu des réponses LLM

**Ne jamais utiliser `dangerouslySetInnerHTML` sur du contenu LLM.**

Le système prompt garantit du LaTeX. Le renderer doit le supporter. Solution
unique et non négociable :

```bash
npm install react-markdown remark-math rehype-katex rehype-sanitize
npm install katex
```

```typescript
// components/chat/AssistantMessage.tsx
import ReactMarkdown from "react-markdown"
import remarkMath from "remark-math"
import rehypeKatex from "rehype-katex"
import rehypeSanitize from "rehype-sanitize"
import "katex/dist/katex.min.css"

export function AssistantMessage({ content }: { content: string }) {
  return (
    <ReactMarkdown
      remarkPlugins={[remarkMath]}
      rehypePlugins={[rehypeKatex, rehypeSanitize]}
    >
      {content}
    </ReactMarkdown>
  )
}
```

`rehype-sanitize` neutralise toute tentative d'injection XSS.
`remark-math` + `rehype-katex` rendent le LaTeX promis par le system prompt.
Ce composant remplace entièrement `TextContent` et toute logique regex custom.

### IDs de messages

```typescript
// Utiliser crypto.randomUUID() — pas Date.now() (collisions sous 1ms)
const newMessage = { id: crypto.randomUUID(), role: "user", content }
```

### Gestion des erreurs de chargement de conversation

```typescript
// Ne pas silencieusement reset à [] en cas d'erreur
try {
    const data = await getConversation(id)
    setMessages(data.messages)
} catch (err) {
    toast.error("Impossible de charger la conversation")
    // Rester sur la conversation précédente
}
```

### Stratégie composants (v0.dev + 21st.dev)

Claude Code est mauvais en design pur. Workflow recommandé :
1. v0.dev : générer le composant depuis une description
2. 21st.dev : bibliothèque shadcn premium copy-paste
3. Donner le code à Claude Code pour adapter aux props du projet

**Modèle de prompt frontend :**
```
Crée frontend/src/components/[NOM].tsx
Référence visuelle : [coller le code v0 OU joindre un screenshot]
Adaptations :
- Couleurs : noir #09090a, jaune #F5A623
- Police : Geist
- Props : [liste précise]
- Comportement : [attendu]
Contraintes :
- Ne modifie aucun autre fichier
- Composants shadcn uniquement
- Tailwind uniquement
- Fichier complet à la fin
```

---

## 10. Design system unifié

`frontend/src/styles/design-system.css` :

```css
@import url('https://fonts.googleapis.com/css2?family=Geist:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap');

:root {
  --black: #09090a;    --black-2: #0f0f10;
  --black-3: #141415;  --black-4: #1a1a1c;

  --yellow: #F5A623;
  --yellow-10: rgba(245,166,35,0.10);
  --yellow-20: rgba(245,166,35,0.20);
  --yellow-30: rgba(245,166,35,0.30);

  --white: #F2F0EB;
  --white-60: rgba(242,240,235,0.60);
  --white-30: rgba(242,240,235,0.30);

  --border: rgba(242,240,235,0.07);
  --border-hover: rgba(242,240,235,0.13);

  --font-sans: 'Geist', sans-serif;
  --font-mono: 'JetBrains Mono', monospace;
}

* { box-sizing: border-box; margin: 0; padding: 0; }
body {
  background: var(--black); color: var(--white);
  font-family: var(--font-sans); font-size: 14px; line-height: 1.6;
  -webkit-font-smoothing: antialiased;
}

.glow-card {
  position: relative; background: var(--black-2);
  border: 1px solid var(--border); border-radius: 14px; overflow: hidden;
}
.glow-card::before {
  content: ''; position: absolute; top: 0; left: 0; right: 0; height: 1px;
  background: linear-gradient(90deg, transparent, var(--yellow-30), transparent);
}

::-webkit-scrollbar { width: 3px; }
::-webkit-scrollbar-track { background: transparent; }
::-webkit-scrollbar-thumb { background: var(--border-hover); border-radius: 2px; }
::selection { background: var(--yellow-20); }

@keyframes fade-up {
  from { opacity: 0; transform: translateY(8px); }
  to   { opacity: 1; transform: translateY(0); }
}
.animate-fade-up { animation: fade-up 0.2s ease-out; }
```

---

## 11. RAG — stratégie fiches markdown manuelles

**Pas de scraping.** Le contenu utile (EDT, syllabus, règlements) n'est pas
sur les sites publics. Approche : fiches markdown rédigées par les membres
de l'asso.

```
backend/rag/knowledge/
├── cursus/       (ing1-gm-data.md, etc.)
├── procedures/   (inscription, stage, erasmus, etc.)
├── vie-etudiante/(crous, transports, associations, etc.)
├── faq/          (examens, absences, etc.)
└── ressources/   (bibliothèques, salles-info, etc.)
```

20-30 fiches bien faites valent mieux que 500 pages scrapées.
Mise à jour mensuelle par une personne dédiée dans l'asso.

---

## 12. Sécurité et conformité

- **Jamais de credentials dans le dépôt** — `.env` dans `.gitignore`, `.env.example` public
- Auth via CAS université — restriction domaine native
- JWT dans **httpOnly cookies** (pas localStorage)
- Rate limiting : 10 req/min par IP sur `/auth/token` (slowapi)
- Input validation : `max_length=32000` sur messages, `max_items=50` sur la liste
- Upload documents : **admin uniquement** (get_admin_user)
- Métadonnées RAG : source sans email — hash opaque
- CORS : construit dynamiquement depuis `settings.frontend_url`
- SQLite WAL mode activé dès la Phase 0
- Alembic configuré avant le premier déploiement réel
- **Signer le DPA Anthropic** avant d'ouvrir à de vrais étudiants (console.anthropic.com)
- Politique de rétention des conversations à définir (RGPD/RGPD) — ne pas
  stocker le contenu des échanges sans base légale explicite
- Démarches DNUM pour CAS en parallèle du dev (délai institutionnel)

---

## 13. Règles de développement avec Claude Code

**Toujours :**
- Une seule tâche par prompt
- Mentionner explicitement les fichiers à modifier
- Mentionner explicitement les fichiers à NE PAS toucher
- Demander à voir le fichier complet après modification
- Tester immédiatement avant le prompt suivant
- Lancer le front (version la plus récente) + le back quand on te le demande,
  + quelques tests rapides pour vérifier que tout est opérationnel
- Faire une to-do list pour les tâches complexes avant de commencer

**Jamais :**
- "Refactorise tout"
- "Optimise le projet"
- "Améliore le design"
- Prompts de plus de 30 lignes sans référence visuelle
- Continuer sans valider l'étape précédente
- `dangerouslySetInnerHTML` sur du contenu LLM
- `create_all()` en production (utiliser `alembic upgrade head`)
- Credentials en clair dans un fichier versionné

**Si Claude Code dérive :** `git checkout .` et reprendre avec un scope plus petit.

---

## 14. Calendrier réaliste

| Période | Objectif | Livrable |
|---------|----------|----------|
| Mai-Juin 2026 | Backend MVP + corrections audit (CRITICAL/HIGH) + auth CAS dev | Plateforme fonctionnelle en local, sécurisée |
| Juillet 2026 | Tests solo, Alembic, Docker, contact DNUM | Version stable déployable |
| Août 2026 | Fiches RAG + design final + corrections MEDIUM | RAG opérationnel, UI propre |
| Septembre 2026 | Beta fermée 10-15 membres asso | Feedback réel, bugs critiques fixés |
| Octobre 2026 | Lancement public AAC + prompt caching Anthropic | 50 étudiants inscrits |
| Nov-Fev 2027 | Stabilisation, retours utilisateurs | Plateforme mature |
| Mars 2027 | Premier hackathon | 60-80 participants |
| Été 2027 | Démarches GPU CY, migration NIM | Souveraineté technique |

---

## 15. Questions ouvertes (issues d'audit)

Ces points ne peuvent pas être résolus dans le code — ils nécessitent des
décisions humaines :

1. **Charge attendue.** SQLite + WAL est défendable pour <20 utilisateurs
   simultanés. À 200+ (période d'examens), il deviendra le goulot. Quelle est
   la charge de pointe attendue à CY Tech ?

2. **Rétention des données.** Le contenu des conversations est stocké
   indéfiniment. Quelle est la base légale RGPD ? Les étudiants seront-ils
   informés via une politique de confidentialité ?

3. **Mise à jour de la knowledge base.** Qui est responsable de la mise à jour
   mensuelle des fiches RAG ? À quelle fréquence ?

4. **Bootstrap admin.** Il n'y a pas d'endpoint `/admin/promote` ni de script
   de seed. Comment crée-t-on le premier administrateur ? Documenter ce workflow.

5. **Dégradation silencieuse du modèle.** Quand le fallback déclenche un modèle
   moins capable, l'utilisateur ne le sait pas. Est-ce acceptable, ou faut-il
   l'indiquer dans l'UI ?

6. **Vérification email à l'inscription.** Actuellement n'importe qui avec
   une adresse @cy-tech.fr peut s'inscrire sans confirmation email. Un étudiant
   pourrait s'inscrire avec l'adresse d'un autre. Ajouter une vérification ?
   (La migration CAS résout ce problème nativement.)

7. **SLA et uptime.** Quelle disponibilité est attendue ? Qui intervient si
   la plateforme tombe pendant les examens ?

---

## 16. Historique des changements majeurs

| Décision | Avant | Maintenant |
|----------|-------|------------|
| Nom projet | CY-AI Platform | AAC Platform |
| Renderer LLM | dangerouslySetInnerHTML custom | react-markdown + rehype-katex + rehype-sanitize |
| Stockage JWT | localStorage | httpOnly cookies |
| Upload documents | Tout utilisateur authentifié | Admins uniquement |
| Rate limiting | Absent | slowapi 10 req/min sur /auth/token |
| ChromaDB cache | lru_cache permanent | cache_clear() après chaque upload |
| SQLite mode | Défaut | WAL + synchronous=NORMAL |
| Migrations | create_all() | Alembic |
| Validation messages | Absente | max_length=32000, max_items=50 |
| Source RAG | email utilisateur | hash opaque |
| CORS | Hardcodé localhost | Depuis settings.frontend_url |
| Modèle initial | Routing Haiku/Sonnet | Haiku 4.5 seul |
| Test gratuit | Anthropic uniquement | Gemini + NIM |
| RAG | Scraping cy-tech.fr | Fiches markdown manuelles |
| Auth | JWT email @cy-tech.fr | CAS université + JWT session |
| Police | Syne (body) | Geist (body), Syne (logo only) |
| Frontend stratégie | Prompts longs | v0.dev + composants prêts |

---

## Contexte créateur

Imran El Azri Ennassiri — ING1 CY Tech, GM DATA.
Repo de référence : github.com/164Imran/campus-copilot
Stack maîtrisée : Python, FastAPI, PyTorch, Git, React.
Approche : builds from scratch, compréhension avant implémentation.