# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Tech Stack

- **Backend**: FastAPI + SQLModel + PostgreSQL + Alembic + JWT auth (PyJWT + pwdlib)
- **Frontend**: SvelteKit 2 + Svelte 5 + TypeScript + Vite + adapter-static (SPA) + shadcn-svelte + @tanstack/svelte-query + sveltekit-superforms + Zod v4 + mode-watcher + Tailwind CSS v4
- **Package managers**: `uv` (Python), `bun` (Node.js)
- **Infrastructure**: Docker Compose (dev + prod), Traefik reverse proxy
- **Testing**: Pytest (backend), Playwright (frontend E2E)
- **Linting**: `ruff` + `mypy` (backend), `biome` (frontend), orchestrated via `prek`

## Commands

### Full Stack (Docker)
```bash
docker compose watch          # Start dev stack with live reload
docker compose logs backend   # Tail service logs
```

### Backend (local, from `backend/`)
```bash
uv sync                       # Install dependencies
source .venv/bin/activate     # Activate virtualenv
fastapi dev app/main.py       # Run dev server at localhost:8000
bash scripts/test.sh          # Run all tests with coverage
uv run pytest tests/path/to/test.py::test_name  # Run a single test
uv run prek run --all-files   # Run all linters/formatters manually
```

### Frontend (local, from root or `frontend/`)
```bash
bun install                   # Install dependencies
bun run dev                   # Dev server at localhost:5173
bun run check                 # TypeScript check with svelte-check
bun run lint                  # Lint + format with biome
bunx playwright test          # Run E2E tests (requires backend running)
bunx playwright test --ui     # Playwright UI mode
```

### Client Generation
```bash
bash ./scripts/generate-client.sh  # Regenerate frontend API client from backend OpenAPI schema
```
Run this whenever backend routes or models change.

### Database Migrations (inside backend container or with venv active)
```bash
alembic revision --autogenerate -m "Description"
alembic upgrade head
```

## Architecture

### Backend (`backend/app/`)

- **`models.py`** — All SQLModel models. Pattern: `XBase` (shared fields) → `XCreate`/`XUpdate` (API input) → `X` (DB table, `table=True`) → `XPublic` (API response). Add new models here.
- **`crud.py`** — Database operations. Functions take `session` as keyword argument.
- **`api/routes/`** — Route handlers split by resource (`users.py`, `items.py`, `login.py`). Register new routers in `api/main.py`.
- **`api/deps.py`** — FastAPI dependencies. Key types: `SessionDep` (DB session), `CurrentUser` (authenticated user), use `Depends(get_current_active_superuser)` for admin-only routes.
- **`core/config.py`** — `Settings` class reads from `../.env` (top-level). All config accessed via `from app.core.config import settings`.
- **`core/db.py`** — Engine setup and `init_db` (creates first superuser on startup).

API prefix is `/api/v1`. A `private` router is auto-included only in `ENVIRONMENT=local`.

### Frontend (`frontend/src/`)

- **`routes/`** — SvelteKit file-based routing. Root `+layout.ts` sets `ssr=false, prerender=false` (SPA mode). `(app)/` group contains auth-protected pages — `(app)/+layout.ts` handles auth guard (`isLoggedIn()` redirect), `(app)/admin/+page.ts` checks `is_superuser`. Root `+layout.svelte` sets up QueryClient + ModeWatcher.
- **`client/`** — Auto-generated OpenAPI client (from `scripts/generate-client.sh`). Never edit manually.
- **`lib/components/ui/`** — shadcn-svelte primitives (bits-ui v2 based). Add with `bunx shadcn-svelte@latest add <component>`.
- **`lib/auth.ts`** — Auth store (`accessToken` writable, `isLoggedIn()`, `login()`, `logout()`). Persists to localStorage.
- **Forms** — `sveltekit-superforms` in SPA mode. Pattern: `superForm(defaults(zod4(schema)), { SPA: true, validators: zod4Client(schema) })`. Import adapters: `import { zod4, zod4Client } from "sveltekit-superforms/adapters"`.
- **Dark mode** — `mode-watcher` (`ModeWatcher` component, `setMode()`, `toggleMode()` from `mode-watcher`).

### Data Flow
1. Backend schema changes → `alembic revision --autogenerate` → `alembic upgrade head`
2. API changes → `bash ./scripts/generate-client.sh` → commit updated `frontend/src/client/`
3. New routes → add `+page.svelte` under `frontend/src/routes/`

## Pre-commit Hooks

`prek` (modern pre-commit alternative) runs ruff, ruff-format, and biome automatically before commits. Install once from `backend/`:

```bash
uv run prek install -f
```

## Dev URLs

| Service | URL |
|---|---|
| Frontend | http://localhost:5173 |
| Backend API | http://localhost:8000 |
| Swagger UI | http://localhost:8000/docs |
| Adminer (DB) | http://localhost:8080 |
| Mailcatcher | http://localhost:1080 |
| Traefik UI | http://localhost:8090 |
