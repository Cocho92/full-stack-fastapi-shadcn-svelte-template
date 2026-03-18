<script lang="ts">
import { useQueryClient } from "@tanstack/svelte-query"
import type { UserPublic } from "@/client"
import { logout } from "$lib/auth"
import * as Sidebar from "$lib/components/ui/sidebar"
import * as DropdownMenu from "$lib/components/ui/dropdown-menu"
import * as Avatar from "$lib/components/ui/avatar"
import { ChevronsUpDown, Settings, LogOut } from "@lucide/svelte"

interface Props {
  user: UserPublic | null | undefined
}

const { user }: Props = $props()

const queryClient = useQueryClient()

function handleLogout() {
  logout(queryClient)
}

function getInitials(name: string): string {
  return name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2)
}
</script>

{#if user}
  <Sidebar.Menu>
    <Sidebar.MenuItem>
      <DropdownMenu.Root>
        <DropdownMenu.Trigger>
          {#snippet child({ props })}
            <Sidebar.MenuButton
              {...props}
              size="lg"
              class="data-[state=open]:bg-sidebar-accent data-[state=open]:text-sidebar-accent-foreground"
              data-testid="user-menu"
            >
              <div class="flex items-center gap-2.5 w-full min-w-0">
                <Avatar.Root class="size-8">
                  <Avatar.Fallback class="bg-zinc-600 text-white">
                    {getInitials(user?.full_name || "User")}
                  </Avatar.Fallback>
                </Avatar.Root>
                <div class="flex flex-col items-start min-w-0">
                  <p class="text-sm font-medium truncate w-full">{user?.full_name}</p>
                  <p class="text-xs text-muted-foreground truncate w-full">{user?.email}</p>
                </div>
              </div>
              <ChevronsUpDown class="ml-auto size-4 text-muted-foreground" />
            </Sidebar.MenuButton>
          {/snippet}
        </DropdownMenu.Trigger>
        <DropdownMenu.Content
          class="w-(--radix-dropdown-menu-trigger-width) min-w-56 rounded-lg"
          side="right"
          align="end"
          sideOffset={4}
        >
          <DropdownMenu.Label class="p-0 font-normal">
            <div class="flex items-center gap-2.5 px-1 py-1.5">
              <Avatar.Root class="size-8">
                <Avatar.Fallback class="bg-zinc-600 text-white">
                  {getInitials(user?.full_name || "User")}
                </Avatar.Fallback>
              </Avatar.Root>
              <div class="flex flex-col items-start min-w-0">
                <p class="text-sm font-medium truncate">{user?.full_name}</p>
                <p class="text-xs text-muted-foreground truncate">{user?.email}</p>
              </div>
            </div>
          </DropdownMenu.Label>
          <DropdownMenu.Separator />
          <DropdownMenu.Item>
            {#snippet child({ props })}
              <a href="/settings" {...props}>
                <Settings class="mr-2 size-4" />
                User Settings
              </a>
            {/snippet}
          </DropdownMenu.Item>
          <DropdownMenu.Item onclick={handleLogout}>
            <LogOut class="mr-2 size-4" />
            Log Out
          </DropdownMenu.Item>
        </DropdownMenu.Content>
      </DropdownMenu.Root>
    </Sidebar.MenuItem>
  </Sidebar.Menu>
{/if}
