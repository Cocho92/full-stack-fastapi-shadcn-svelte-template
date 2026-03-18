<script lang="ts">
import { MutationCache, QueryCache, QueryClient, QueryClientProvider } from "@tanstack/svelte-query"
import { SvelteQueryDevtools } from "@tanstack/svelte-query-devtools"
import { get } from "svelte/store"
import { ApiError, OpenAPI } from "@/client"
import { browser } from "$app/environment"
import { goto } from "$app/navigation"
import { accessToken } from "$lib/auth"
import { ModeWatcher } from "mode-watcher"
import { Toaster } from "svelte-sonner"
import type { Snippet } from "svelte"
import "../app.css"

let { children }: { children: Snippet } = $props()

if (browser) {
  OpenAPI.BASE = import.meta.env.VITE_API_URL || "http://localhost:8000"
  OpenAPI.TOKEN = async () => get(accessToken) || ""
}

const handleApiError = (error: Error) => {
  if (error instanceof ApiError && [401, 403].includes(error.status)) {
    accessToken.set(null)
    goto("/login")
  }
}

const queryClient = new QueryClient({
  queryCache: new QueryCache({ onError: handleApiError }),
  mutationCache: new MutationCache({ onError: handleApiError }),
})
</script>

<ModeWatcher defaultMode="dark" />
<QueryClientProvider client={queryClient}>
  {@render children()}
  <Toaster richColors closeButton />
  <SvelteQueryDevtools initialIsOpen={false} />
</QueryClientProvider>
