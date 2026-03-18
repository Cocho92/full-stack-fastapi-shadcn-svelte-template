# FastAPI Project - Frontend

The frontend is built with [SvelteKit 2](https://kit.svelte.dev/), [Svelte 5](https://svelte.dev/), [TypeScript](https://www.typescriptlang.org/), [TanStack Query](https://tanstack.com/query), [shadcn-svelte](https://www.shadcn-svelte.com/) and [Tailwind CSS v4](https://tailwindcss.com/).

## Requirements

- [Bun](https://bun.sh/)

## Quick Start

```bash
bun install
bun run dev
```

Then open your browser at http://localhost:5173/.

This dev server runs outside Docker with live reload, which is the recommended workflow for frontend development. Once satisfied with your changes, the Docker image can be built to test in a production-like environment.

Check `package.json` for other available scripts.

### Removing the frontend

If you are developing an API-only app and want to remove the frontend, you can do it easily:

* Remove the `./frontend` directory.

* In the `compose.yml` file, remove the whole service / section `frontend`.

* In the `compose.override.yml` file, remove the whole service / section `frontend` and `playwright`.

Done, you have a frontend-less (api-only) app. 🤓

---

If you want, you can also remove the `FRONTEND` environment variables from:

* `.env`
* `./scripts/*.sh`

But it would be only to clean them up, leaving them won't really have any effect either way.

## Generate Client

Whenever backend routes or models change, regenerate the OpenAPI client:

```bash
bash ./scripts/generate-client.sh
```

This script fetches the OpenAPI schema from the running backend and regenerates `frontend/src/client/`. Never edit those files manually — commit the generated output instead.

## Using a Remote API

Set `VITE_API_URL` in `frontend/.env` to point to a remote backend:

```env
VITE_API_URL=https://api.my-domain.example.com
```

## Code Structure

- `frontend/src/routes/` — SvelteKit file-based routing. The `(app)/` group contains auth-protected pages.
- `frontend/src/client/` — Auto-generated OpenAPI client. Never edit manually.
- `frontend/src/lib/components/ui/` — shadcn-svelte primitives (bits-ui v2 based).
- `frontend/src/lib/auth.ts` — Auth store (`accessToken`, `isLoggedIn()`, `login()`, `logout()`).

## End-to-End Testing with Playwright

Requires the backend running. Start it with:

```bash
docker compose up -d --wait backend
```

Then run tests:

```bash
bunx playwright test
bunx playwright test --ui   # UI mode
```

To tear down the stack and clean test data:

```bash
docker compose down -v
```

For more information, refer to the [Playwright documentation](https://playwright.dev/docs/intro).
