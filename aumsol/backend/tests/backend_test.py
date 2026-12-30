"""AUM Sol Corp backend tests: contact, demo-request, newsletter, chat (stream)."""
import os
import uuid
import pytest
import requests

BASE_URL = os.environ.get("REACT_APP_BACKEND_URL")
if not BASE_URL:
    # frontend .env holds the public URL — read it directly
    env_path = "/app/frontend/.env"
    if os.path.exists(env_path):
        with open(env_path) as f:
            for line in f:
                if line.startswith("REACT_APP_BACKEND_URL="):
                    BASE_URL = line.split("=", 1)[1].strip().strip('"')
                    break
BASE_URL = (BASE_URL or "").rstrip("/")

API = f"{BASE_URL}/api"


@pytest.fixture(scope="module")
def client():
    s = requests.Session()
    s.headers.update({"Content-Type": "application/json"})
    return s


# --------- Health ---------
def test_root(client):
    r = client.get(f"{API}/")
    assert r.status_code == 200
    assert "AUM Sol Corp" in r.json().get("message", "")


# --------- Contact ---------
class TestContact:
    def test_create_contact(self, client):
        payload = {
            "name": "TEST_John Doe",
            "email": f"test_{uuid.uuid4().hex[:8]}@example.com",
            "phone": "9999999999",
            "company": "TEST Co",
            "message": "Interested in AUM PMS demo.",
        }
        r = client.post(f"{API}/contact", json=payload)
        assert r.status_code == 200, r.text
        data = r.json()
        assert data["name"] == payload["name"]
        assert data["email"] == payload["email"]
        assert "id" in data and isinstance(data["id"], str)
        assert "created_at" in data
        pytest._contact_id = data["id"]
        pytest._contact_email = payload["email"]

    def test_list_contacts_contains_created(self, client):
        r = client.get(f"{API}/contact")
        assert r.status_code == 200
        arr = r.json()
        assert isinstance(arr, list)
        assert any(c.get("email") == pytest._contact_email for c in arr)

    def test_contact_invalid_email(self, client):
        r = client.post(f"{API}/contact", json={
            "name": "TEST_bad", "email": "not-an-email", "message": "hi"
        })
        assert r.status_code == 422


# --------- Demo request ---------
class TestDemo:
    def test_create_demo(self, client):
        payload = {
            "name": "TEST_Jane",
            "email": f"demo_{uuid.uuid4().hex[:8]}@example.com",
            "phone": "8888888888",
            "company": "TEST DemoCo",
            "product": "AUM AI",
            "message": "Please schedule a demo",
        }
        r = client.post(f"{API}/demo-request", json=payload)
        assert r.status_code == 200, r.text
        d = r.json()
        assert d["product"] == "AUM AI"
        assert d["email"] == payload["email"]
        assert "id" in d
        pytest._demo_email = payload["email"]

    def test_list_demos_contains(self, client):
        r = client.get(f"{API}/demo-request")
        assert r.status_code == 200
        arr = r.json()
        assert any(x.get("email") == pytest._demo_email for x in arr)

    def test_demo_minimal(self, client):
        # product/message optional
        r = client.post(f"{API}/demo-request", json={
            "name": "TEST_Min",
            "email": f"min_{uuid.uuid4().hex[:8]}@example.com",
        })
        assert r.status_code == 200
        assert r.json()["product"] == "General"


# --------- Newsletter ---------
class TestNewsletter:
    def test_subscribe_new(self, client):
        email = f"nl_{uuid.uuid4().hex[:8]}@example.com"
        r = client.post(f"{API}/newsletter", json={"email": email})
        assert r.status_code == 200
        assert r.json()["status"] == "subscribed"
        pytest._nl_email = email

    def test_subscribe_duplicate(self, client):
        r = client.post(f"{API}/newsletter", json={"email": pytest._nl_email})
        assert r.status_code == 200
        assert r.json()["status"] == "already_subscribed"

    def test_subscribe_invalid(self, client):
        r = client.post(f"{API}/newsletter", json={"email": "bad"})
        assert r.status_code == 422


# --------- Chat (stream) ---------
class TestChat:
    def test_chat_stream(self, client):
        payload = {
            "session_id": f"test_sess_{uuid.uuid4().hex[:8]}",
            "message": "In one sentence, what is AUM AI?",
        }
        with client.post(f"{API}/chat", json=payload, stream=True, timeout=90) as r:
            assert r.status_code == 200, r.text
            assert "text/plain" in r.headers.get("content-type", "")
            body = ""
            for chunk in r.iter_content(chunk_size=None, decode_unicode=True):
                if chunk:
                    body += chunk
                    if len(body) > 400:
                        break
        assert len(body.strip()) > 10, f"empty/short reply: {body!r}"
