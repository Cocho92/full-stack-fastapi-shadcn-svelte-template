<script lang="ts">
import * as Table from "$lib/components/ui/table"
import { Skeleton } from "$lib/components/ui/skeleton"
</script>

<Table.Root>
  <Table.Header>
    <Table.Row>
      <Table.Head>ID</Table.Head>
      <Table.Head>Title</Table.Head>
      <Table.Head>Description</Table.Head>
      <Table.Head><span class="sr-only">Actions</span></Table.Head>
    </Table.Row>
  </Table.Header>
  <Table.Body>
    {#each Array(5) as _}
      <Table.Row>
        <Table.Cell><Skeleton class="h-4 w-64 font-mono" /></Table.Cell>
        <Table.Cell><Skeleton class="h-4 w-32" /></Table.Cell>
        <Table.Cell><Skeleton class="h-4 w-48" /></Table.Cell>
        <Table.Cell>
          <div class="flex justify-end">
            <Skeleton class="size-8 rounded-md" />
          </div>
        </Table.Cell>
      </Table.Row>
    {/each}
  </Table.Body>
</Table.Root>
