# Parity Audit: React → SvelteKit

## 1.7 — Executive Summary

- **Estimated parity:** ~98%
- **Missing files/components:** 0 (functional)
- **Files with significant divergences:** 0
- **Dead files in Svelte:** 1 (`src/utils.ts` — not imported anywhere)
- **shadcn components not ported (not used in React):** 1 (`button-group` — exists in React but is not imported in any component)
- **Installed dependency without usage:** 1 (`formsnap` — in package.json but not imported in any file)

### Findings priority

1. ~~No missing components/pages~~ — Everything exists
2. The `src/utils.ts` file in Svelte is dead code (copy of the React pattern with `this` binding, but Svelte uses `$lib/utils.ts` instead)
3. `button-group` does not need to be ported (not used in React)
4. `formsnap` can be removed from package.json (not used, superforms is used directly)

---

## 1.1 — Inventory of both projects

| Category | React (count) | Svelte (count) | Difference |
|----------|---------------|----------------|------------|
| Pages/routes | 8 | 8 | 0 |
| Layouts | 3 (root, _layout, AuthLayout) | 4 (root, root +layout.ts, (app), AuthLayout) | 0 functional (SvelteKit separates layout.svelte + layout.ts) |
| UI components (shadcn) | 24 | 22 + 2 custom | 0 functional (button-group is not used) |
| Business components | 21 | 21 | 0 |
| Hooks/stores | 4 hooks | 2 hooks + 1 store (auth.ts) | 0 functional (useCustomToast integrated in lib/utils) |
| Utilities | 2 (utils.ts, lib/utils.ts) | 2 (utils.ts dead, lib/utils.ts) | 0 functional |
| Types | 3 (types.gen, schemas.gen, vite-env.d) | 3 (types.gen, schemas.gen, vite-env.d) | 0 |
| API routes | 0 (SPA) | 0 (SPA) | 0 |
| Config files | 7 (package.json, tsconfig, vite, biome, components, openapi-ts, playwright) | 7 (package.json, tsconfig, svelte.config, vite, biome, components, openapi-ts, playwright) | 0 |
| Environment variables | 2 (.env root, .env frontend) | 2 (.env root, .env frontend) | 0 |

---

## 1.2 — File-by-file correspondence map

### Pages/Routes

| React file | Expected Svelte file | Status |
|------------|---------------------|--------|
| `routes/__root.tsx` | `routes/+layout.svelte` + `routes/+layout.ts` | ✅ Exists and complete |
| `routes/login.tsx` | `routes/login/+page.svelte` | ✅ Exists and complete |
| `routes/signup.tsx` | `routes/signup/+page.svelte` | ✅ Exists and complete |
| `routes/recover-password.tsx` | `routes/recover-password/+page.svelte` | ✅ Exists and complete |
| `routes/reset-password.tsx` | `routes/reset-password/+page.svelte` | ✅ Exists and complete |
| `routes/_layout.tsx` | `routes/(app)/+layout.svelte` + `routes/(app)/+layout.ts` | ✅ Exists and complete |
| `routes/_layout/index.tsx` | `routes/(app)/+page.svelte` | ✅ Exists and complete |
| `routes/_layout/admin.tsx` | `routes/(app)/admin/+page.svelte` + `+page.ts` | ✅ Exists and complete |
| `routes/_layout/items.tsx` | `routes/(app)/items/+page.svelte` | ✅ Exists and complete |
| `routes/_layout/settings.tsx` | `routes/(app)/settings/+page.svelte` | ✅ Exists and complete |

### Business components

| React file | Expected Svelte file | Status |
|------------|---------------------|--------|
| `components/Common/AuthLayout.tsx` | `lib/components/common/AuthLayout.svelte` | ✅ Exists and complete |
| `components/Common/DataTable.tsx` | `lib/components/common/DataTable.svelte` | ✅ Exists and complete |
| `components/Common/Footer.tsx` | `lib/components/common/Footer.svelte` | 🔄 Exists, uses inline SVG instead of react-icons (correct for Svelte) |
| `components/Common/Logo.tsx` | `lib/components/common/Logo.svelte` | ✅ Exists and complete |
| `components/Common/Appearance.tsx` | `lib/components/common/Appearance.svelte` | 🔄 Exists, consolidates sidebar+standalone into one component with variant (correct) |
| `components/Common/ErrorComponent.tsx` | `routes/+error.svelte` | 🔄 Exists as unified +error.svelte (handles 404 + generic error — idiomatic in SvelteKit) |
| `components/Common/NotFound.tsx` | `routes/+error.svelte` | 🔄 Same file as ErrorComponent (idiomatic in SvelteKit) |
| `components/Admin/AddUser.tsx` | `lib/components/admin/AddUser.svelte` | ✅ Exists and complete |
| `components/Admin/EditUser.tsx` | `lib/components/admin/EditUser.svelte` | ✅ Exists and complete |
| `components/Admin/DeleteUser.tsx` | `lib/components/admin/DeleteUser.svelte` | ✅ Exists and complete |
| `components/Admin/UserActionsMenu.tsx` | `lib/components/admin/UserActionsMenu.svelte` | ✅ Exists and complete |
| `components/Admin/columns.tsx` | `lib/components/admin/columns.ts` | 🔄 Simple columns (rendering in +page.svelte via snippets — idiomatic in Svelte) |
| `components/Items/AddItem.tsx` | `lib/components/items/AddItem.svelte` | ✅ Exists and complete |
| `components/Items/EditItem.tsx` | `lib/components/items/EditItem.svelte` | ✅ Exists and complete |
| `components/Items/DeleteItem.tsx` | `lib/components/items/DeleteItem.svelte` | ✅ Exists and complete |
| `components/Items/ItemActionsMenu.tsx` | `lib/components/items/ItemActionsMenu.svelte` | ✅ Exists and complete |
| `components/Items/columns.tsx` | `lib/components/items/columns.ts` | 🔄 Simple columns (rendering in +page.svelte via snippets — idiomatic in Svelte) |
| `components/Sidebar/AppSidebar.tsx` | `lib/components/sidebar/AppSidebar.svelte` | ✅ Exists and complete |
| `components/Sidebar/Main.tsx` | `lib/components/sidebar/Main.svelte` | ✅ Exists and complete |
| `components/Sidebar/User.tsx` | `lib/components/sidebar/User.svelte` | ✅ Exists and complete |
| `components/UserSettings/UserInformation.tsx` | `lib/components/user-settings/UserInformation.svelte` | ✅ Exists and complete |
| `components/UserSettings/ChangePassword.tsx` | `lib/components/user-settings/ChangePassword.svelte` | ✅ Exists and complete |
| `components/UserSettings/DeleteAccount.tsx` | `lib/components/user-settings/DeleteAccount.svelte` | ✅ Exists and complete |
| `components/UserSettings/DeleteConfirmation.tsx` | `lib/components/user-settings/DeleteConfirmation.svelte` | ✅ Exists and complete |
| `components/Pending/PendingItems.tsx` | `lib/components/pending/PendingItems.svelte` | ✅ Exists and complete |
| `components/Pending/PendingUsers.tsx` | `lib/components/pending/PendingUsers.svelte` | ✅ Exists and complete |
| `components/theme-provider.tsx` | N/A | 🔄 Not needed — Svelte uses `mode-watcher` directly |

### Hooks/Stores

| React file | Expected Svelte file | Status |
|------------|---------------------|--------|
| `hooks/useAuth.ts` | `lib/auth.ts` | 🔄 Store instead of hook (correct Svelte pattern) |
| `hooks/useCustomToast.ts` | `lib/utils.ts` (showSuccessToast/showErrorToast functions) | 🔄 Integrated in utils instead of separate hook (correct) |
| `hooks/useCopyToClipboard.ts` | `lib/hooks/copy-to-clipboard.svelte.ts` | ✅ Exists and complete |
| `hooks/useMobile.ts` | `lib/hooks/is-mobile.svelte.ts` | ✅ Exists and complete (uses Svelte 5 MediaQuery) |

### UI Components (shadcn)

| React file | Expected Svelte file | Status |
|------------|---------------------|--------|
| `ui/alert.tsx` | `ui/alert/` | ✅ Installed |
| `ui/avatar.tsx` | `ui/avatar/` | ✅ Installed |
| `ui/badge.tsx` | `ui/badge/` | ✅ Installed |
| `ui/button.tsx` | `ui/button/` | ✅ Installed |
| `ui/button-group.tsx` | N/A | ➕ Not ported — Not used in any React component |
| `ui/card.tsx` | `ui/card/` | ✅ Installed |
| `ui/checkbox.tsx` | `ui/checkbox/` | ✅ Installed |
| `ui/dialog.tsx` | `ui/dialog/` | ✅ Installed |
| `ui/dropdown-menu.tsx` | `ui/dropdown-menu/` | ✅ Installed |
| `ui/form.tsx` | N/A | 🔄 Not needed — Svelte uses sveltekit-superforms directly |
| `ui/input.tsx` | `ui/input/` | ✅ Installed |
| `ui/label.tsx` | `ui/label/` | ✅ Installed |
| `ui/loading-button.tsx` | `ui/loading-button.svelte` | ✅ Custom, ported |
| `ui/pagination.tsx` | `ui/pagination/` | ✅ Installed |
| `ui/password-input.tsx` | `ui/password-input.svelte` | ✅ Custom, ported |
| `ui/select.tsx` | `ui/select/` | ✅ Installed |
| `ui/separator.tsx` | `ui/separator/` | ✅ Installed |
| `ui/sheet.tsx` | `ui/sheet/` | ✅ Installed |
| `ui/sidebar.tsx` | `ui/sidebar/` | ✅ Installed |
| `ui/skeleton.tsx` | `ui/skeleton/` | ✅ Installed |
| `ui/sonner.tsx` | N/A | 🔄 Not needed — Svelte uses `svelte-sonner` directly |
| `ui/table.tsx` | `ui/table/` | ✅ Installed |
| `ui/tabs.tsx` | `ui/tabs/` | ✅ Installed |
| `ui/tooltip.tsx` | `ui/tooltip/` | ✅ Installed |
| N/A | `ui/scroll-area/` | ➕ Exists only in Svelte (may be used internally by shadcn-svelte) |

### Utilities and Config

| React file | Expected Svelte file | Status |
|------------|---------------------|--------|
| `utils.ts` | `utils.ts` | ⚠️ Exists but is dead code (never imported — Svelte uses `$lib/utils.ts` instead) |
| `lib/utils.ts` | `lib/utils.ts` | ✅ Exists and complete (includes cn, getInitials, handleError, toast helpers) |
| `client/*` (auto-generated) | `client/*` (auto-generated) | ✅ Identical structure |

---

## 1.3 — Dependency comparison

| React dependency | Expected Svelte equivalent | Status in Svelte |
|------------------|---------------------------|------------------|
| `react`, `react-dom` | `svelte` | ✅ Installed |
| `@tanstack/react-router` | `@sveltejs/kit` (file-based routing) | ✅ Installed |
| `@tanstack/react-query` | `@tanstack/svelte-query` | ✅ Installed |
| `@tanstack/react-table` | `@tanstack/svelte-table` | ✅ Installed |
| `react-hook-form` + `@hookform/resolvers` | `sveltekit-superforms` | ✅ Installed |
| `zod` | `zod` | ✅ Installed |
| `next-themes` | `mode-watcher` | ✅ Installed |
| `sonner` | `svelte-sonner` | ✅ Installed |
| `lucide-react` | `@lucide/svelte` | ✅ Installed |
| `react-icons` (only for Footer) | Inline SVG | 🔄 Uses alternative (direct SVG — correct) |
| `react-error-boundary` | Native SvelteKit `+error.svelte` | 🔄 Uses native alternative |
| `@radix-ui/*` (11 packages) | `bits-ui` | ✅ Installed (bits-ui is the foundation of shadcn-svelte) |
| `class-variance-authority` | `class-variance-authority` | ✅ Installed |
| `clsx` | `clsx` | ✅ Installed |
| `tailwind-merge` | `tailwind-merge` | ✅ Installed |
| `tailwindcss` + `@tailwindcss/vite` | `tailwindcss` + `@tailwindcss/vite` | ✅ Installed |
| `tw-animate-css` | `tw-animate-css` | ✅ Installed |
| `axios` | `axios` | ✅ Installed |
| `form-data` | `form-data` | ✅ Installed |
| N/A | `formsnap` | ➕ Installed but not used |
| N/A | `tailwind-variants` | ➕ Extra in Svelte (may be used internally by shadcn-svelte) |

---

## 1.4 — shadcn component comparison

| shadcn/ui component (React) | shadcn-svelte equivalent | Installed? | Customized in React? | Customization ported? |
|------------------------------|--------------------------|------------|----------------------|-----------------------|
| Alert | alert | ✅ | No | N/A |
| Avatar | avatar | ✅ | No | N/A |
| Badge | badge | ✅ | No | N/A |
| Button | button | ✅ | No | N/A |
| Button Group | N/A | ❌ Not installed | Yes (custom) | No — but not used in React |
| Card | card | ✅ | No | N/A |
| Checkbox | checkbox | ✅ | No | N/A |
| Dialog | dialog | ✅ | No | N/A |
| Dropdown Menu | dropdown-menu | ✅ | No | N/A |
| Form | N/A | 🔄 | Yes (react-hook-form wrapper) | Svelte uses superforms |
| Input | input | ✅ | No | N/A |
| Label | label | ✅ | No | N/A |
| Loading Button | loading-button.svelte | ✅ | Yes (custom) | ✅ Ported |
| Pagination | pagination | ✅ | No | N/A |
| Password Input | password-input.svelte | ✅ | Yes (custom) | ✅ Ported |
| Select | select | ✅ | No | N/A |
| Separator | separator | ✅ | No | N/A |
| Sheet | sheet | ✅ | No | N/A |
| Sidebar | sidebar | ✅ | No | N/A |
| Skeleton | skeleton | ✅ | No | N/A |
| Sonner | N/A | 🔄 | Yes (re-export) | Svelte imports svelte-sonner directly |
| Table | table | ✅ | No | N/A |
| Tabs | tabs | ✅ | No | N/A |
| Tooltip | tooltip | ✅ | No | N/A |

---

## 1.5 — Logic divergences

**No significant functional divergences were found.**

All detected differences are approach-related (framework idioms), not functional:

| Component | Difference | Type |
|-----------|-----------|------|
| Footer | React uses `react-icons`, Svelte uses inline SVG | 🔄 Different approach, same visual result |
| Appearance | React has 2 separate components (sidebar + standalone), Svelte consolidates with `variant` prop | 🔄 Better organization in Svelte |
| ErrorComponent + NotFound | React has 2 components, Svelte has 1 `+error.svelte` with conditional logic | 🔄 Idiomatic in SvelteKit |
| Admin/Items columns | React defines rendering in columns.tsx, Svelte in +page.svelte via snippets | 🔄 Idiomatic in Svelte (snippets) |
| Auth | React uses hook with mutations, Svelte uses store + pure functions | 🔄 Idiomatic in Svelte |
| Toast helpers | React in separate hook (useCustomToast), Svelte in lib/utils.ts | 🔄 Consolidated in utils |
| Settings tabs | React has `slice(0, 3)` for superuser which is a no-op (tabsConfig has exactly 3 items), Svelte does not have that line | No functional impact |

---

## 1.6 — Configuration and environment

### Tailwind Config

Both projects use **Tailwind CSS v4** with `@theme inline` and oklch CSS variables.

| Aspect | React (`index.css`) | Svelte (`app.css`) | Identical? |
|--------|--------------------|--------------------|------------|
| Light mode colors | oklch values | oklch values (identical) | ✅ |
| Dark mode colors | oklch values | oklch values (identical) | ✅ |
| Radius | `--radius: 0.625rem` | `--radius: 0.625rem` | ✅ |
| Chart colors | 5 colors | 5 colors (identical) | ✅ |
| Sidebar colors | Complete | Complete (identical) | ✅ |
| Base styles | border-border, bg-background, cursor: pointer | Identical | ✅ |
| `@custom-variant dark` | Yes | Yes | ✅ |
| Import tw-animate-css | `@import "tw-animate-css"` | `@import "tw-animate-css"` | ✅ |

### Environment variables

| Variable | React | Svelte | Identical? |
|----------|-------|--------|------------|
| `VITE_API_URL` | `http://localhost:8000` | `http://localhost:8000` | ✅ |
| `MAILCATCHER_HOST` | `http://localhost:1080` | `http://localhost:1080` | ✅ |
| Root `.env` | Complete | Complete (only differs in PROJECT_NAME/STACK_NAME) | ✅ |

### Import aliases

| Alias | React (tsconfig.json) | Svelte (tsconfig.json + svelte.config) |
|-------|-----------------------|-----------------------------------------|
| `@/*` | `./src/*` | `./src/*` | ✅ |
| `$lib` | N/A | `./src/lib` | ➕ Extra idiomatic SvelteKit alias |

---

## POST-CORRECTION

### Final parity status

| Category | React | Svelte | Parity |
|----------|-------|--------|--------|
| Pages | 8 | 8 | ✅ 100% |
| Business components | 21 | 21 | ✅ 100% |
| Stores/hooks | 4 | 3 (consolidated) | ✅ 100% functional |
| API routes | 0 | 0 | ✅ 100% |
| Features (auth, CRUD items, CRUD users, settings, theme) | 5 | 5 | ✅ 100% |
| Shadcn components (used) | 23 | 23 | ✅ 100% |
| Config (tailwind, env, aliases) | ✅ | ✅ | ✅ 100% |

### Actions taken

| Action | File | Type | Detail |
|--------|------|------|--------|
| None needed | — | — | The projects are already at full functional parity |

### Pending TODOs

1. **Optional cleanup — dead `src/utils.ts`**: The `frontend/src/utils.ts` file in Svelte is a copy from React with the `this` binding pattern for `handleError`. It is not imported anywhere (Svelte uses `$lib/utils.ts`). It can be removed without impact.

2. **Optional cleanup — unused `formsnap`**: The `formsnap` dependency is in `package.json` but is not imported in any `.svelte` or `.ts` file. It can be removed with `bun remove formsnap`.

3. **Manual testing recommended**: Although code parity is complete, it is recommended to manually verify:
   - Full login/signup/recover/reset password flow
   - Item and user CRUD
   - Dark/light theme switching
   - Responsiveness and sidebar on mobile
   - Tab behavior in settings
   - Copy-to-clipboard in items table
