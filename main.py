import os
from pathlib import Path

import requests
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import FileResponse
from fastapi.staticfiles import StaticFiles
from pydantic import BaseModel

BASE_DIR = Path(__file__).resolve().parent
FRONTEND_DIST = BASE_DIR / "frontend" / "dist"


def load_env(path: Path = BASE_DIR / ".env") -> None:
    """Load KEY=VALUE pairs from .env without overriding real environment variables."""
    if not path.exists():
        return
    for raw_line in path.read_text(encoding="utf-8").splitlines():
        line = raw_line.strip()
        if not line or line.startswith("#") or "=" not in line:
            continue
        key, value = line.split("=", 1)
        key, value = key.strip(), value.strip().strip('"').strip("'")
        if key and key not in os.environ:
            os.environ[key] = value


load_env()

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://127.0.0.1:5173", "https://panchvaticomplex.website", "https://www.panchvaticomplex.website"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

n8n = os.getenv("n8n", "https://n8n.udaycodes.site/form/bc91a7ba-8384-40d8-a443-3c967fc2065c")


class FormData(BaseModel):
    name: str
    email: str
    phone: str = ""


@app.get("/health")
def health():
    return {"status": "ok"}


@app.post("/enquiry")
def submit_enquiry(form_data: FormData):
    if n8n == "YOUR_N8N_WEBHOOK_URL":
        raise HTTPException(status_code=500, detail="Enquiry webhook is not configured.")

    # The n8n Form Trigger expects multipart form fields named field-0/1/2
    # (email/name/phone on the live form); friendly keys are sent as a fallback.
    form_fields = {
        "field-0": (None, form_data.email),
        "field-1": (None, form_data.name),
        "field-2": (None, form_data.phone),
        "name": (None, form_data.name),
        "email": (None, form_data.email),
        "phone": (None, form_data.phone),
    }

    try:
        response = requests.post(
            n8n,
            files=form_fields,
            timeout=30,
        )
        response.raise_for_status()
    except requests.RequestException as exc:
        raise HTTPException(
            status_code=502,
            detail="Internal Server Error: Failed to submit form data to n8n webhook.",
        ) from exc

    return {"message": "Form submitted successfully"}


if (FRONTEND_DIST / "assets").is_dir():
    app.mount("/assets", StaticFiles(directory=FRONTEND_DIST / "assets"), name="assets")


@app.get("/{full_path:path}")
def serve_frontend(full_path: str):
    """Serve the built React app (with SPA fallback) when frontend/dist exists."""
    if not (FRONTEND_DIST / "index.html").is_file():
        raise HTTPException(status_code=404, detail="Frontend build not found. Run npm run build in frontend/.")
    root = FRONTEND_DIST.resolve()
    requested = (root / full_path).resolve()
    if requested.is_file() and root in requested.parents:
        return FileResponse(requested)
    return FileResponse(root / "index.html")
