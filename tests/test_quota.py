import pytest
from unittest.mock import patch, AsyncMock


@pytest.mark.asyncio
async def test_quota_endpoint(auth_client):
    resp = await auth_client.get("/chat/quota")
    assert resp.status_code == 200
    data = resp.json()
    assert data["chat"]["remaining"] == 100
    assert data["code"]["remaining"] == 30


@pytest.mark.asyncio
async def test_quota_decrements_on_chat(auth_client):
    mock_reply = ("Bonjour!", "claude-haiku-4-5-20251001", 10, 5, [])
    with patch("backend.routers.chat.chat_completion", new=AsyncMock(return_value=mock_reply)):
        resp = await auth_client.post("/chat", json={"messages": [{"role": "user", "content": "Salut"}], "mode": "chat"})
    assert resp.status_code == 200
    quota = resp.json()["quota_remaining"]
    assert quota["chat"]["remaining"] == 99


@pytest.mark.asyncio
async def test_quota_exhausted(auth_client):
    with patch("backend.routers.chat.check_and_increment", new=AsyncMock(return_value=False)):
        resp = await auth_client.post("/chat", json={"messages": [{"role": "user", "content": "test"}], "mode": "chat"})
    assert resp.status_code == 429
