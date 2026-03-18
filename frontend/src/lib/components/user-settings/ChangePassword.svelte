<script lang="ts">
import { createMutation } from "@tanstack/svelte-query"
import { defaults, superForm } from "sveltekit-superforms"
import { zod4, zod4Client } from "sveltekit-superforms/adapters"
import { z } from "zod"
import { UsersService } from "@/client"
import { showErrorToast, showSuccessToast } from "$lib/utils"
import { Label } from "$lib/components/ui/label"
import PasswordInput from "$lib/components/ui/password-input.svelte"
import LoadingButton from "$lib/components/ui/loading-button.svelte"

const schema = z
  .object({
    current_password: z
      .string()
      .min(1, { message: "Password is required" })
      .min(8, { message: "Password must be at least 8 characters" }),
    new_password: z
      .string()
      .min(1, { message: "Password is required" })
      .min(8, { message: "Password must be at least 8 characters" }),
    confirm_password: z
      .string()
      .min(1, { message: "Password confirmation is required" }),
  })
  .refine((data) => data.new_password === data.confirm_password, {
    message: "The passwords don't match",
    path: ["confirm_password"],
  })

const mutation = createMutation({
  mutationFn: (data: { current_password: string; new_password: string }) =>
    UsersService.updatePasswordMe({ requestBody: data }),
  onSuccess: () => {
    showSuccessToast("Password updated successfully")
    reset()
  },
  onError: (err: any) => {
    const detail = err?.body?.detail || err?.message || "Something went wrong."
    showErrorToast(
      typeof detail === "string" ? detail : "Something went wrong.",
    )
  },
})

const { form, errors, enhance, submitting, reset } = superForm(
  defaults(
    { current_password: "", new_password: "", confirm_password: "" },
    zod4(schema),
  ),
  {
    SPA: true,
    validators: zod4Client(schema),
    onUpdate: async ({ form }) => {
      if (form.valid) {
        $mutation.mutate({
          current_password: form.data.current_password,
          new_password: form.data.new_password,
        })
      }
    },
  },
)
</script>

<div class="max-w-md">
  <h3 class="text-lg font-semibold py-4">Change Password</h3>
  <form method="POST" use:enhance class="flex flex-col gap-4">
    <div class="grid gap-1.5">
      <Label for="current_password">Current Password</Label>
      <PasswordInput
        id="current_password"
        data-testid="current-password-input"
        placeholder="••••••••"
        bind:value={$form.current_password}
        aria-invalid={!!$errors.current_password}
      />
      {#if $errors.current_password}
        <p class="text-xs text-destructive">{$errors.current_password.join(" ")}</p>
      {/if}
    </div>

    <div class="grid gap-1.5">
      <Label for="new_password">New Password</Label>
      <PasswordInput
        id="new_password"
        data-testid="new-password-input"
        placeholder="••••••••"
        bind:value={$form.new_password}
        aria-invalid={!!$errors.new_password}
      />
      {#if $errors.new_password}
        <p class="text-xs text-destructive">{$errors.new_password.join(" ")}</p>
      {/if}
    </div>

    <div class="grid gap-1.5">
      <Label for="confirm_password">Confirm Password</Label>
      <PasswordInput
        id="confirm_password"
        data-testid="confirm-password-input"
        placeholder="••••••••"
        bind:value={$form.confirm_password}
        aria-invalid={!!$errors.confirm_password}
      />
      {#if $errors.confirm_password}
        <p class="text-xs text-destructive">{$errors.confirm_password.join(" ")}</p>
      {/if}
    </div>

    <LoadingButton type="submit" loading={$submitting || $mutation.isPending} class="self-start">
      Update Password
    </LoadingButton>
  </form>
</div>
