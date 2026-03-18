<script lang="ts">
import { createMutation, useQueryClient } from "@tanstack/svelte-query"
import { UsersService } from "@/client"
import { showErrorToast, showSuccessToast } from "$lib/utils"
import * as Dialog from "$lib/components/ui/dialog"
import * as DropdownMenu from "$lib/components/ui/dropdown-menu"
import { Button } from "$lib/components/ui/button"
import LoadingButton from "$lib/components/ui/loading-button.svelte"
import { Trash2 } from "@lucide/svelte"

interface Props {
  id: string
  onSuccess: () => void
}

const { id, onSuccess }: Props = $props()

let open = $state(false)
const queryClient = useQueryClient()

const mutation = createMutation({
  mutationFn: () => UsersService.deleteUser({ userId: id }),
  onSuccess: () => {
    showSuccessToast("The user was deleted successfully")
    open = false
    onSuccess()
  },
  onError: (err: any) => {
    const detail = err?.body?.detail || err?.message || "Something went wrong."
    showErrorToast(
      typeof detail === "string" ? detail : "Something went wrong.",
    )
  },
  onSettled: () => {
    queryClient.invalidateQueries()
  },
})
</script>

<DropdownMenu.Item variant="destructive" onSelect={(e) => { e.preventDefault(); open = true }}>
  <Trash2 class="mr-2 size-4" />
  Delete User
</DropdownMenu.Item>

<Dialog.Root bind:open>
  <Dialog.Content class="sm:max-w-md">
    <form onsubmit={(e) => { e.preventDefault(); $mutation.mutate() }}>
      <Dialog.Header>
        <Dialog.Title>Delete User</Dialog.Title>
        <Dialog.Description>
          All items associated with this user will also be <strong>permanently deleted.</strong>
          Are you sure? You will not be able to undo this action.
        </Dialog.Description>
      </Dialog.Header>
      <Dialog.Footer class="mt-4">
        <Dialog.Close>
          {#snippet child({ props })}
            <Button {...props} variant="outline" disabled={$mutation.isPending}>Cancel</Button>
          {/snippet}
        </Dialog.Close>
        <LoadingButton variant="destructive" type="submit" loading={$mutation.isPending}>
          Delete
        </LoadingButton>
      </Dialog.Footer>
    </form>
  </Dialog.Content>
</Dialog.Root>
