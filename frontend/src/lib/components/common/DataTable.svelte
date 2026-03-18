<script lang="ts" generics="TData">
import type { Snippet } from "svelte"
import {
  createSvelteTable,
  getCoreRowModel,
  getPaginationRowModel,
} from "@tanstack/svelte-table"
import type { ColumnDef } from "@tanstack/svelte-table"
import {
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
} from "@lucide/svelte"
import { Button } from "$lib/components/ui/button"
import * as Select from "$lib/components/ui/select"
import * as Table from "$lib/components/ui/table"

interface Props {
  columns: ColumnDef<TData, any>[]
  data: TData[]
  row: Snippet<[TData]>
}

const { columns, data, row }: Props = $props()

const table = createSvelteTable({
  get data() {
    return data
  },
  get columns() {
    return columns
  },
  getCoreRowModel: getCoreRowModel(),
  getPaginationRowModel: getPaginationRowModel(),
})

$effect(() => {
  // Reset to first page when data changes
  if (data) {
    $table.setPageIndex(0)
  }
})
</script>

<div class="flex flex-col gap-4">
  <Table.Root>
    <Table.Header>
      {#each $table.getHeaderGroups() as headerGroup}
        <Table.Row class="hover:bg-transparent">
          {#each headerGroup.headers as header}
            <Table.Head>
              {#if !header.isPlaceholder}
                {#if typeof header.column.columnDef.header === "string"}
                  {header.column.columnDef.header}
                {/if}
              {/if}
            </Table.Head>
          {/each}
        </Table.Row>
      {/each}
    </Table.Header>
    <Table.Body>
      {#if $table.getRowModel().rows.length}
        {#each $table.getRowModel().rows as tableRow}
          <Table.Row>
            {@render row(tableRow.original)}
          </Table.Row>
        {/each}
      {:else}
        <Table.Row class="hover:bg-transparent">
          <Table.Cell colspan={columns.length} class="h-32 text-center text-muted-foreground">
            No results found.
          </Table.Cell>
        </Table.Row>
      {/if}
    </Table.Body>
  </Table.Root>

  {#if $table.getPageCount() > 1}
    {@const pageIndex = $table.getState().pagination.pageIndex}
    {@const pageSize = $table.getState().pagination.pageSize}
    <div class="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 p-4 border-t bg-muted/20">
      <div class="flex flex-col sm:flex-row sm:items-center gap-4">
        <div class="text-sm text-muted-foreground">
          Showing {pageIndex * pageSize + 1} to {Math.min((pageIndex + 1) * pageSize, data.length)} of
          <span class="font-medium text-foreground">{data.length}</span> entries
        </div>
        <div class="flex items-center gap-x-2">
          <p class="text-sm text-muted-foreground">Rows per page</p>
          <Select.Root
            type="single"
            value={`${pageSize}`}
            onValueChange={(value) => {
              if (value) $table.setPageSize(Number(value))
            }}
          >
            <Select.Trigger class="h-8 w-[70px]">
              {pageSize}
            </Select.Trigger>
            <Select.Content side="top">
              {#each [5, 10, 25, 50] as size}
                <Select.Item value={`${size}`}>{size}</Select.Item>
              {/each}
            </Select.Content>
          </Select.Root>
        </div>
      </div>

      <div class="flex items-center gap-x-6">
        <div class="flex items-center gap-x-1 text-sm text-muted-foreground">
          <span>Page</span>
          <span class="font-medium text-foreground">{pageIndex + 1}</span>
          <span>of</span>
          <span class="font-medium text-foreground">{$table.getPageCount()}</span>
        </div>

        <div class="flex items-center gap-x-1">
          <Button
            variant="outline"
            size="sm"
            class="h-8 w-8 p-0"
            onclick={() => $table.setPageIndex(0)}
            disabled={!$table.getCanPreviousPage()}
          >
            <span class="sr-only">Go to first page</span>
            <ChevronsLeft class="h-4 w-4" />
          </Button>
          <Button
            variant="outline"
            size="sm"
            class="h-8 w-8 p-0"
            onclick={() => $table.previousPage()}
            disabled={!$table.getCanPreviousPage()}
          >
            <span class="sr-only">Go to previous page</span>
            <ChevronLeft class="h-4 w-4" />
          </Button>
          <Button
            variant="outline"
            size="sm"
            class="h-8 w-8 p-0"
            onclick={() => $table.nextPage()}
            disabled={!$table.getCanNextPage()}
          >
            <span class="sr-only">Go to next page</span>
            <ChevronRight class="h-4 w-4" />
          </Button>
          <Button
            variant="outline"
            size="sm"
            class="h-8 w-8 p-0"
            onclick={() => $table.setPageIndex($table.getPageCount() - 1)}
            disabled={!$table.getCanNextPage()}
          >
            <span class="sr-only">Go to last page</span>
            <ChevronsRight class="h-4 w-4" />
          </Button>
        </div>
      </div>
    </div>
  {/if}
</div>
