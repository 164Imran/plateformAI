import asyncio
import logging
import re

from openai import AsyncOpenAI, RateLimitError, APIStatusError, APIConnectionError, APITimeoutError
from backend.config import settings
from backend.rag.retriever import retrieve, format_context

logger = logging.getLogger(__name__)

# ---------------------------------------------------------------------------
# Expansion de requête — le modèle d'embedding (paraphrase-multilingual-mpnet)
# gère mal les noms propres (Moodle) et termes techniques rares (césure).
# On injecte des synonymes connus pour que la similarité cosinus fonctionne.
# ---------------------------------------------------------------------------
_QUERY_EXPANSIONS: dict[str, str] = {
    r"\bmoodle\b":       "Moodle plateforme pédagogique cours en ligne espace numérique outils numériques accès compte",
    r"\bcésure\b":       "césure interruption études pause académique gap year arrêt formation",
    r"\bcesure\b":       "césure interruption études pause académique gap year arrêt formation",
    r"\bent\b":          "ENT environnement numérique de travail MonUCP MyCY portail étudiant outils numériques",
    r"\bmonucp\b":       "ENT environnement numérique de travail MonUCP MyCY portail étudiant",
    r"\bmycy\b":         "ENT environnement numérique de travail MonUCP MyCY portail étudiant",
    r"\bcvec\b":         "CVEC contribution vie étudiante campus inscription paiement",
    r"\bcrous\b":        "CROUS bourse logement restauration aide sociale étudiant",
    r"\bréinscrire\b":   "réinscription administrative se réinscrire renouveler inscription annuelle",
    r"\bréinscription\b":"réinscription administrative se réinscrire renouveler inscription annuelle",
    r"\brattrapage\b":   "rattrapage session 2 deuxième session examens résultats jury",
    r"\bsession 2\b":    "rattrapage session 2 deuxième session examens résultats jury",
    r"\bsession de rattrapage\b": "rattrapage session 2 deuxième session examens résultats jury",
    r"\bbde\b":          "BDE bureau des étudiants association étudiante vie associative campus animation",
    r"\bbds\b":          "BDS bureau des sports association sportive Taurus sport compétition",
    r"\bbdi\b":          "BDI bureau des étudiants international association internationale mobilité",
    r"\bbdac\b":         "BDAC bureau des arts culture association artistique événements culturels",
    r"\baac\b":          "AAC At All Cost association IA intelligence artificielle CY Tech AI Lab",
    r"\bassociation\b":  "association étudiante vie associative club campus CY Tech CYU engagement rejoindre créer",
    r"\basso\b":         "association étudiante vie associative club campus CY Tech CYU engagement",
    r"\bfsdie\b":        "FSDIE fonds soutien initiatives étudiantes financement association CVEC commission vie étudiante",
    r"\btekiens\b":      "Tekiens.net portail étudiant associations CY Tech clubs événements",
    r"\bgreen moov\b":   "Green Moov association environnement développement durable CY Tech",
    r"\bcy.?je\b":       "CY-JE junior entreprise association professionnelle CY Tech",
}


# Pré-compilation des regex pour éviter la recompilation à chaque requête
_COMPILED_EXPANSIONS: list[tuple[re.Pattern, str]] = [
    (re.compile(pattern), expansion)
    for pattern, expansion in _QUERY_EXPANSIONS.items()
]


def _expand_query(query: str) -> str:
    """Enrichit la requête avec des synonymes pour les termes mal encodés par le modèle."""
    q_lower = query.lower()
    extras = [exp for pattern, exp in _COMPILED_EXPANSIONS if pattern.search(q_lower)]
    return (query + " " + " ".join(extras)) if extras else query

_client: AsyncOpenAI | None = None
_fallback_clients: list[tuple[str, AsyncOpenAI]] | None = None

# ---------------------------------------------------------------------------
# Fallback chain — liste de (base_url, api_key, model) à essayer dans l'ordre
# si le modèle principal est indisponible (rate limit, 5xx, timeout…).
# La clé API des fallbacks Groq est lue depuis LLM_FALLBACK_API_KEY dans .env
# (peut être identique à LLM_API_KEY si on utilise déjà Groq en principal).
# ---------------------------------------------------------------------------
def _build_fallback_chain() -> list[tuple[str, str, str]]:
    fallback_key = getattr(settings, "llm_fallback_api_key", settings.llm_api_key)
    return [
        ("https://api.groq.com/openai/v1/", fallback_key, "llama-3.1-8b-instant"),
        ("https://api.groq.com/openai/v1/", fallback_key, "gemma2-9b-it"),
    ]


_TRANSIENT_ERRORS = (RateLimitError, APIStatusError, APIConnectionError, APITimeoutError)

# raw string pour préserver tous les backslashes LaTeX (\alpha, \frac, \int…)
_FORMAT_RULES = r"""
## Langue et ton
Réponds en français par défaut, sauf si l'étudiant écrit dans une autre langue.
Ton direct, pédagogique, sans formules de politesse inutiles.

## Mise en forme Markdown
- **Gras** pour les termes clés et concepts importants.
- `code inline` pour les commandes, variables, chemins de fichiers.
- Titres ## / ### uniquement si la réponse couvre plusieurs sections (pas pour 2-3 phrases).
- Listes numérotées pour les étapes, puces pour les éléments non ordonnés.
- Tableaux Markdown pour toute comparaison de données ou de propriétés.
- Blocs de code avec identifiant de langage : ```python, ```typescript, ```bash, etc.

## RÈGLE ABSOLUE — Notation mathématique LaTeX
TOUTE expression mathématique — même la plus simple — DOIT être en LaTeX.
Le rendu utilise KaTeX. Jamais de formule en texte brut Unicode.

### LaTeX inline : entoure d'un seul $
Exemples CORRECTS :
  $E = mc^2$
  $f(x) = x^2 + 1$
  $n \in \mathbb{N}$
  $\alpha + \beta = \gamma$
  $P(A \mid B) = \frac{P(B \mid A)\,P(A)}{P(B)}$
  $\vec{F} = m\vec{a}$
  $\lambda = 9{,}81\,\text{m/s}^2$

### LaTeX bloc : entoure de $$
Pour les formules importantes ou longues, utilise un bloc centré :
  $$\int_{-\infty}^{+\infty} e^{-x^2}\,dx = \sqrt{\pi}$$
  $$\hat{f}(\xi) = \int_{-\infty}^{+\infty} f(x)\,e^{-2\pi i x \xi}\,dx$$
  $$\begin{pmatrix} a & b \\ c & d \end{pmatrix}$$

### Exemples de corrections OBLIGATOIRES
  ❌ E=mc²              → ✅ $E = mc^2$
  ❌ f(x) = x²          → ✅ $f(x) = x^2$
  ❌ alpha              → ✅ $\alpha$
  ❌ sqrt(2)            → ✅ $\sqrt{2}$
  ❌ a/b                → ✅ $\frac{a}{b}$ (si contexte math)
  ❌ int de 0 à infini  → ✅ $\int_0^{+\infty}$
  ❌ delta x tend vers 0→ ✅ $\Delta x \to 0$

### Longueur
Adapte à la question. Court si court. Pas de remplissage."""

_SYSTEM_BASE = "Tu es un assistant pédagogique intelligent pour les étudiants de CY Tech.\n" + _FORMAT_RULES

_SYSTEM_WITH_CONTEXT = _SYSTEM_BASE + """

## Contexte officiel CY Tech
Des extraits du site officiel de CY Tech / CY Université te sont fournis ci-dessous.
Règles strictes :
- Extrais les informations **spécifiques** : noms exacts, dates, conditions, procédures, liens.
- Ne résume pas vaguement ce qui est précis dans le contexte.
- Si une information est absente du contexte, dis-le explicitement.
- Ne mentionne pas les sources dans le corps de la réponse (elles s'affichent séparément).

=== CONTEXTE OFFICIEL ===
{context}
========================"""


def _get_client() -> AsyncOpenAI:
    global _client
    if _client is None:
        _client = AsyncOpenAI(api_key=settings.llm_api_key, base_url=settings.llm_base_url)
    return _client


def _get_fallback_clients() -> list[tuple[str, AsyncOpenAI]]:
    """Singleton : construit les clients fallback une seule fois."""
    global _fallback_clients
    if _fallback_clients is None:
        _fallback_clients = [
            (model, AsyncOpenAI(api_key=key, base_url=url))
            for url, key, model in _build_fallback_chain()
        ]
    return _fallback_clients


async def chat_completion(
    messages: list[dict],
    mode: str = "chat",
) -> tuple[str, str, int, int, list[str]]:
    """Returns (reply_text, model_used, tokens_input, tokens_output, rag_sources)."""
    # Extraire la dernière question utilisateur pour le retriever
    last_user_query = next(
        (m["content"] for m in reversed(messages) if m["role"] == "user"), ""
    )

    # Expansion de requête : enrichit les termes mal encodés par le modèle d'embedding
    expanded_query = _expand_query(last_user_query)

    # Retrieval — exécuté dans un thread pour ne pas bloquer l'event loop
    chunks = await asyncio.to_thread(retrieve, expanded_query)

    if chunks:
        context = format_context(chunks)
        system_prompt = _SYSTEM_WITH_CONTEXT.replace("{context}", context)
        rag_sources = list(dict.fromkeys(c.source for c in chunks if c.source))
    else:
        system_prompt = _SYSTEM_BASE
        rag_sources = []

    full_messages = [{"role": "system", "content": system_prompt}] + messages
    max_tokens = 8192 if mode == "code" else 4096

    # ---------------------------------------------------------------------------
    # Fallback chain : modèle principal → fallbacks dans l'ordre
    # On bascule immédiatement sur le suivant en cas de RateLimitError (TPD/TPM),
    # sans attente (la limite journalière ne se lève pas en 30 s).
    # ---------------------------------------------------------------------------
    # Modèle principal + fallbacks — clients réutilisés (singleton par (url, key))
    primary = [(settings.llm_model, _get_client())]
    candidates = primary + _get_fallback_clients()

    last_exc: Exception | None = None
    for model_name, candidate_client in candidates:
        try:
            logger.info("LLM call — model=%s", model_name)
            response = await candidate_client.chat.completions.create(
                model=model_name,
                messages=full_messages,
                max_tokens=max_tokens,
            )
            # Succès — strip du bloc <think>...</think> si présent
            # (Groq reasoning models, DeepSeek R1, Gemini thinking mode)
            raw = response.choices[0].message.content or ""
            reply = re.sub(r"<think>.*?</think>", "", raw, flags=re.DOTALL).strip()
            tokens_in = response.usage.prompt_tokens if response.usage else 0
            tokens_out = response.usage.completion_tokens if response.usage else 0
            if model_name != settings.llm_model:
                logger.warning("Fallback utilisé : %s (principal=%s hors quota)", model_name, settings.llm_model)
            return reply, model_name, tokens_in, tokens_out, rag_sources
        except _TRANSIENT_ERRORS as exc:
            last_exc = exc
            logger.warning("Erreur transiente sur %s (%s) — passage au modèle suivant.", model_name, type(exc).__name__)
            continue

    # Tous les modèles sont épuisés
    raise last_exc  # type: ignore[misc]
