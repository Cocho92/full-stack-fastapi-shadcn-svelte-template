<script lang="ts">
import {
  createMutation,
  createQuery,
  useQueryClient,
} from "@tanstack/svelte-query"
import { defaults, superForm } from "sveltekit-superforms"
import { zod4, zod4Client } from "sveltekit-superforms/adapters"
import { z } from "zod"
import { UsersService } from "@/client"
import { cn, showErrorToast, showSuccessToast } from "$lib/utils"
import { Label } from "$lib/components/ui/label"
import { Input } from "$lib/components/ui/input"
import { Button } from "$lib/components/ui/button"
import LoadingButton from "$lib/components/ui/loading-button.svelte"

const queryClient = useQueryClient()
let editMode = $state(false)

const currentUserQuery = createQuery({
  queryKey: ["currentUser"],
  queryFn: UsersService.readUserMe,
})

const schema = z.object({
  full_name: z.string().max(30).optional(),
  email: z.string().email({ message: "Invalid email address" }),
})

const mutation = createMutation({
  mutationFn: (data: any) => UsersService.updateUserMe({ requestBody: data }),
  onSuccess: () => {
    showSuccessToast("User updated successfully")
    editMode = false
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

const { form, errors, enhance, submitting, isTainted, reset } = superForm(
  defaults(
    {
      full_name: $currentUserQuery.data?.full_name ?? "",
      email: $currentUserQuery.data?.email ?? "",
    },
    zod4(schema),
  ),
  {
    SPA: true,
    validators: zod4Client(schema),
    onUpdate: async ({ form }) => {
      if (form.valid) {
        const updateData: any = {}
        if (form.data.full_name !== $currentUserQuery.data?.full_name) {
          updateData.full_name = form.data.full_name
        }
        if (form.data.email !== $currentUserQuery.data?.email) {
          updateData.email = form.data.email
        }
        $mutation.mutate(updateData)
      }
    },
  },
)

function onCancel() {
  reset()
  editMode = false
}

$effect(() => {
  if ($currentUserQuery.data && !editMode) {
    $form.full_name = $currentUserQuery.data.full_name ?? ""
    $form.email = $currentUserQuery.data.email ?? ""
  }
})
</script>

<div class="max-w-md">
  <h3 class="text-lg font-semibold py-4">User Information</h3>
  <form method="POST" use:enhance class="flex flex-col gap-4">
    <div class="grid gap-1.5">
      <Label for="full_name">Full name</Label>
      {#if editMode}
        <Input id="full_name" type="text" bind:value={$form.full_name} aria-invalid={!!$errors.full_name} />
        {#if $errors.full_name}<p class="text-xs text-destructive">{$errors.full_name.join(" ")}</p>{/if}
      {:else}
        <p class={cn("py-2 truncate max-w-sm", !$form.full_name && "text-muted-foreground")}>
          {$form.full_name || "N/A"}
        </p>
      {/if}
    </div>

    <div class="grid gap-1.5">
      <Label for="email">Email</Label>
      {#if editMode}
        <Input id="email" type="email" bind:value={$form.email} aria-invalid={!!$errors.email} />
        {#if $errors.email}<p class="text-xs text-destructive">{$errors.email.join(" ")}</p>{/if}
      {:else}
        <p class="py-2 truncate max-w-sm">{$form.email}</p>
      {/if}
    </div>

    <div class="flex gap-3">
      {#if editMode}
        <LoadingButton type="submit" loading={$submitting || $mutation.isPending} disabled={!isTainted()}>
          Save
        </LoadingButton>
        <Button type="button" variant="outline" onclick={onCancel} disabled={$mutation.isPending}>
          Cancel
        </Button>
      {:else}
        <Button type="button" onclick={() => (editMode = true)}>Edit</Button>
      {/if}
    </div>
  </form>
</div>
