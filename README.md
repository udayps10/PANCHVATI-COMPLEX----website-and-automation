# Panchvati Complex

FastAPI backend in `main.py` + React/Vite frontend in `frontend/`.

The enquiry and floor-plan forms in `frontend/src/App.jsx` POST to `/enquiry`. The backend reads the `n8n` webhook URL from `.env` and forwards `{ name, email, phone }` to it.

## Run

1. Install backend dependencies:
   ```bash
   pip install -r requirements.txt
   ```
2. Set `n8n=<your webhook url>` in `.env`.
3. Start the backend:
   ```bash
   uvicorn main:app --reload
   ```
4. In another terminal, start the frontend dev server (proxies `/enquiry` to port 8000):
   ```bash
   cd frontend
   npm install
   npm run dev
   ```

## Single-server production mode (currently running)

`frontend/dist` is already built, and the server is running at http://127.0.0.1:8000. To start it again:

```bash
python -m uvicorn main:app --host 127.0.0.1 --port 8000
```

FastAPI serves `frontend/dist` at `/` and handles `/enquiry`, `/health`, and the built assets/images on the same origin.

Node.js LTS (v26.15.1) is installed at `C:\Users\Admin\AppData\Local\Programs\nodejs\node-v26.15.1-win-x64` and added to the user PATH (open a new terminal for `npm` to be available). To rebuild the frontend after edits: `cd frontend && npm run build`.
