<script lang="ts">
import { createQuery } from "@tanstack/svelte-query"
import { Briefcase, Home, Users } from "@lucide/svelte"
import { UsersService } from "@/client"
import * as Sidebar from "$lib/components/ui/sidebar"
import Logo from "$lib/components/common/Logo.svelte"
import Main from "$lib/components/sidebar/Main.svelte"
import Appearance from "$lib/components/common/Appearance.svelte"
import User from "$lib/components/sidebar/User.svelte"

const currentUserQuery = createQuery({
  queryKey: ["currentUser"],
  queryFn: UsersService.readUserMe,
})

const baseItems = [
  { icon: Home, title: "Dashboard", path: "/" },
  { icon: Briefcase, title: "Items", path: "/items" },
]

const items = $derived(
  $currentUserQuery.data?.is_superuser
    ? [...baseItems, { icon: Users, title: "Admin", path: "/admin" }]
    : baseItems,
)
</script>

<Sidebar.Root collapsible="icon">
  <Sidebar.Header class="px-4 py-6 group-data-[collapsible=icon]:px-0 group-data-[collapsible=icon]:items-center">
    <Logo variant="responsive" />
  </Sidebar.Header>
  <Sidebar.Content>
    <Main {items} />
  </Sidebar.Content>
  <Sidebar.Footer>
    <Sidebar.Menu>
      <Sidebar.MenuItem>
        <Appearance variant="sidebar" />
      </Sidebar.MenuItem>
    </Sidebar.Menu>
    <User user={$currentUserQuery.data} />
  </Sidebar.Footer>
</Sidebar.Root>
