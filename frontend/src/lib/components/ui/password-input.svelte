<script lang="ts">
  import { Eye, EyeOff } from "@lucide/svelte"
  import { cn } from "$lib/utils"

  interface Props {
    value?: string
    class?: string
    placeholder?: string
    "data-testid"?: string
    "aria-invalid"?: boolean
    id?: string
    name?: string
    required?: boolean
    disabled?: boolean
    onchange?: (e: Event) => void
    oninput?: (e: Event) => void
    onblur?: (e: Event) => void
  }

  let {
    value = $bindable(""),
    class: className = "",
    ...restProps
  }: Props = $props()

  let showPassword = $state(false)
</script>

<div class="relative">
  <input
    type={showPassword ? "text" : "password"}
    bind:value
    class={cn(
      "flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive pr-10",
      className
    )}
    {...restProps}
  />
  <button
    type="button"
    class="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
    onclick={() => (showPassword = !showPassword)}
    tabindex="-1"
  >
    {#if showPassword}
      <EyeOff class="h-4 w-4" />
    {:else}
      <Eye class="h-4 w-4" />
    {/if}
    <span class="sr-only">{showPassword ? "Hide password" : "Show password"}</span>
  </button>
</div>
