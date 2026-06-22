from pydantic_settings import BaseSettings
from typing import List


class Settings(BaseSettings):
    # LLM provider — Phase 0: Gemini 2.0 Flash (gratuit, 1500 req/jour)
    llm_base_url: str = "https://generativelanguage.googleapis.com/v1beta/openai/"
    llm_api_key: str = ""
    llm_model: str = "gemini-2.0-flash"
    llm_fallback_api_key: str = ""  # Clé pour les fallbacks Groq (peut être identique à llm_api_key)

    # Database
    database_url: str = "sqlite+aiosqlite:///./aac_ai.db"

    # Auth
    secret_key: str = "changeme-in-production"
    access_token_expire_minutes: int = 60
    refresh_token_expire_days: int = 30

    # Quotas
    allowed_email_domains: str = "cy-tech.fr,cyu.fr"
    max_requests_chat: int = 100
    max_requests_code: int = 30

    # CORS — construit dynamiquement depuis cette valeur (ne pas hardcoder dans main.py)
    frontend_url: str = "http://localhost:3000"

    @property
    def allowed_domains(self) -> List[str]:
        return [d.strip() for d in self.allowed_email_domains.split(",")]

    @property
    def cors_origins(self) -> List[str]:
        base = self.frontend_url.rstrip("/")
        origins = [base]
        # Toujours autoriser localhost en dev
        if "localhost" not in base:
            origins += ["http://localhost:3000", "http://localhost:3001"]
        else:
            origins += ["http://127.0.0.1:3000", "http://localhost:3001", "http://127.0.0.1:3001"]
        return origins

    model_config = {"env_file": ".env", "env_file_encoding": "utf-8", "extra": "ignore"}


settings = Settings()

if len(settings.secret_key) < 32 or "changeme" in settings.secret_key or "secret" in settings.secret_key.lower():
    raise RuntimeError(
        "SECRET_KEY is insecure. Generate a real one with: openssl rand -hex 32"
    )
