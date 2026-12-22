"""Portfolio API: a health check and the contact form."""

import json
import logging
import os
import smtplib
import time
from collections import deque
from datetime import datetime, timezone
from email.message import EmailMessage
from pathlib import Path
from threading import Lock

from fastapi import FastAPI, HTTPException
from pydantic import BaseModel, ConfigDict, EmailStr, Field

app = FastAPI(title="Portfolio API")
log = logging.getLogger("uvicorn.error")

INBOX = Path(os.getenv("CONTACT_INBOX", Path(__file__).parent / "data" / "messages.jsonl"))
MAX_PER_HOUR = 30

_recent: deque[float] = deque()
_lock = Lock()


class ContactMessage(BaseModel):
    model_config = ConfigDict(str_strip_whitespace=True)

    name: str = Field(min_length=1, max_length=100, pattern=r"^[^\r\n]+$")
    email: EmailStr
    message: str = Field(min_length=10, max_length=5000)
    website: str = Field(default="", max_length=500)  # Honeypot: people never see it.


def over_limit() -> bool:
    """One limit for the whole site, since requests arrive through the Next.js proxy."""
    now = time.monotonic()
    while _recent and now - _recent[0] > 3600:
        _recent.popleft()
    if len(_recent) >= MAX_PER_HOUR:
        return True
    _recent.append(now)
    return False


def save(contact: ContactMessage) -> None:
    INBOX.parent.mkdir(parents=True, exist_ok=True)
    row = {"received_at": datetime.now(timezone.utc).isoformat(), **contact.model_dump(exclude={"website"})}
    with INBOX.open("a", encoding="utf-8") as file:
        file.write(json.dumps(row, ensure_ascii=False) + "\n")


def send_email(contact: ContactMessage) -> None:
    host, recipient = os.getenv("SMTP_HOST"), os.getenv("CONTACT_TO")
    if not host or not recipient:
        return
    email = EmailMessage()
    email["Subject"] = f"Portfolio message from {contact.name}"
    email["From"] = os.getenv("SMTP_FROM", recipient)
    email["To"] = recipient
    email["Reply-To"] = contact.email
    email.set_content(contact.message)
    with smtplib.SMTP(host, int(os.getenv("SMTP_PORT", "587")), timeout=10) as smtp:
        smtp.starttls()
        if user := os.getenv("SMTP_USER"):
            smtp.login(user, os.getenv("SMTP_PASSWORD", ""))
        smtp.send_message(email)


@app.get("/api/health")
def health() -> dict[str, str]:
    return {"status": "ok"}


@app.post("/api/contact", status_code=201)
def contact(message: ContactMessage) -> dict[str, str]:
    if message.website:
        return {"status": "received"}
    with _lock:
        if over_limit():
            raise HTTPException(429, "Too many messages right now. Please try again later.")
        save(message)
    try:
        send_email(message)
    except (OSError, smtplib.SMTPException):
        # The message is already saved, so the visitor doesn't need to resend it.
        log.exception("Saved a contact message but could not email it")
    return {"status": "received"}
