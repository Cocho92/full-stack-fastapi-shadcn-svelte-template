<script lang="ts">
import { createMutation, useQueryClient } from "@tanstack/svelte-query"
import { defaults, superForm } from "sveltekit-superforms"
import { zod4, zod4Client } from "sveltekit-superforms/adapters"
import { z } from "zod"
import { type UserPublic, UsersService } from "@/client"
import { showErrorToast, showSuccessToast } from "$lib/utils"
import * as Dialog from "$lib/components/ui/dialog"
import * as DropdownMenu from "$lib/components/ui/dropdown-menu"
import { Button } from "$lib/components/ui/button"
import { Label } from "$lib/components/ui/label"
import { Input } from "$lib/components/ui/input"
import { Checkbox } from "$lib/components/ui/checkbox"
import LoadingButton from "$lib/components/ui/loading-button.svelte"
import { Pencil } from "@lucide/svelte"

interface Props {
  user: UserPublic
  onSuccess: () => void
}

const { user, onSuccess }: Props = $props()

let open = $state(false)
const queryClient = useQueryClient()

const schema = z
  .object({
    email: z.string().email({ message: "Invalid email address" }),
    full_name: z.string().optional(),
    password: z
      .string()
      .min(8, { message: "Password must be at least 8 characters" })
      .optional()
      .or(z.literal("")),
    confirm_password: z.string().optional(),
    is_superuser: z.boolean().optional(),
    is_active: z.boolean().optional(),
  })
  .refine((data) => !data.password || data.password === data.confirm_password, {
    message: "The passwords don't match",
    path: ["confirm_password"],
  })

const mutation = createMutation({
  mutationFn: (data: any) =>
    UsersService.updateUser({ userId: user.id, requestBody: data }),
  onSuccess: () => {
    showSuccessToast("User updated successfully")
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
    queryClient.invalidateQueries({ queryKey: ["users"] })
  },
})

const { form, errors, enhance, submitting } = superForm(
  defaults(
    {
      email: user.email,
      full_name: user.full_name ?? "",
      password: "",
      confirm_password: "",
      is_superuser: user.is_superuser,
      is_active: user.is_active,
    },
    zod4(schema),
  ),
  {
    SPA: true,
    validators: zod4Client(schema),
    onUpdate: async ({ form }) => {
      if (form.valid) {
        const { confirm_password: _, ...submitData } = form.data
        if (!submitData.password) delete submitData.password
        $mutation.mutate(submitData)
      }
    },
  },
)
</script>

<DropdownMenu.Item onSelect={(e) => { e.preventDefault(); open = true }}>
  <Pencil class="mr-2 size-4" />
  Edit User
</DropdownMenu.Item>

<Dialog.Root bind:open>
  <Dialog.Content class="sm:max-w-md">
    <form method="POST" use:enhance>
      <Dialog.Header>
        <Dialog.Title>Edit User</Dialog.Title>
        <Dialog.Description>Update the user details below.</Dialog.Description>
      </Dialog.Header>
      <div class="grid gap-4 py-4">
        <div class="grid gap-1.5">
          <Label for="email">Email <span class="text-destructive">*</span></Label>
          <Input id="email" placeholder="Email" type="email" bind:value={$form.email} required aria-invalid={!!$errors.email} />
          {#if $errors.email}<p class="text-xs text-destructive">{$errors.email}</p>{/if}
        </div>
        <div class="grid gap-1.5">
          <Label for="full_name">Full Name</Label>
          <Input id="full_name" placeholder="Full name" type="text" bind:value={$form.full_name} />
        </div>
        <div class="grid gap-1.5">
          <Label for="password">Set Password</Label>
          <Input id="password" placeholder="Password" type="password" bind:value={$form.password} aria-invalid={!!$errors.password} />
          {#if $errors.password}<p class="text-xs text-destructive">{$errors.password[0]}</p>{/if}
        </div>
        <div class="grid gap-1.5">
          <Label for="confirm_password">Confirm Password</Label>
          <Input id="confirm_password" placeholder="Password" type="password" bind:value={$form.confirm_password} aria-invalid={!!$errors.confirm_password} />
          {#if $errors.confirm_password}<p class="text-xs text-destructive">{$errors.confirm_password}</p>{/if}
        </div>
        <div class="flex items-center gap-3">
          <Checkbox id="is_superuser" bind:checked={$form.is_superuser} />
          <Label for="is_superuser" class="font-normal">Is superuser?</Label>
        </div>
        <div class="flex items-center gap-3">
          <Checkbox id="is_active" bind:checked={$form.is_active} />
          <Label for="is_active" class="font-normal">Is active?</Label>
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
