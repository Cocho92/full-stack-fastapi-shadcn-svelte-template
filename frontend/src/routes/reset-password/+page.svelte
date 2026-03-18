<script lang="ts">
import { createMutation } from "@tanstack/svelte-query"
import { defaults, superForm } from "sveltekit-superforms"
import { zod4, zod4Client } from "sveltekit-superforms/adapters"
import { z } from "zod"
import { LoginService } from "@/client"
import { goto } from "$app/navigation"
import { page } from "$app/state"
import { isLoggedIn } from "$lib/auth"
import { showErrorToast, showSuccessToast } from "$lib/utils"
import AuthLayout from "$lib/components/common/AuthLayout.svelte"
import { Label } from "$lib/components/ui/label"
import PasswordInput from "$lib/components/ui/password-input.svelte"
import LoadingButton from "$lib/components/ui/loading-button.svelte"

if (isLoggedIn()) {
  goto("/")
}

const token = page.url.searchParams.get("token") || ""
if (!token) {
  goto("/login")
}

const schema = z
  .object({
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
  mutationFn: (data: { new_password: string; token: string }) =>
    LoginService.resetPassword({ requestBody: data }),
  onSuccess: () => {
    showSuccessToast("Password updated successfully")
    reset()
    goto("/login")
  },
  onError: (err: any) => {
    const detail = err?.body?.detail || err?.message || "Something went wrong."
    showErrorToast(
      typeof detail === "string" ? detail : "Something went wrong.",
    )
  },
})

type FormSchema = z.infer<typeof schema>

const { form, errors, enhance, submitting, reset } = superForm<FormSchema>(
  defaults(zod4(schema)),
  {
    SPA: true,
    validators: zod4Client(schema),
    onUpdate: async ({ form }) => {
      if (form.valid) {
        $mutation.mutate({ new_password: form.data.new_password, token })
      }
    },
  },
)
</script>

<svelte:head>
  <title>Reset Password - FastAPI Cloud</title>
</svelte:head>

<AuthLayout>
  <form method="POST" use:enhance class="flex flex-col gap-6">
    <div class="flex flex-col items-center gap-2 text-center">
      <h1 class="text-2xl font-bold">Reset Password</h1>
    </div>

    <div class="grid gap-4">
      <div class="grid gap-1.5">
        <Label for="new_password">New Password</Label>
        <PasswordInput
          id="new_password"
          name="new_password"
          data-testid="new-password-input"
          placeholder="New Password"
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
          name="confirm_password"
          data-testid="confirm-password-input"
          placeholder="Confirm Password"
          bind:value={$form.confirm_password}
          aria-invalid={!!$errors.confirm_password}
        />
        {#if $errors.confirm_password}
          <p class="text-xs text-destructive">{$errors.confirm_password.join(" ")}</p>
        {/if}
      </div>

      <LoadingButton type="submit" class="w-full" loading={$submitting || $mutation.isPending}>
        Reset Password
      </LoadingButton>
    </div>

    <div class="text-center text-sm">
      Remember your password?
      <a href="/login" class="underline underline-offset-4">Log in</a>
    </div>
  </form>
</AuthLayout>
