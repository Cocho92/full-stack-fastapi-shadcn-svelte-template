# Auditoría de Paridad: React → SvelteKit

## 1.7 — Resumen Ejecutivo

- **Paridad estimada:** ~98%
- **Archivos/componentes faltantes:** 0 (funcionales)
- **Archivos con divergencias significativas:** 0
- **Archivos muertos en Svelte:** 1 (`src/utils.ts` — no se importa en ningún lado)
- **Componentes shadcn no portados (no usados en React):** 1 (`button-group` — existe en React pero no se importa en ningún componente)
- **Dependencia instalada sin uso:** 1 (`formsnap` — en package.json pero no importada en ningún archivo)

### Prioridad de hallazgos

1. ~~Sin componentes/páginas faltantes~~ — Todo existe
2. El archivo `src/utils.ts` en Svelte es código muerto (copia del patrón React con `this` binding, pero Svelte usa `$lib/utils.ts` en su lugar)
3. `button-group` no necesita portarse (no se usa en React)
4. `formsnap` puede eliminarse del package.json (no se usa, superforms se usa directamente)

---

## 1.1 — Inventario de ambos proyectos

| Categoría | React (cantidad) | Svelte (cantidad) | Diferencia |
|-----------|------------------|--------------------|------------|
| Páginas/rutas | 8 | 8 | 0 |
| Layouts | 3 (root, _layout, AuthLayout) | 4 (root, root +layout.ts, (app), AuthLayout) | 0 funcional (SvelteKit separa layout.svelte + layout.ts) |
| Componentes UI (shadcn) | 24 | 22 + 2 custom | 0 funcional (button-group no se usa) |
| Componentes de negocio | 21 | 21 | 0 |
| Hooks/stores | 4 hooks | 2 hooks + 1 store (auth.ts) | 0 funcional (useCustomToast integrado en lib/utils) |
| Utilidades | 2 (utils.ts, lib/utils.ts) | 2 (utils.ts muerto, lib/utils.ts) | 0 funcional |
| Tipos | 3 (types.gen, schemas.gen, vite-env.d) | 3 (types.gen, schemas.gen, vite-env.d) | 0 |
| API routes | 0 (SPA) | 0 (SPA) | 0 |
| Archivos de config | 7 (package.json, tsconfig, vite, biome, components, openapi-ts, playwright) | 7 (package.json, tsconfig, svelte.config, vite, biome, components, openapi-ts, playwright) | 0 |
| Variables de entorno | 2 (.env root, .env frontend) | 2 (.env root, .env frontend) | 0 |

---

## 1.2 — Mapa de correspondencia archivo por archivo

### Páginas/Rutas

| Archivo React | Archivo Svelte esperado | Estado |
|---------------|------------------------|--------|
| `routes/__root.tsx` | `routes/+layout.svelte` + `routes/+layout.ts` | ✅ Existe y completo |
| `routes/login.tsx` | `routes/login/+page.svelte` | ✅ Existe y completo |
| `routes/signup.tsx` | `routes/signup/+page.svelte` | ✅ Existe y completo |
| `routes/recover-password.tsx` | `routes/recover-password/+page.svelte` | ✅ Existe y completo |
| `routes/reset-password.tsx` | `routes/reset-password/+page.svelte` | ✅ Existe y completo |
| `routes/_layout.tsx` | `routes/(app)/+layout.svelte` + `routes/(app)/+layout.ts` | ✅ Existe y completo |
| `routes/_layout/index.tsx` | `routes/(app)/+page.svelte` | ✅ Existe y completo |
| `routes/_layout/admin.tsx` | `routes/(app)/admin/+page.svelte` + `+page.ts` | ✅ Existe y completo |
| `routes/_layout/items.tsx` | `routes/(app)/items/+page.svelte` | ✅ Existe y completo |
| `routes/_layout/settings.tsx` | `routes/(app)/settings/+page.svelte` | ✅ Existe y completo |

### Componentes de negocio

| Archivo React | Archivo Svelte esperado | Estado |
|---------------|------------------------|--------|
| `components/Common/AuthLayout.tsx` | `lib/components/common/AuthLayout.svelte` | ✅ Existe y completo |
| `components/Common/DataTable.tsx` | `lib/components/common/DataTable.svelte` | ✅ Existe y completo |
| `components/Common/Footer.tsx` | `lib/components/common/Footer.svelte` | 🔄 Existe, usa SVG inline en vez de react-icons (correcto para Svelte) |
| `components/Common/Logo.tsx` | `lib/components/common/Logo.svelte` | ✅ Existe y completo |
| `components/Common/Appearance.tsx` | `lib/components/common/Appearance.svelte` | 🔄 Existe, consolida sidebar+standalone en un componente con variante (correcto) |
| `components/Common/ErrorComponent.tsx` | `routes/+error.svelte` | 🔄 Existe como +error.svelte unificado (maneja 404 + error genérico — idiomático en SvelteKit) |
| `components/Common/NotFound.tsx` | `routes/+error.svelte` | 🔄 Mismo archivo que ErrorComponent (idiomático en SvelteKit) |
| `components/Admin/AddUser.tsx` | `lib/components/admin/AddUser.svelte` | ✅ Existe y completo |
| `components/Admin/EditUser.tsx` | `lib/components/admin/EditUser.svelte` | ✅ Existe y completo |
| `components/Admin/DeleteUser.tsx` | `lib/components/admin/DeleteUser.svelte` | ✅ Existe y completo |
| `components/Admin/UserActionsMenu.tsx` | `lib/components/admin/UserActionsMenu.svelte` | ✅ Existe y completo |
| `components/Admin/columns.tsx` | `lib/components/admin/columns.ts` | 🔄 Columnas simples (renderizado en +page.svelte vía snippets — idiomático en Svelte) |
| `components/Items/AddItem.tsx` | `lib/components/items/AddItem.svelte` | ✅ Existe y completo |
| `components/Items/EditItem.tsx` | `lib/components/items/EditItem.svelte` | ✅ Existe y completo |
| `components/Items/DeleteItem.tsx` | `lib/components/items/DeleteItem.svelte` | ✅ Existe y completo |
| `components/Items/ItemActionsMenu.tsx` | `lib/components/items/ItemActionsMenu.svelte` | ✅ Existe y completo |
| `components/Items/columns.tsx` | `lib/components/items/columns.ts` | 🔄 Columnas simples (renderizado en +page.svelte vía snippets — idiomático en Svelte) |
| `components/Sidebar/AppSidebar.tsx` | `lib/components/sidebar/AppSidebar.svelte` | ✅ Existe y completo |
| `components/Sidebar/Main.tsx` | `lib/components/sidebar/Main.svelte` | ✅ Existe y completo |
| `components/Sidebar/User.tsx` | `lib/components/sidebar/User.svelte` | ✅ Existe y completo |
| `components/UserSettings/UserInformation.tsx` | `lib/components/user-settings/UserInformation.svelte` | ✅ Existe y completo |
| `components/UserSettings/ChangePassword.tsx` | `lib/components/user-settings/ChangePassword.svelte` | ✅ Existe y completo |
| `components/UserSettings/DeleteAccount.tsx` | `lib/components/user-settings/DeleteAccount.svelte` | ✅ Existe y completo |
| `components/UserSettings/DeleteConfirmation.tsx` | `lib/components/user-settings/DeleteConfirmation.svelte` | ✅ Existe y completo |
| `components/Pending/PendingItems.tsx` | `lib/components/pending/PendingItems.svelte` | ✅ Existe y completo |
| `components/Pending/PendingUsers.tsx` | `lib/components/pending/PendingUsers.svelte` | ✅ Existe y completo |
| `components/theme-provider.tsx` | N/A | 🔄 No necesario — Svelte usa `mode-watcher` directamente |

### Hooks/Stores

| Archivo React | Archivo Svelte esperado | Estado |
|---------------|------------------------|--------|
| `hooks/useAuth.ts` | `lib/auth.ts` | 🔄 Store en vez de hook (patrón Svelte correcto) |
| `hooks/useCustomToast.ts` | `lib/utils.ts` (funciones showSuccessToast/showErrorToast) | 🔄 Integrado en utils en vez de hook separado (correcto) |
| `hooks/useCopyToClipboard.ts` | `lib/hooks/copy-to-clipboard.svelte.ts` | ✅ Existe y completo |
| `hooks/useMobile.ts` | `lib/hooks/is-mobile.svelte.ts` | ✅ Existe y completo (usa MediaQuery de Svelte 5) |

### Componentes UI (shadcn)

| Archivo React | Archivo Svelte esperado | Estado |
|---------------|------------------------|--------|
| `ui/alert.tsx` | `ui/alert/` | ✅ Instalado |
| `ui/avatar.tsx` | `ui/avatar/` | ✅ Instalado |
| `ui/badge.tsx` | `ui/badge/` | ✅ Instalado |
| `ui/button.tsx` | `ui/button/` | ✅ Instalado |
| `ui/button-group.tsx` | N/A | ➕ No portado — No se usa en ningún componente React |
| `ui/card.tsx` | `ui/card/` | ✅ Instalado |
| `ui/checkbox.tsx` | `ui/checkbox/` | ✅ Instalado |
| `ui/dialog.tsx` | `ui/dialog/` | ✅ Instalado |
| `ui/dropdown-menu.tsx` | `ui/dropdown-menu/` | ✅ Instalado |
| `ui/form.tsx` | N/A | 🔄 No necesario — Svelte usa sveltekit-superforms directamente |
| `ui/input.tsx` | `ui/input/` | ✅ Instalado |
| `ui/label.tsx` | `ui/label/` | ✅ Instalado |
| `ui/loading-button.tsx` | `ui/loading-button.svelte` | ✅ Custom, portado |
| `ui/pagination.tsx` | `ui/pagination/` | ✅ Instalado |
| `ui/password-input.tsx` | `ui/password-input.svelte` | ✅ Custom, portado |
| `ui/select.tsx` | `ui/select/` | ✅ Instalado |
| `ui/separator.tsx` | `ui/separator/` | ✅ Instalado |
| `ui/sheet.tsx` | `ui/sheet/` | ✅ Instalado |
| `ui/sidebar.tsx` | `ui/sidebar/` | ✅ Instalado |
| `ui/skeleton.tsx` | `ui/skeleton/` | ✅ Instalado |
| `ui/sonner.tsx` | N/A | 🔄 No necesario — Svelte usa `svelte-sonner` directamente |
| `ui/table.tsx` | `ui/table/` | ✅ Instalado |
| `ui/tabs.tsx` | `ui/tabs/` | ✅ Instalado |
| `ui/tooltip.tsx` | `ui/tooltip/` | ✅ Instalado |
| N/A | `ui/scroll-area/` | ➕ Existe solo en Svelte (puede ser usado internamente por shadcn-svelte) |

### Utilidades y Config

| Archivo React | Archivo Svelte esperado | Estado |
|---------------|------------------------|--------|
| `utils.ts` | `utils.ts` | ⚠️ Existe pero es código muerto (nunca se importa — Svelte usa `$lib/utils.ts` en su lugar) |
| `lib/utils.ts` | `lib/utils.ts` | ✅ Existe y completo (incluye cn, getInitials, handleError, toast helpers) |
| `client/*` (auto-generado) | `client/*` (auto-generado) | ✅ Estructura idéntica |

---

## 1.3 — Comparación de dependencias

| Dependencia React | Equivalente Svelte esperado | Estado en Svelte |
|-------------------|-----------------------------|------------------|
| `react`, `react-dom` | `svelte` | ✅ Instalada |
| `@tanstack/react-router` | `@sveltejs/kit` (file-based routing) | ✅ Instalada |
| `@tanstack/react-query` | `@tanstack/svelte-query` | ✅ Instalada |
| `@tanstack/react-table` | `@tanstack/svelte-table` | ✅ Instalada |
| `react-hook-form` + `@hookform/resolvers` | `sveltekit-superforms` | ✅ Instalada |
| `zod` | `zod` | ✅ Instalada |
| `next-themes` | `mode-watcher` | ✅ Instalada |
| `sonner` | `svelte-sonner` | ✅ Instalada |
| `lucide-react` | `@lucide/svelte` | ✅ Instalada |
| `react-icons` (solo para Footer) | SVG inline | 🔄 Usa alternativa (SVG directo — correcto) |
| `react-error-boundary` | SvelteKit `+error.svelte` nativo | 🔄 Usa alternativa nativa |
| `@radix-ui/*` (11 paquetes) | `bits-ui` | ✅ Instalada (bits-ui es la base de shadcn-svelte) |
| `class-variance-authority` | `class-variance-authority` | ✅ Instalada |
| `clsx` | `clsx` | ✅ Instalada |
| `tailwind-merge` | `tailwind-merge` | ✅ Instalada |
| `tailwindcss` + `@tailwindcss/vite` | `tailwindcss` + `@tailwindcss/vite` | ✅ Instalada |
| `tw-animate-css` | `tw-animate-css` | ✅ Instalada |
| `axios` | `axios` | ✅ Instalada |
| `form-data` | `form-data` | ✅ Instalada |
| N/A | `formsnap` | ➕ Instalada pero no usada |
| N/A | `tailwind-variants` | ➕ Extra en Svelte (puede ser usada internamente por shadcn-svelte) |

---

## 1.4 — Comparación de componentes shadcn

| Componente shadcn/ui (React) | shadcn-svelte equivalente | ¿Instalado? | ¿Customizado en React? | ¿Customización portada? |
|-------------------------------|---------------------------|-------------|------------------------|------------------------|
| Alert | alert | ✅ | No | N/A |
| Avatar | avatar | ✅ | No | N/A |
| Badge | badge | ✅ | No | N/A |
| Button | button | ✅ | No | N/A |
| Button Group | N/A | ❌ No instalado | Sí (custom) | No — pero no se usa en React |
| Card | card | ✅ | No | N/A |
| Checkbox | checkbox | ✅ | No | N/A |
| Dialog | dialog | ✅ | No | N/A |
| Dropdown Menu | dropdown-menu | ✅ | No | N/A |
| Form | N/A | 🔄 | Sí (react-hook-form wrapper) | Svelte usa superforms |
| Input | input | ✅ | No | N/A |
| Label | label | ✅ | No | N/A |
| Loading Button | loading-button.svelte | ✅ | Sí (custom) | ✅ Portado |
| Pagination | pagination | ✅ | No | N/A |
| Password Input | password-input.svelte | ✅ | Sí (custom) | ✅ Portado |
| Select | select | ✅ | No | N/A |
| Separator | separator | ✅ | No | N/A |
| Sheet | sheet | ✅ | No | N/A |
| Sidebar | sidebar | ✅ | No | N/A |
| Skeleton | skeleton | ✅ | No | N/A |
| Sonner | N/A | 🔄 | Sí (re-export) | Svelte importa svelte-sonner directamente |
| Table | table | ✅ | No | N/A |
| Tabs | tabs | ✅ | No | N/A |
| Tooltip | tooltip | ✅ | No | N/A |

---

## 1.5 — Divergencias de lógica

**No se encontraron divergencias funcionales significativas.**

Todas las diferencias detectadas son de enfoque (framework idioms), no de funcionalidad:

| Componente | Diferencia | Tipo |
|-----------|-----------|------|
| Footer | React usa `react-icons`, Svelte usa SVG inline | 🔄 Approach diferente, mismo resultado visual |
| Appearance | React tiene 2 componentes separados (sidebar + standalone), Svelte consolida con prop `variant` | 🔄 Mejor organización en Svelte |
| ErrorComponent + NotFound | React tiene 2 componentes, Svelte tiene 1 `+error.svelte` con lógica condicional | 🔄 Idiomático en SvelteKit |
| Admin/Items columns | React define renderizado en columns.tsx, Svelte en +page.svelte vía snippets | 🔄 Idiomático en Svelte (snippets) |
| Auth | React usa hook con mutations, Svelte usa store + funciones puras | 🔄 Idiomático en Svelte |
| Toast helpers | React en hook separado (useCustomToast), Svelte en lib/utils.ts | 🔄 Consolidado en utils |
| Settings tabs | React tiene `slice(0, 3)` para superuser que es un no-op (tabsConfig tiene exactamente 3 items), Svelte no tiene esa línea | Sin impacto funcional |

---

## 1.6 — Configuración y entorno

### Tailwind Config

Ambos proyectos usan **Tailwind CSS v4** con `@theme inline` y variables CSS oklch.

| Aspecto | React (`index.css`) | Svelte (`app.css`) | ¿Idénticos? |
|---------|--------------------|--------------------|-------------|
| Colores light mode | oklch values | oklch values (idénticos) | ✅ |
| Colores dark mode | oklch values | oklch values (idénticos) | ✅ |
| Radius | `--radius: 0.625rem` | `--radius: 0.625rem` | ✅ |
| Chart colors | 5 colores | 5 colores (idénticos) | ✅ |
| Sidebar colors | Completo | Completo (idéntico) | ✅ |
| Base styles | border-border, bg-background, cursor: pointer | Idénticos | ✅ |
| `@custom-variant dark` | Sí | Sí | ✅ |
| Import tw-animate-css | `@import "tw-animate-css"` | `@import "tw-animate-css"` | ✅ |

### Variables de entorno

| Variable | React | Svelte | ¿Idénticas? |
|----------|-------|--------|-------------|
| `VITE_API_URL` | `http://localhost:8000` | `http://localhost:8000` | ✅ |
| `MAILCATCHER_HOST` | `http://localhost:1080` | `http://localhost:1080` | ✅ |
| Root `.env` | Completo | Completo (solo difiere PROJECT_NAME/STACK_NAME) | ✅ |

### Aliases de importación

| Alias | React (tsconfig.json) | Svelte (tsconfig.json + svelte.config) |
|-------|-----------------------|-----------------------------------------|
| `@/*` | `./src/*` | `./src/*` | ✅ |
| `$lib` | N/A | `./src/lib` | ➕ Extra idiomático de SvelteKit |

---

## POST-CORRECCIÓN

### Estado final de paridad

| Categoría | React | Svelte | Paridad |
|-----------|-------|--------|---------|
| Páginas | 8 | 8 | ✅ 100% |
| Componentes de negocio | 21 | 21 | ✅ 100% |
| Stores/hooks | 4 | 3 (consolidados) | ✅ 100% funcional |
| API routes | 0 | 0 | ✅ 100% |
| Features (auth, CRUD items, CRUD users, settings, theme) | 5 | 5 | ✅ 100% |
| Shadcn components (usados) | 23 | 23 | ✅ 100% |
| Config (tailwind, env, aliases) | ✅ | ✅ | ✅ 100% |

### Acciones realizadas

| Acción | Archivo | Tipo | Detalle |
|--------|---------|------|---------|
| Ninguna necesaria | — | — | Los proyectos ya están en paridad funcional completa |

### TODOs pendientes

1. **Limpieza opcional — `src/utils.ts` muerto**: El archivo `frontend/src/utils.ts` en Svelte es una copia del de React con el patrón `this` binding para `handleError`. No se importa en ningún lado (Svelte usa `$lib/utils.ts`). Puede eliminarse sin impacto.

2. **Limpieza opcional — `formsnap` sin uso**: La dependencia `formsnap` está en `package.json` pero no se importa en ningún archivo `.svelte` o `.ts`. Puede eliminarse con `bun remove formsnap`.

3. **Testing manual recomendado**: Aunque la paridad de código es completa, se recomienda verificar manualmente:
   - Flujo completo de login/signup/recover/reset password
   - CRUD de items y usuarios
   - Cambio de tema dark/light
   - Responsividad y sidebar en móvil
   - Comportamiento de tabs en settings
   - Copy-to-clipboard en tabla de items
