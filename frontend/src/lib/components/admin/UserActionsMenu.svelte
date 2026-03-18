<script lang="ts">
import { createQuery } from "@tanstack/svelte-query"
import { type UserPublic, UsersService } from "@/client"
import * as DropdownMenu from "$lib/components/ui/dropdown-menu"
import { Button } from "$lib/components/ui/button"
import { EllipsisVertical } from "@lucide/svelte"
import EditUser from "$lib/components/admin/EditUser.svelte"
import DeleteUser from "$lib/components/admin/DeleteUser.svelte"

interface Props {
  user: UserPublic
}

const { user }: Props = $props()

let open = $state(false)

const currentUserQuery = createQuery({
  queryKey: ["currentUser"],
  queryFn: UsersService.readUserMe,
})

const isCurrentUser = $derived($currentUserQuery.data?.id === user.id)
</script>

{#if !isCurrentUser}
  <DropdownMenu.Root bind:open>
    <DropdownMenu.Trigger>
      {#snippet child({ props })}
        <Button {...props} variant="ghost" size="icon">
          <EllipsisVertical />
        </Button>
      {/snippet}
    </DropdownMenu.Trigger>
    <DropdownMenu.Content align="end">
      <EditUser {user} onSuccess={() => (open = false)} />
      <DeleteUser id={user.id} onSuccess={() => (open = false)} />
    </DropdownMenu.Content>
  </DropdownMenu.Root>
{/if}
