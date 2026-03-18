<script lang="ts">
import { createMutation } from "@tanstack/svelte-query"
import { defaults, superForm } from "sveltekit-superforms"
import { zod4, zod4Client } from "sveltekit-superforms/adapters"
import { z } from "zod"
import { goto } from "$app/navigation"
import { isLoggedIn, registerUser } from "$lib/auth"
import { showErrorToast } from "$lib/utils"
import AuthLayout from "$lib/components/common/AuthLayout.svelte"
import { Label } from "$lib/components/ui/label"
import { Input } from "$lib/components/ui/input"
import PasswordInput from "$lib/components/ui/password-input.svelte"
import LoadingButton from "$lib/components/ui/loading-button.svelte"

if (isLoggedIn()) {
  goto("/")
}

const schema = z
  .object({
    email: z.string().email({ message: "Invalid email address" }),
    full_name: z.string().min(1, { message: "Full Name is required" }),
    password: z
      .string()
      .min(1, { message: "Password is required" })
      .min(8, { message: "Password must be at least 8 characters" }),
    confirm_password: z
      .string()
      .min(1, { message: "Password confirmation is required" }),
  })
  .refine((data) => data.password === data.confirm_password, {
    message: "The passwords don't match",
    path: ["confirm_password"],
  })

const signUpMutation = createMutation({
  mutationFn: registerUser,
  onSuccess: () => goto("/login"),
  onError: (err: any) => {
    const detail = err?.body?.detail || err?.message || "Registration failed"
    showErrorToast(typeof detail === "string" ? detail : "Registration failed")
  },
})

type FormSchema = z.infer<typeof schema>

const { form, errors, enhance, submitting } = superForm<FormSchema>(
  defaults(zod4(schema)),
  {
    SPA: true,
    validators: zod4Client(schema),
    onUpdate: async ({ form }) => {
      if (form.valid) {
        $signUpMutation.mutate({
          email: form.data.email,
          full_name: form.data.full_name,
          password: form.data.password,
        })
      }
    },
  },
)
</script>

<svelte:head>
  <title>Sign Up - FastAPI Cloud</title>
</svelte:head>

<AuthLayout>
  <form method="POST" use:enhance class="flex flex-col gap-6">
    <div class="flex flex-col items-center gap-2 text-center">
      <h1 class="text-2xl font-bold">Create an account</h1>
    </div>

    <div class="grid gap-4">
      <div class="grid gap-1.5">
        <Label for="full_name">Full Name</Label>
        <Input
          id="full_name"
          name="full_name"
          data-testid="full-name-input"
          placeholder="User"
          type="text"
          bind:value={$form.full_name}
          aria-invalid={!!$errors.full_name}
        />
        {#if $errors.full_name}
          <p class="text-xs text-destructive">{$errors.full_name.join(" ")}</p>
        {/if}
      </div>

      <div class="grid gap-1.5">
        <Label for="email">Email</Label>
        <Input
          id="email"
          name="email"
          data-testid="email-input"
          placeholder="user@example.com"
          type="email"
          bind:value={$form.email}
          aria-invalid={!!$errors.email}
        />
        {#if $errors.email}
          <p class="text-xs text-destructive">{$errors.email.join(" ")}</p>
        {/if}
      </div>

      <div class="grid gap-1.5">
        <Label for="password">Password</Label>
        <PasswordInput
          id="password"
          name="password"
          data-testid="password-input"
          placeholder="Password"
          bind:value={$form.password}
          aria-invalid={!!$errors.password}
        />
        {#if $errors.password}
          <p class="text-xs text-destructive">{$errors.password.join(" ")}</p>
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

      <LoadingButton type="submit" class="w-full" loading={$submitting || $signUpMutation.isPending}>
        Sign Up
      </LoadingButton>
    </div>

    <div class="text-center text-sm">
      Already have an account?
      <a href="/login" class="underline underline-offset-4">Log in</a>
    </div>
  </form>
</AuthLayout>
