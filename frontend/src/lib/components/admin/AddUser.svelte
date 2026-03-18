<script lang="ts">
import { createMutation, useQueryClient } from "@tanstack/svelte-query"
import { defaults, superForm } from "sveltekit-superforms"
import { zod4, zod4Client } from "sveltekit-superforms/adapters"
import { z } from "zod"
import { UsersService } from "@/client"
import { showErrorToast, showSuccessToast } from "$lib/utils"
import * as Dialog from "$lib/components/ui/dialog"
import { Button } from "$lib/components/ui/button"
import { Label } from "$lib/components/ui/label"
import { Input } from "$lib/components/ui/input"
import { Checkbox } from "$lib/components/ui/checkbox"
import LoadingButton from "$lib/components/ui/loading-button.svelte"
import { Plus } from "@lucide/svelte"

let open = $state(false)
const queryClient = useQueryClient()

const schema = z
  .object({
    email: z.string().email({ message: "Invalid email address" }),
    full_name: z.string().optional(),
    password: z
      .string()
      .min(1, { message: "Password is required" })
      .min(8, { message: "Password must be at least 8 characters" }),
    confirm_password: z
      .string()
      .min(1, { message: "Please confirm your password" }),
    is_superuser: z.boolean(),
    is_active: z.boolean(),
  })
  .refine((data) => data.password === data.confirm_password, {
    message: "The passwords don't match",
    path: ["confirm_password"],
  })

const mutation = createMutation({
  mutationFn: (data: any) => UsersService.createUser({ requestBody: data }),
  onSuccess: () => {
    showSuccessToast("User created successfully")
    reset()
    open = false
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

const { form, errors, enhance, submitting, reset } = superForm(
  defaults(
    {
      email: "",
      full_name: "",
      password: "",
      confirm_password: "",
      is_superuser: false,
      is_active: false,
    },
    zod4(schema),
  ),
  {
    SPA: true,
    validators: zod4Client(schema),
    onUpdate: async ({ form }) => {
      if (form.valid) {
        const { confirm_password: _, ...submitData } = form.data
        $mutation.mutate(submitData)
      }
    },
  },
)
</script>

<Dialog.Root bind:open>
  <Dialog.Trigger>
    {#snippet child({ props })}
      <Button {...props} class="my-4">
        <Plus class="mr-2" />
        Add User
      </Button>
    {/snippet}
  </Dialog.Trigger>
  <Dialog.Content class="sm:max-w-md">
    <Dialog.Header>
      <Dialog.Title>Add User</Dialog.Title>
      <Dialog.Description>Fill in the form below to add a new user to the system.</Dialog.Description>
    </Dialog.Header>
    <form method="POST" use:enhance>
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
          <Label for="password">Set Password <span class="text-destructive">*</span></Label>
          <Input id="password" placeholder="Password" type="password" bind:value={$form.password} required aria-invalid={!!$errors.password} />
          {#if $errors.password}<p class="text-xs text-destructive">{$errors.password[0]}</p>{/if}
        </div>
        <div class="grid gap-1.5">
          <Label for="confirm_password">Confirm Password <span class="text-destructive">*</span></Label>
          <Input id="confirm_password" placeholder="Password" type="password" bind:value={$form.confirm_password} required aria-invalid={!!$errors.confirm_password} />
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
