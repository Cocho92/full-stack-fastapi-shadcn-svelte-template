<script lang="ts">
import type { ItemPublic } from "@/client"
import { createQuery } from "@tanstack/svelte-query"
import { ItemsService } from "@/client"
import AddItem from "$lib/components/items/AddItem.svelte"
import PendingItems from "$lib/components/pending/PendingItems.svelte"
import ItemActionsMenu from "$lib/components/items/ItemActionsMenu.svelte"
import DataTable from "$lib/components/common/DataTable.svelte"
import * as Table from "$lib/components/ui/table"
import { Button } from "$lib/components/ui/button"
import { Search, Check, Copy } from "@lucide/svelte"
import { cn } from "$lib/utils"
import { columns } from "$lib/components/items/columns"
import { useCopyToClipboard } from "$lib/hooks/copy-to-clipboard.svelte"

const itemsQuery = createQuery({
  queryKey: ["items"],
  queryFn: () => ItemsService.readItems({ skip: 0, limit: 100 }),
})

const { copiedText, copy } = useCopyToClipboard()
</script>

<svelte:head>
  <title>Items - FastAPI Cloud</title>
</svelte:head>

<div class="flex flex-col gap-6">
  <div class="flex items-center justify-between">
    <div>
      <h1 class="text-2xl font-bold tracking-tight">Items</h1>
      <p class="text-muted-foreground">Create and manage your items</p>
    </div>
    <AddItem />
  </div>

  {#if $itemsQuery.isPending}
    <PendingItems />
  {:else if $itemsQuery.data?.data.length === 0}
    <div class="flex flex-col items-center justify-center text-center py-12">
      <div class="rounded-full bg-muted p-4 mb-4">
        <Search class="h-8 w-8 text-muted-foreground" />
      </div>
      <h3 class="text-lg font-semibold">You don't have any items yet</h3>
      <p class="text-muted-foreground">Add a new item to get started</p>
    </div>
  {:else if $itemsQuery.data}
    <DataTable {columns} data={$itemsQuery.data.data}>
      {#snippet row(item: ItemPublic)}
        <Table.Cell>
          <div class="flex items-center gap-1.5 group">
            <span class="font-mono text-xs text-muted-foreground">{item.id}</span>
            <Button
              variant="ghost"
              size="icon"
              class="size-6 opacity-0 group-hover:opacity-100 transition-opacity"
              onclick={() => copy(item.id)}
            >
              {#if copiedText === item.id}
                <Check class="size-3 text-green-500" />
              {:else}
                <Copy class="size-3" />
              {/if}
              <span class="sr-only">Copy ID</span>
            </Button>
          </div>
        </Table.Cell>
        <Table.Cell>
          <span class="font-medium">{item.title}</span>
        </Table.Cell>
        <Table.Cell>
          <span class={cn("max-w-xs truncate block text-muted-foreground", !item.description && "italic")}>
            {item.description || "No description"}
          </span>
        </Table.Cell>
        <Table.Cell>
          <div class="flex justify-end">
            <ItemActionsMenu {item} />
          </div>
        </Table.Cell>
      {/snippet}
    </DataTable>
  {/if}
</div>
