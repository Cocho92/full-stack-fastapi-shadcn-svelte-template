<script lang="ts">
import { createMutation, useQueryClient } from "@tanstack/svelte-query"
import { UsersService } from "@/client"
import { logout } from "$lib/auth"
import { showErrorToast, showSuccessToast } from "$lib/utils"
import * as Dialog from "$lib/components/ui/dialog"
import { Button } from "$lib/components/ui/button"
import LoadingButton from "$lib/components/ui/loading-button.svelte"

const queryClient = useQueryClient()

const mutation = createMutation({
  mutationFn: () => UsersService.deleteUserMe(),
  onSuccess: () => {
    showSuccessToast("Your account has been successfully deleted")
    logout(queryClient)
  },
  onError: (err: any) => {
    const detail = err?.body?.detail || err?.message || "Something went wrong."
    showErrorToast(
      typeof detail === "string" ? detail : "Something went wrong.",
    )
  },
  onSettled: () => {
    queryClient.invalidateQueries({ queryKey: ["currentUser"] })
  },
})
</script>

<Dialog.Root>
  <Dialog.Trigger>
    {#snippet child({ props })}
      <Button {...props} variant="destructive" class="mt-3">Delete Account</Button>
    {/snippet}
  </Dialog.Trigger>
  <Dialog.Content>
    <form onsubmit={(e) => { e.preventDefault(); $mutation.mutate() }}>
      <Dialog.Header>
        <Dialog.Title>Confirmation Required</Dialog.Title>
        <Dialog.Description>
          All your account data will be <strong>permanently deleted.</strong> If you are sure,
          please click <strong>"Confirm"</strong> to proceed. This action cannot be undone.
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
