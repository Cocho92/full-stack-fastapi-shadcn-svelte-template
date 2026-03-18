<script lang="ts">
import { createQuery } from "@tanstack/svelte-query"
import { UsersService } from "@/client"

const currentUserQuery = createQuery({
  queryKey: ["currentUser"],
  queryFn: UsersService.readUserMe,
})
</script>

<svelte:head>
  <title>Dashboard - FastAPI Cloud</title>
</svelte:head>

<div>
  <div>
    <h1 class="text-2xl truncate max-w-sm">
      Hi, {$currentUserQuery.data?.full_name || $currentUserQuery.data?.email} 👋
    </h1>
    <p class="text-muted-foreground">Welcome back, nice to see you again!!!</p>
  </div>
</div>
