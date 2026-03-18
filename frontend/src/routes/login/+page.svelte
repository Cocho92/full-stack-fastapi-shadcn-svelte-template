<script lang="ts">
import { createMutation } from "@tanstack/svelte-query"
import { defaults, superForm } from "sveltekit-superforms"
import { zod4, zod4Client } from "sveltekit-superforms/adapters"
import { z } from "zod"
import { goto } from "$app/navigation"
import { isLoggedIn, login } from "$lib/auth"
import { showErrorToast } from "$lib/utils"
import AuthLayout from "$lib/components/common/AuthLayout.svelte"
import { Label } from "$lib/components/ui/label"
import { Input } from "$lib/components/ui/input"
import PasswordInput from "$lib/components/ui/password-input.svelte"
import LoadingButton from "$lib/components/ui/loading-button.svelte"

if (isLoggedIn()) {
  goto("/")
}

const schema = z.object({
  username: z.string().email({ message: "Invalid email address" }),
  password: z
    .string()
    .min(1, { message: "Password is required" })
    .min(8, { message: "Password must be at least 8 characters" }),
})

type FormSchema = z.infer<typeof schema>

const loginMutation = createMutation({
  mutationFn: login,
  onSuccess: () => goto("/"),
  onError: (err: any) => {
    const detail = err?.body?.detail || err?.message || "Login failed"
    showErrorToast(typeof detail === "string" ? detail : "Login failed")
  },
})

const { form, errors, enhance, submitting } = superForm<FormSchema>(
  defaults(zod4(schema)),
  {
    SPA: true,
    validators: zod4Client(schema),
    onUpdate: async ({ form }) => {
      if (form.valid) {
        $loginMutation.mutate({
          username: form.data.username,
          password: form.data.password,
        })
      }
    },
  },
)
</script>

<svelte:head>
  <title>Log In - FastAPI Cloud</title>
</svelte:head>

<AuthLayout>
  <form method="POST" use:enhance class="flex flex-col gap-6">
    <div class="flex flex-col items-center gap-2 text-center">
      <h1 class="text-2xl font-bold">Login to your account</h1>
    </div>

    <div class="grid gap-4">
      <div class="grid gap-1.5">
        <Label for="username">Email</Label>
        <Input
          id="username"
          name="username"
          data-testid="email-input"
          placeholder="user@example.com"
          type="email"
          bind:value={$form.username}
          aria-invalid={!!$errors.username}
        />
        {#if $errors.username}
          <p class="text-xs text-destructive">{$errors.username.join(" ")}</p>
        {/if}
      </div>

      <div class="grid gap-1.5">
        <div class="flex items-center">
          <Label for="password">Password</Label>
          <a href="/recover-password" class="ml-auto text-sm underline-offset-4 hover:underline">
            Forgot your password?
          </a>
        </div>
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

      <LoadingButton type="submit" loading={$submitting || $loginMutation.isPending}>
        Log In
      </LoadingButton>
    </div>

    <div class="text-center text-sm">
      Don't have an account yet?
      <a href="/signup" class="underline underline-offset-4">Sign up</a>
    </div>
  </form>
</AuthLayout>
