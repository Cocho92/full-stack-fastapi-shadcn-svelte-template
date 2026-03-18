<script lang="ts">
import { createQuery } from "@tanstack/svelte-query"
import { UsersService } from "@/client"
import * as Tabs from "$lib/components/ui/tabs"
import UserInformation from "$lib/components/user-settings/UserInformation.svelte"
import ChangePassword from "$lib/components/user-settings/ChangePassword.svelte"
import DeleteAccount from "$lib/components/user-settings/DeleteAccount.svelte"

const currentUserQuery = createQuery({
  queryKey: ["currentUser"],
  queryFn: UsersService.readUserMe,
})

const baseTabs = [
  { value: "my-profile", title: "My profile" },
  { value: "password", title: "Password" },
  { value: "danger-zone", title: "Danger zone" },
]
</script>

<svelte:head>
  <title>Settings - FastAPI Cloud</title>
</svelte:head>

{#if $currentUserQuery.data}
  <div class="flex flex-col gap-6">
    <div>
      <h1 class="text-2xl font-bold tracking-tight">User Settings</h1>
      <p class="text-muted-foreground">Manage your account settings and preferences</p>
    </div>

    <Tabs.Root value="my-profile">
      <Tabs.List>
        {#each baseTabs as tab}
          <Tabs.Trigger value={tab.value}>{tab.title}</Tabs.Trigger>
        {/each}
      </Tabs.List>
      <Tabs.Content value="my-profile">
        <UserInformation />
      </Tabs.Content>
      <Tabs.Content value="password">
        <ChangePassword />
      </Tabs.Content>
      <Tabs.Content value="danger-zone">
        <DeleteAccount />
      </Tabs.Content>
    </Tabs.Root>
  </div>
{/if}
