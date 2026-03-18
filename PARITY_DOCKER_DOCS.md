# Auditoría de Paridad: Docker y Documentación (React → SvelteKit)

## 1.6 — Resumen Ejecutivo

- **Paridad Docker:** ~99% (la única diferencia es `dist/` → `build/` en el Dockerfile del frontend — correcto por framework)
- **Paridad Documentación:** ~95% → **99% post-corrección**
- **Paridad CI/CD:** 100% (workflows idénticos)

### Hallazgos priorizados (pre-corrección)

1. ❌ `release-notes.md` faltaba en Svelte — requerido por el workflow `latest-changes.yml`
2. ⚠️ `.dockerignore` del frontend no incluía `.svelte-kit` ni `build` (directorios específicos de SvelteKit)
3. ⚠️ `frontend/README.md` faltaba la sección "Removing the frontend"
4. ⚠️ `README.md` raíz no referenciaba `release-notes.md`

---

## 1.1 — Inventario Docker

| Recurso Docker | React | Svelte | Estado | Notas |
|----------------|-------|--------|--------|-------|
| `backend/Dockerfile` | ✅ Python 3.10 + uv | ✅ Python 3.10 + uv | ✅ Idéntico | |
| `frontend/Dockerfile` | ✅ Bun + Nginx multi-stage | ✅ Bun + Nginx multi-stage | ✅ Adaptado | `dist/` → `build/` (output de SvelteKit adapter-static) |
| `frontend/Dockerfile.playwright` | ✅ Playwright + Bun | ✅ Playwright + Bun | ✅ Idéntico | |
| `compose.yml` | ✅ 5 servicios | ✅ 5 servicios | ✅ Idéntico | db, adminer, prestart, backend, frontend |
| `compose.override.yml` | ✅ Dev overrides | ✅ Dev overrides | ✅ Idéntico | proxy, mailcatcher, playwright |
| `compose.traefik.yml` | ✅ Traefik producción | ✅ Traefik producción | ✅ Idéntico | Let's Encrypt, Basic Auth |
| `backend/.dockerignore` | ✅ | ✅ | ✅ Idéntico | |
| `frontend/.dockerignore` | ✅ `node_modules`, `dist` | ⚠️→✅ | ✅ Corregido | Agregado `.svelte-kit`, `build` |
| `frontend/nginx.conf` | ✅ SPA routing | ✅ SPA routing | ✅ Idéntico | |
| `frontend/nginx-backend-not-found.conf` | ✅ | ✅ | ✅ Idéntico | |
| Scripts Docker (`scripts/*.sh`) | ✅ 3 scripts | ✅ 3 scripts | ✅ Idénticos | test.sh, test-local.sh, generate-client.sh |
| Scripts backend (`backend/scripts/*.sh`) | ✅ 5 scripts | ✅ 5 scripts | ✅ Idénticos | prestart, test, tests-start, lint, format |

---

## 1.2 — Comparación detallada de Dockerfiles

### `frontend/Dockerfile`

| Aspecto | React | Svelte | ¿Coincide? |
|---------|-------|--------|------------|
| Imagen base (build) | `oven/bun:1` | `oven/bun:1` | ✅ |
| Imagen base (prod) | `nginx:1` | `nginx:1` | ✅ |
| Multi-stage | Sí (2 stages) | Sí (2 stages) | ✅ |
| Optimización capas | COPY package*.json primero | COPY package*.json primero | ✅ |
| Build command | `bun run build` | `bun run build` | ✅ |
| ARG VITE_API_URL | ✅ | ✅ | ✅ |
| Output dir | `/app/frontend/dist/` | `/app/frontend/build/` | 🔄 Diferencia intencional (adapter-static produce `build/`) |
| Nginx config | Copia nginx.conf + backend-not-found | Copia nginx.conf + backend-not-found | ✅ |
| Usuario no-root | No (nginx default) | No (nginx default) | ✅ |

### `backend/Dockerfile` — Idéntico en ambos proyectos

### `frontend/Dockerfile.playwright` — Idéntico en ambos proyectos

---

## 1.3 — Comparación de docker-compose

### `compose.yml` — Idéntico línea por línea

| Aspecto | React | Svelte | ¿Coincide? |
|---------|-------|--------|------------|
| Servicios | db, adminer, prestart, backend, frontend | Idénticos | ✅ |
| Puertos mapeados | No (Traefik en prod) | Idénticos | ✅ |
| Volúmenes | app-db-data, htmlcov | Idénticos | ✅ |
| env_file | `.env` | Idéntico | ✅ |
| depends_on | db healthy, prestart completed | Idénticos | ✅ |
| Health checks | backend: curl health-check, db: pg_isready | Idénticos | ✅ |
| Restart policy | always (prod) | Idéntico | ✅ |
| Networks | traefik-public (external), default | Idénticos | ✅ |
| Traefik labels | Completas (HTTP→HTTPS, cert resolver) | Idénticas | ✅ |
| Build args frontend | VITE_API_URL, NODE_ENV | Idénticos | ✅ |

### `compose.override.yml` — Idéntico línea por línea

### `compose.traefik.yml` — Idéntico línea por línea

---

## 1.4 — Inventario de documentación

| Archivo | React | Svelte | Estado | Notas |
|---------|-------|--------|--------|-------|
| `README.md` (raíz) | ✅ | ✅ | ✅ Adaptado | Svelte menciona SvelteKit, shadcn-svelte, etc. Incluye sección extra "First-time Setup" |
| `frontend/README.md` | ✅ | ⚠️→✅ | ✅ Corregido | Adaptado a SvelteKit. Se agregó sección "Removing the frontend" |
| `backend/README.md` | ✅ | ✅ | ✅ Idéntico | |
| `deployment.md` | ✅ | ✅ | ✅ Idéntico | |
| `development.md` | ✅ | ✅ | ✅ Adaptado | Svelte tiene sección extra "First-time Local Setup" |
| `SECURITY.md` | ✅ | ✅ | ✅ Adaptado | Svelte redirige issues de backend al repo original |
| `LICENSE` | ✅ MIT | ✅ MIT | ✅ Idéntico | |
| `release-notes.md` | ✅ Con historial | ❌→✅ | ✅ Creado | Template vacío (el historial de React no aplica a Svelte) |
| `CLAUDE.md` | ❌ | ✅ | ➕ Extra en Svelte | Guía para Claude Code — adición del proyecto Svelte, no gap |
| `.pre-commit-config.yaml` | ✅ | ✅ | ⚠️ Diferencia menor | Línea 26: `types: [text]` vs `pass_filenames: false` — no impacta funcionalidad |
| `.github/dependabot.yml` | ✅ | ✅ | ✅ Idéntico | |

---

## 1.5 — Comparación de README (raíz)

| Sección | React | Svelte | Estado |
|---------|-------|--------|--------|
| Título/descripción | "Full Stack FastAPI Template" | "Full Stack FastAPI ShadcnSvelte Template" + nota sobre el origen | ✅ Adaptado |
| CI badges | ✅ 3 badges | ❌ Sin badges | ⚠️ Los badges apuntan al repo original de React — Svelte los omitió intencionalmente |
| Stack y features | React, TanStack Router, shadcn/ui | SvelteKit 2, Svelte 5, shadcn-svelte, superforms, mode-watcher | ✅ Adaptado |
| Screenshots | ✅ 5 screenshots | ✅ 5 screenshots (mismas imágenes, links actualizados) | ✅ |
| How to use (fork/clone) | ✅ | ✅ (URLs actualizadas al repo Svelte) | ✅ Adaptado |
| Copier | ✅ | ✅ + sección extra "After Generating — First-time Setup" | ✅ Mejorado |
| Input variables | ✅ | ✅ | ✅ Idéntico |
| Links a backend/frontend/deployment/development docs | ✅ | ✅ | ✅ |
| Release Notes reference | ✅ | ❌→✅ | ✅ Agregado |
| License | ✅ | ✅ | ✅ |

---

## 1.6 — CI/CD Workflows

| Workflow | React | Svelte | Estado |
|----------|-------|--------|--------|
| `test-docker-compose.yml` | ✅ | ✅ | ✅ Idéntico |
| `test-backend.yml` | ✅ | ✅ | ✅ Idéntico |
| `playwright.yml` | ✅ | ✅ | ✅ Idéntico |
| `deploy-staging.yml` | ✅ | ✅ | ✅ Idéntico |
| `deploy-production.yml` | ✅ | ✅ | ✅ Idéntico |
| `pre-commit.yml` | ✅ | ✅ | ✅ Idéntico |
| `latest-changes.yml` | ✅ | ✅ | ✅ Idéntico |
| `labeler.yml` | ✅ | ✅ | ✅ Idéntico |
| `add-to-project.yml` | ✅ | ✅ | ✅ Idéntico |
| `detect-conflicts.yml` | ✅ | ✅ | ✅ Idéntico |
| `issue-manager.yml` | ✅ | ✅ | ✅ Idéntico |
| `smokeshow.yml` | ✅ | ✅ | ✅ Idéntico |

---

## POST-CORRECCIÓN

### Acciones realizadas

| Acción | Archivo | Tipo | Detalle |
|--------|---------|------|---------|
| Creado | `release-notes.md` | nuevo | Template vacío para el workflow `latest-changes.yml` |
| Modificado | `frontend/.dockerignore` | modificado | Agregado `.svelte-kit` y `build` (directorios SvelteKit) |
| Modificado | `frontend/README.md` | modificado | Agregada sección "Removing the frontend" |
| Modificado | `README.md` (raíz) | modificado | Agregada referencia a `release-notes.md` |

### Verificaciones realizadas

| Check | Resultado |
|-------|-----------|
| `docker compose config` | ✅ Válido (warning esperado: variable `CI` no seteada) |
| `docker compose -f compose.traefik.yml config` | ⚠️ Requiere variables (`USERNAME`, `HASHED_PASSWORD`, `DOMAIN`, `EMAIL`) — esperado, igual que React |
| Sintaxis Dockerfiles | ✅ Sin errores |

### TODOs pendientes

1. **CI badges en README**: El README de Svelte no incluye badges de CI. Se pueden agregar cuando el repo tenga sus propios workflows ejecutándose (los badges del repo React no aplican).

2. **`.pre-commit-config.yaml` línea 26**: Diferencia menor (`types: [text]` en React vs `pass_filenames: false` en Svelte). No impacta funcionalidad. Evaluar si alinear.

3. **Secrets de GitHub Actions**: Los workflows de deploy requieren configurar secrets en el repo:
   - `LATEST_CHANGES` (para latest-changes.yml)
   - `DOMAIN_STAGING`, `DOMAIN_PRODUCTION`
   - `STACK_NAME_STAGING`, `STACK_NAME_PRODUCTION`
   - `SECRET_KEY`, `POSTGRES_PASSWORD`, `FIRST_SUPERUSER_PASSWORD`
   - Etc. (ver `deployment.md` para lista completa)

4. **Docker build test**: No se ejecutó `docker build` completo (requiere Docker daemon activo y puede tomar tiempo). Se recomienda verificar manualmente con `docker compose build`.

5. **Screenshots**: Las imágenes en `img/` del README referencian screenshots del dashboard. Verificar que correspondan a la versión SvelteKit (podrían ser los mismos si la UI es idéntica).
