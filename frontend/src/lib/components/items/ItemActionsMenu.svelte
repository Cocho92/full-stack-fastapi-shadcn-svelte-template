<script lang="ts">
import type { ItemPublic } from "@/client"
import * as DropdownMenu from "$lib/components/ui/dropdown-menu"
import { Button } from "$lib/components/ui/button"
import { EllipsisVertical } from "@lucide/svelte"
import EditItem from "$lib/components/items/EditItem.svelte"
import DeleteItem from "$lib/components/items/DeleteItem.svelte"

interface Props {
  item: ItemPublic
}

const { item }: Props = $props()

let open = $state(false)
</script>

<DropdownMenu.Root bind:open>
  <DropdownMenu.Trigger>
    {#snippet child({ props })}
      <Button {...props} variant="ghost" size="icon">
        <EllipsisVertical />
      </Button>
    {/snippet}
  </DropdownMenu.Trigger>
  <DropdownMenu.Content align="end">
    <EditItem {item} onSuccess={() => (open = false)} />
    <DeleteItem id={item.id} onSuccess={() => (open = false)} />
  </DropdownMenu.Content>
</DropdownMenu.Root>
