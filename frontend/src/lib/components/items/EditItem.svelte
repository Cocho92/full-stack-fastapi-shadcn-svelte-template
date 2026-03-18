<script lang="ts">
import { createMutation, useQueryClient } from "@tanstack/svelte-query"
import { defaults, superForm } from "sveltekit-superforms"
import { zod4, zod4Client } from "sveltekit-superforms/adapters"
import { z } from "zod"
import { type ItemPublic, ItemsService } from "@/client"
import { showErrorToast, showSuccessToast } from "$lib/utils"
import * as Dialog from "$lib/components/ui/dialog"
import * as DropdownMenu from "$lib/components/ui/dropdown-menu"
import { Button } from "$lib/components/ui/button"
import { Label } from "$lib/components/ui/label"
import { Input } from "$lib/components/ui/input"
import LoadingButton from "$lib/components/ui/loading-button.svelte"
import { Pencil } from "@lucide/svelte"

interface Props {
  item: ItemPublic
  onSuccess: () => void
}

const { item, onSuccess }: Props = $props()

let open = $state(false)
const queryClient = useQueryClient()

const schema = z.object({
  title: z.string().min(1, { message: "Title is required" }),
  description: z.string().optional(),
})

const mutation = createMutation({
  mutationFn: (data: { title: string; description?: string }) =>
    ItemsService.updateItem({ id: item.id, requestBody: data }),
  onSuccess: () => {
    showSuccessToast("Item updated successfully")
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
    queryClient.invalidateQueries({ queryKey: ["items"] })
  },
})

const { form, errors, enhance, submitting } = superForm(
  defaults(
    { title: item.title, description: item.description ?? "" },
    zod4(schema),
  ),
  {
    SPA: true,
    validators: zod4Client(schema),
    onUpdate: async ({ form }) => {
      if (form.valid) {
        $mutation.mutate({
          title: form.data.title,
          description: form.data.description || undefined,
        })
      }
    },
  },
)
</script>

<DropdownMenu.Item onSelect={(e) => { e.preventDefault(); open = true }}>
  <Pencil class="mr-2 size-4" />
  Edit Item
</DropdownMenu.Item>

<Dialog.Root bind:open>
  <Dialog.Content class="sm:max-w-md">
    <form method="POST" use:enhance>
      <Dialog.Header>
        <Dialog.Title>Edit Item</Dialog.Title>
        <Dialog.Description>Update the item details below.</Dialog.Description>
      </Dialog.Header>
      <div class="grid gap-4 py-4">
        <div class="grid gap-1.5">
          <Label for="title">Title <span class="text-destructive">*</span></Label>
          <Input id="title" placeholder="Title" type="text" bind:value={$form.title} aria-invalid={!!$errors.title} />
          {#if $errors.title}
            <p class="text-xs text-destructive">{$errors.title}</p>
          {/if}
        </div>
        <div class="grid gap-1.5">
          <Label for="description">Description</Label>
          <Input id="description" placeholder="Description" type="text" bind:value={$form.description} />
        </div>
      </div>
      <Dialog.Footer>
        <Dialog.Close>
          {#snippet child({ props })}
            <Button {...props} variant="outline" disabled={$mutation.isPending}>Cancel</Button>
          {/snippet}
        </Dialog.Close>
        <LoadingButton type="submit" loading={$submitting || $mutation.isPending}>Save</LoadingButton>
      </Dialog.Footer>
    </form>
  </Dialog.Content>
</Dialog.Root>
