import pytest


@pytest.mark.asyncio
async def test_register_valid_email(client):
    resp = await client.post("/auth/register", json={"email": "imran@cy-tech.fr", "password": "password123"})
    assert resp.status_code == 201
    data = resp.json()
    assert data["email"] == "imran@cy-tech.fr"
    assert not data["is_admin"]


@pytest.mark.asyncio
async def test_register_invalid_domain(client):
    resp = await client.post("/auth/register", json={"email": "imran@gmail.com", "password": "password123"})
    assert resp.status_code == 422


@pytest.mark.asyncio
async def test_register_duplicate(client):
    body = {"email": "imran@cy-tech.fr", "password": "password123"}
    await client.post("/auth/register", json=body)
    resp = await client.post("/auth/register", json=body)
    assert resp.status_code == 400


@pytest.mark.asyncio
async def test_login_success(client):
    await client.post("/auth/register", json={"email": "imran@cy-tech.fr", "password": "password123"})
    resp = await client.post("/auth/token", data={"username": "imran@cy-tech.fr", "password": "password123"})
    assert resp.status_code == 200
    assert "access_token" in resp.json()


@pytest.mark.asyncio
async def test_login_wrong_password(client):
    await client.post("/auth/register", json={"email": "imran@cy-tech.fr", "password": "password123"})
    resp = await client.post("/auth/token", data={"username": "imran@cy-tech.fr", "password": "wrong"})
    assert resp.status_code == 401


@pytest.mark.asyncio
async def test_me_endpoint(auth_client):
    resp = await auth_client.get("/auth/me")
    assert resp.status_code == 200
    assert resp.json()["email"] == "test@cy-tech.fr"


@pytest.mark.asyncio
async def test_me_unauthorized(client):
    resp = await client.get("/auth/me")
    assert resp.status_code == 401
