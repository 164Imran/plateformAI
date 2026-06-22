from datetime import datetime, timezone
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession
from typing import Literal
from pydantic import BaseModel, Field
from backend.database import get_db
from backend.models.user import User
from backend.models.usage import UsageLog
from backend.models.conversation import Conversation
from backend.models.message import Message
from backend.routers.auth import get_current_user
from backend.services.quota import check_and_increment, get_quota_status
from backend.services.llm_client import chat_completion

router = APIRouter(prefix="/chat", tags=["chat"])


class MessageIn(BaseModel):
    role: str = Field(..., pattern="^(user|assistant|system)$")
    content: str = Field(..., min_length=1, max_length=32_000)


class ChatRequest(BaseModel):
    messages: list[MessageIn] = Field(..., min_length=1, max_length=50)
    mode: Literal["chat", "code"] = "chat"
    conversation_id: int | None = None   # None = nouvelle conversation


class ChatResponse(BaseModel):
    model_config = {"protected_namespaces": ()}

    reply: str
    model_used: str
    quota_remaining: dict
    conversation_id: int
    rag_sources: list[str] = []


@router.post("", response_model=ChatResponse)
async def chat(
    body: ChatRequest,
    current: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
):
    allowed = await check_and_increment(db, current.id, body.mode)
    if not allowed:
        raise HTTPException(
            status_code=status.HTTP_429_TOO_MANY_REQUESTS,
            detail=f"Monthly quota exceeded for mode '{body.mode}'",
        )

    # Récupérer ou créer la conversation
    # BUG#7 fix — use `is not None` because 0 is falsy in Python
    if body.conversation_id is not None:
        result = await db.execute(
            select(Conversation).where(
                Conversation.id == body.conversation_id,
                Conversation.user_id == current.id,
            )
        )
        conv = result.scalar_one_or_none()
        if not conv:
            raise HTTPException(status_code=404, detail="Conversation not found")
    else:
        first_user_msg = next((m.content for m in body.messages if m.role == "user"), "Nouvelle conversation")
        conv = Conversation(
            user_id=current.id,
            title=first_user_msg[:80],
        )
        db.add(conv)
        await db.flush()

    # Construction des messages + capture du dernier message user en une seule passe
    messages = [{"role": m.role, "content": m.content} for m in body.messages]
    last_user_msg = next((m for m in reversed(body.messages) if m.role == "user"), None)
    try:
        reply, model_used, tokens_in, tokens_out, rag_sources = await chat_completion(messages, mode=body.mode)
    except Exception as e:
        await db.rollback()  # annule l'incrément de quota si le LLM échoue
        raise HTTPException(status_code=502, detail=f"LLM error: {str(e)}")

    # BUG#5 fix — force SQLAlchemy dirty-tracking on the Conversation row so that
    # the onupdate hook actually fires (adding only child Message rows doesn't touch it)
    conv.updated_at = datetime.now(timezone.utc)

    # Sauvegarder le message user (le dernier de la liste) + la réponse assistant
    if last_user_msg:
        db.add(Message(conversation_id=conv.id, role="user", content=last_user_msg.content))
    db.add(Message(conversation_id=conv.id, role="assistant", content=reply))

    # Log d'usage
    db.add(UsageLog(
        user_id=current.id,
        mode=body.mode,
        tokens_input=tokens_in,
        tokens_output=tokens_out,
        model_used=model_used,
    ))

    await db.commit()

    quota = await get_quota_status(db, current.id)
    return ChatResponse(
        reply=reply,
        model_used=model_used,
        quota_remaining=quota,
        conversation_id=conv.id,
        rag_sources=rag_sources,
    )


@router.get("/quota")
async def quota(current: User = Depends(get_current_user), db: AsyncSession = Depends(get_db)):
    return await get_quota_status(db, current.id)
