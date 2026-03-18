<script lang="ts">
  import { LoaderCircle } from "@lucide/svelte"
  import { Button, type ButtonProps } from "./button"
  import { cn } from "$lib/utils"

  interface Props extends ButtonProps {
    loading?: boolean
  }

  let { loading = false, disabled, class: className, children, ...restProps }: Props = $props()
</script>

<Button
  {...restProps}
  disabled={disabled || loading}
  class={cn(className)}
>
  {#if loading}
    <LoaderCircle class="mr-2 h-4 w-4 animate-spin" />
  {/if}
  {@render children?.()}
</Button>
