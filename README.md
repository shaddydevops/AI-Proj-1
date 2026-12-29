# HR Policy Assistant: Frontend + Mock API (Week 9)

Next.js (App Router, Tailwind) frontend plus a **mock** FastAPI backend that
returns a canned answer. No login, no database, no AI yet. See `API_CONTRACT.md`.

```
frontend/                 Next.js frontend (finished)
backend/api/index.py      FastAPI mock backend (students replace with real RAG)
vercel.json               routes /api/* to the backend service, the rest to the frontend
```

## One Time Set Up
In your terminal in VS Code, run the following:
```bash
cd frontend && npm install
cd ..
cd backend && python3 -m venv .venv && .venv/bin/pip install -r requirements.txt uvicorn
```
## Run locally

```bash
cd backend && .venv/bin/uvicorn api.index:app --port 8000   # terminal 1
cd frontend && npm run dev                                  # terminal 2 → http://localhost:3000
```
In dev, `frontend/next.config.ts` proxies `/api/*` to port 8000.

## Deploy to Vercel
```bash
vercel login
vercel --prod
```
Vercel builds `frontend/` and `backend/` as separate services, as defined in `vercel.json`.
