import json

import pytest
from fastapi.testclient import TestClient

import main

VALID = {"name": "Asha", "email": "asha@example.com", "message": "Hello, I have a pipeline question."}


@pytest.fixture
def client(tmp_path, monkeypatch):
    monkeypatch.setattr(main, "INBOX", tmp_path / "messages.jsonl")
    monkeypatch.delenv("SMTP_HOST", raising=False)
    main._recent.clear()
    return TestClient(main.app)


def test_saves_a_message(client):
    assert client.post("/api/contact", json=VALID).status_code == 201
    assert json.loads(main.INBOX.read_text("utf-8"))["email"] == VALID["email"]


@pytest.mark.parametrize("change", [{"email": "nope"}, {"message": "short"}, {"name": "a\nBcc: x"}])
def test_rejects_bad_input(client, change):
    assert client.post("/api/contact", json=VALID | change).status_code == 422
    assert not main.INBOX.exists()


def test_drops_honeypot_messages(client):
    assert client.post("/api/contact", json=VALID | {"website": "spam"}).status_code == 201
    assert not main.INBOX.exists()


def test_limits_volume(client):
    codes = [client.post("/api/contact", json=VALID).status_code for _ in range(main.MAX_PER_HOUR + 1)]
    assert codes[-2:] == [201, 429]


def test_email_failure_still_keeps_the_message(client, monkeypatch):
    def fail(_):
        raise OSError("mail server down")

    monkeypatch.setattr(main, "send_email", fail)
    assert client.post("/api/contact", json=VALID).status_code == 201
    assert main.INBOX.exists()
