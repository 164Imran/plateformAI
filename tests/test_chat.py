import pytest
from unittest.mock import patch, AsyncMock


MOCK_REPLY = ("Voici la réponse.", "claude-haiku-4-5-20251001", 20, 10, [])


@pytest.mark.asyncio
async def test_chat_requires_auth(client):
    resp = await client.post("/chat", json={"messages": [{"role": "user", "content": "hello"}]})
    assert resp.status_code == 401


@pytest.mark.asyncio
async def test_chat_mode_chat(auth_client):
    with patch("backend.routers.chat.chat_completion", new=AsyncMock(return_value=MOCK_REPLY)):
        resp = await auth_client.post("/chat", json={
            "messages": [{"role": "user", "content": "Explique les intégrales"}],
            "mode": "chat",
        })
    assert resp.status_code == 200
    data = resp.json()
    assert data["reply"] == "Voici la réponse."
    assert "quota_remaining" in data


@pytest.mark.asyncio
async def test_chat_mode_code(auth_client):
    mock_code_reply = ("```python\nprint('hello')\n```", "claude-sonnet-4-6", 30, 15, [])
    with patch("backend.routers.chat.chat_completion", new=AsyncMock(return_value=mock_code_reply)):
        resp = await auth_client.post("/chat", json={
            "messages": [{"role": "user", "content": "Écris une fonction tri fusion"}],
            "mode": "code",
        })
    assert resp.status_code == 200
    assert resp.json()["model_used"] == "claude-sonnet-4-6"


@pytest.mark.asyncio
async def test_chat_invalid_mode(auth_client):
    resp = await auth_client.post("/chat", json={
        "messages": [{"role": "user", "content": "test"}],
        "mode": "invalid",
    })
    assert resp.status_code == 422  # Pydantic Literal validation → 422 Unprocessable Entity


@pytest.mark.asyncio
async def test_health(client):
    resp = await client.get("/health")
    assert resp.status_code == 200
    assert resp.json()["status"] == "ok"
