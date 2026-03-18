<script lang="ts">
import { page } from "$app/state"
import { Button } from "$lib/components/ui/button"
</script>

<div
  class="flex min-h-screen items-center justify-center flex-col p-4"
  data-testid={page.status === 404 ? "not-found" : "error-component"}
>
  <div class="flex items-center z-10">
    <div class="flex flex-col ml-4 items-center justify-center p-4">
      <span class="text-6xl md:text-8xl font-bold leading-none mb-4">
        {page.status === 404 ? "404" : "Error"}
      </span>
      <span class="text-2xl font-bold mb-2">Oops!</span>
    </div>
  </div>

  <p class="text-lg text-muted-foreground mb-4 text-center z-10">
    {page.status === 404
      ? "The page you are looking for was not found."
      : "Something went wrong. Please try again."}
  </p>
  <div class="z-10">
    <a href="/">
      <Button class="mt-4">{page.status === 404 ? "Go Back" : "Go Home"}</Button>
    </a>
  </div>
</div>
