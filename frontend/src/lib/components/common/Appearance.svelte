<script lang="ts">
import * as DropdownMenu from "$lib/components/ui/dropdown-menu"
import { Button } from "$lib/components/ui/button"
import { Sun, Moon, Monitor } from "@lucide/svelte"
import { mode, setMode } from "mode-watcher"

interface Props {
  variant?: "button" | "sidebar"
}

const { variant = "button" }: Props = $props()
</script>

<DropdownMenu.Root>
  <DropdownMenu.Trigger>
    {#snippet child({ props })}
      {#if variant === "button"}
        <Button {...props} data-testid="theme-button" variant="outline" size="icon">
          <Sun class="h-[1.2rem] w-[1.2rem] rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
          <Moon class="absolute h-[1.2rem] w-[1.2rem] rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
          <span class="sr-only">Toggle theme</span>
        </Button>
      {:else}
        <button {...props} data-testid="theme-button" class="flex items-center gap-2 w-full px-2 py-1.5 text-sm rounded-sm hover:bg-accent">
          {#if $mode === "dark"}
            <Moon class="size-4 text-muted-foreground" />
          {:else if $mode === "light"}
            <Sun class="size-4 text-muted-foreground" />
          {:else}
            <Monitor class="size-4 text-muted-foreground" />
          {/if}
          <span>Appearance</span>
        </button>
      {/if}
    {/snippet}
  </DropdownMenu.Trigger>
  <DropdownMenu.Content align="end">
    <DropdownMenu.Item data-testid="light-mode" onclick={() => setMode("light")}>
      <Sun class="mr-2 h-4 w-4" />
      Light
    </DropdownMenu.Item>
    <DropdownMenu.Item data-testid="dark-mode" onclick={() => setMode("dark")}>
      <Moon class="mr-2 h-4 w-4" />
      Dark
    </DropdownMenu.Item>
    <DropdownMenu.Item onclick={() => setMode("system")}>
      <Monitor class="mr-2 h-4 w-4" />
      System
    </DropdownMenu.Item>
  </DropdownMenu.Content>
</DropdownMenu.Root>
