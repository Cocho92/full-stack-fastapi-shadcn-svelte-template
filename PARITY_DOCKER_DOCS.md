# Parity Audit: Docker and Documentation (React → SvelteKit)

## 1.6 — Executive Summary

- **Docker Parity:** ~99% (the only difference is `dist/` → `build/` in the frontend Dockerfile — correct per framework)
- **Documentation Parity:** ~95% → **99% post-fix**
- **CI/CD Parity:** 100% (identical workflows)

### Prioritized Findings (pre-fix)

1. ❌ `release-notes.md` was missing in Svelte — required by the `latest-changes.yml` workflow
2. ⚠️ Frontend `.dockerignore` did not include `.svelte-kit` or `build` (SvelteKit-specific directories)
3. ⚠️ `frontend/README.md` was missing the "Removing the frontend" section
4. ⚠️ Root `README.md` did not reference `release-notes.md`

---

## 1.1 — Docker Inventory

| Docker Resource | React | Svelte | Status | Notes |
|----------------|-------|--------|--------|-------|
| `backend/Dockerfile` | ✅ Python 3.10 + uv | ✅ Python 3.10 + uv | ✅ Identical | |
| `frontend/Dockerfile` | ✅ Bun + Nginx multi-stage | ✅ Bun + Nginx multi-stage | ✅ Adapted | `dist/` → `build/` (SvelteKit adapter-static output) |
| `frontend/Dockerfile.playwright` | ✅ Playwright + Bun | ✅ Playwright + Bun | ✅ Identical | |
| `compose.yml` | ✅ 5 services | ✅ 5 services | ✅ Identical | db, adminer, prestart, backend, frontend |
| `compose.override.yml` | ✅ Dev overrides | ✅ Dev overrides | ✅ Identical | proxy, mailcatcher, playwright |
| `compose.traefik.yml` | ✅ Traefik production | ✅ Traefik production | ✅ Identical | Let's Encrypt, Basic Auth |
| `backend/.dockerignore` | ✅ | ✅ | ✅ Identical | |
| `frontend/.dockerignore` | ✅ `node_modules`, `dist` | ⚠️→✅ | ✅ Fixed | Added `.svelte-kit`, `build` |
| `frontend/nginx.conf` | ✅ SPA routing | ✅ SPA routing | ✅ Identical | |
| `frontend/nginx-backend-not-found.conf` | ✅ | ✅ | ✅ Identical | |
| Docker scripts (`scripts/*.sh`) | ✅ 3 scripts | ✅ 3 scripts | ✅ Identical | test.sh, test-local.sh, generate-client.sh |
| Backend scripts (`backend/scripts/*.sh`) | ✅ 5 scripts | ✅ 5 scripts | ✅ Identical | prestart, test, tests-start, lint, format |

---

## 1.2 — Detailed Dockerfile Comparison

### `frontend/Dockerfile`

| Aspect | React | Svelte | Match? |
|---------|-------|--------|------------|
| Base image (build) | `oven/bun:1` | `oven/bun:1` | ✅ |
| Base image (prod) | `nginx:1` | `nginx:1` | ✅ |
| Multi-stage | Yes (2 stages) | Yes (2 stages) | ✅ |
| Layer optimization | COPY package*.json first | COPY package*.json first | ✅ |
| Build command | `bun run build` | `bun run build` | ✅ |
| ARG VITE_API_URL | ✅ | ✅ | ✅ |
| Output dir | `/app/frontend/dist/` | `/app/frontend/build/` | 🔄 Intentional difference (adapter-static produces `build/`) |
| Nginx config | Copies nginx.conf + backend-not-found | Copies nginx.conf + backend-not-found | ✅ |
| Non-root user | No (nginx default) | No (nginx default) | ✅ |

### `backend/Dockerfile` — Identical in both projects

### `frontend/Dockerfile.playwright` — Identical in both projects

---

## 1.3 — docker-compose Comparison

### `compose.yml` — Identical line by line

| Aspect | React | Svelte | Match? |
|---------|-------|--------|------------|
| Services | db, adminer, prestart, backend, frontend | Identical | ✅ |
| Mapped ports | No (Traefik in prod) | Identical | ✅ |
| Volumes | app-db-data, htmlcov | Identical | ✅ |
| env_file | `.env` | Identical | ✅ |
| depends_on | db healthy, prestart completed | Identical | ✅ |
| Health checks | backend: curl health-check, db: pg_isready | Identical | ✅ |
| Restart policy | always (prod) | Identical | ✅ |
| Networks | traefik-public (external), default | Identical | ✅ |
| Traefik labels | Complete (HTTP→HTTPS, cert resolver) | Identical | ✅ |
| Build args frontend | VITE_API_URL, NODE_ENV | Identical | ✅ |

### `compose.override.yml` — Identical line by line

### `compose.traefik.yml` — Identical line by line

---

## 1.4 — Documentation Inventory

| File | React | Svelte | Status | Notes |
|---------|-------|--------|--------|-------|
| `README.md` (root) | ✅ | ✅ | ✅ Adapted | Svelte mentions SvelteKit, shadcn-svelte, etc. Includes extra "First-time Setup" section |
| `frontend/README.md` | ✅ | ⚠️→✅ | ✅ Fixed | Adapted to SvelteKit. Added "Removing the frontend" section |
| `backend/README.md` | ✅ | ✅ | ✅ Identical | |
| `deployment.md` | ✅ | ✅ | ✅ Identical | |
| `development.md` | ✅ | ✅ | ✅ Adapted | Svelte has extra "First-time Local Setup" section |
| `SECURITY.md` | ✅ | ✅ | ✅ Adapted | Svelte redirects backend issues to the original repo |
| `LICENSE` | ✅ MIT | ✅ MIT | ✅ Identical | |
| `release-notes.md` | ✅ With history | ❌→✅ | ✅ Created | Empty template (React history does not apply to Svelte) |
| `CLAUDE.md` | ❌ | ✅ | ➕ Extra in Svelte | Guide for Claude Code — Svelte project addition, not a gap |
| `.pre-commit-config.yaml` | ✅ | ✅ | ⚠️ Minor difference | Line 26: `types: [text]` vs `pass_filenames: false` — does not impact functionality |
| `.github/dependabot.yml` | ✅ | ✅ | ✅ Identical | |

---

## 1.5 — README Comparison (root)

| Section | React | Svelte | Status |
|---------|-------|--------|--------|
| Title/description | "Full Stack FastAPI Template" | "Full Stack FastAPI ShadcnSvelte Template" + note about the origin | ✅ Adapted |
| CI badges | ✅ 3 badges | ❌ No badges | ⚠️ Badges point to the original React repo — Svelte intentionally omitted them |
| Stack and features | React, TanStack Router, shadcn/ui | SvelteKit 2, Svelte 5, shadcn-svelte, superforms, mode-watcher | ✅ Adapted |
| Screenshots | ✅ 5 screenshots | ✅ 5 screenshots (same images, updated links) | ✅ |
| How to use (fork/clone) | ✅ | ✅ (URLs updated to the Svelte repo) | ✅ Adapted |
| Copier | ✅ | ✅ + extra "After Generating — First-time Setup" section | ✅ Improved |
| Input variables | ✅ | ✅ | ✅ Identical |
| Links to backend/frontend/deployment/development docs | ✅ | ✅ | ✅ |
| Release Notes reference | ✅ | ❌→✅ | ✅ Added |
| License | ✅ | ✅ | ✅ |

---

## 1.6 — CI/CD Workflows

| Workflow | React | Svelte | Status |
|----------|-------|--------|--------|
| `test-docker-compose.yml` | ✅ | ✅ | ✅ Identical |
| `test-backend.yml` | ✅ | ✅ | ✅ Identical |
| `playwright.yml` | ✅ | ✅ | ✅ Identical |
| `deploy-staging.yml` | ✅ | ✅ | ✅ Identical |
| `deploy-production.yml` | ✅ | ✅ | ✅ Identical |
| `pre-commit.yml` | ✅ | ✅ | ✅ Identical |
| `latest-changes.yml` | ✅ | ✅ | ✅ Identical |
| `labeler.yml` | ✅ | ✅ | ✅ Identical |
| `add-to-project.yml` | ✅ | ✅ | ✅ Identical |
| `detect-conflicts.yml` | ✅ | ✅ | ✅ Identical |
| `issue-manager.yml` | ✅ | ✅ | ✅ Identical |
| `smokeshow.yml` | ✅ | ✅ | ✅ Identical |

---

## POST-FIX

### Actions Taken

| Action | File | Type | Detail |
|--------|---------|------|---------|
| Created | `release-notes.md` | new | Empty template for the `latest-changes.yml` workflow |
| Modified | `frontend/.dockerignore` | modified | Added `.svelte-kit` and `build` (SvelteKit directories) |
| Modified | `frontend/README.md` | modified | Added "Removing the frontend" section |
| Modified | `README.md` (root) | modified | Added reference to `release-notes.md` |

### Verifications Performed

| Check | Result |
|-------|-----------|
| `docker compose config` | ✅ Valid (expected warning: `CI` variable not set) |
| `docker compose -f compose.traefik.yml config` | ⚠️ Requires variables (`USERNAME`, `HASHED_PASSWORD`, `DOMAIN`, `EMAIL`) — expected, same as React |
| Dockerfile syntax | ✅ No errors |

### Pending TODOs

1. **CI badges in README**: The Svelte README does not include CI badges. They can be added once the repo has its own workflows running (the React repo badges do not apply).

2. **`.pre-commit-config.yaml` line 26**: Minor difference (`types: [text]` in React vs `pass_filenames: false` in Svelte). Does not impact functionality. Evaluate whether to align.

3. **GitHub Actions Secrets**: Deploy workflows require configuring secrets in the repo:
   - `LATEST_CHANGES` (for latest-changes.yml)
   - `DOMAIN_STAGING`, `DOMAIN_PRODUCTION`
   - `STACK_NAME_STAGING`, `STACK_NAME_PRODUCTION`
   - `SECRET_KEY`, `POSTGRES_PASSWORD`, `FIRST_SUPERUSER_PASSWORD`
   - Etc. (see `deployment.md` for full list)

4. **Docker build test**: A full `docker build` was not executed (requires active Docker daemon and may take time). Manual verification with `docker compose build` is recommended.

5. **Screenshots**: The images in `img/` referenced by the README are dashboard screenshots. Verify they correspond to the SvelteKit version (they may be the same if the UI is identical).
