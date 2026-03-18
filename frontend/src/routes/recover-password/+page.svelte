<script lang="ts">
import { createMutation } from "@tanstack/svelte-query"
import { defaults, superForm } from "sveltekit-superforms"
import { zod4, zod4Client } from "sveltekit-superforms/adapters"
import { z } from "zod"
import { LoginService } from "@/client"
import { goto } from "$app/navigation"
import { isLoggedIn } from "$lib/auth"
import { showErrorToast, showSuccessToast } from "$lib/utils"
import AuthLayout from "$lib/components/common/AuthLayout.svelte"
import { Label } from "$lib/components/ui/label"
import { Input } from "$lib/components/ui/input"
import LoadingButton from "$lib/components/ui/loading-button.svelte"

if (isLoggedIn()) {
  goto("/")
}

const schema = z.object({
  email: z.string().email({ message: "Invalid email address" }),
})

const mutation = createMutation({
  mutationFn: (data: { email: string }) =>
    LoginService.recoverPassword({ email: data.email }),
  onSuccess: () => {
    showSuccessToast("Password recovery email sent successfully")
    reset()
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
        $mutation.mutate({ email: form.data.email })
      }
    },
  },
)
</script>

<svelte:head>
  <title>Recover Password - FastAPI Cloud</title>
</svelte:head>

<AuthLayout>
  <form method="POST" use:enhance class="flex flex-col gap-6">
    <div class="flex flex-col items-center gap-2 text-center">
      <h1 class="text-2xl font-bold">Password Recovery</h1>
    </div>

    <div class="grid gap-4">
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

      <LoadingButton type="submit" class="w-full" loading={$submitting || $mutation.isPending}>
        Continue
      </LoadingButton>
    </div>

    <div class="text-center text-sm">
      Remember your password?
      <a href="/login" class="underline underline-offset-4">Log in</a>
    </div>
  </form>
</AuthLayout>
