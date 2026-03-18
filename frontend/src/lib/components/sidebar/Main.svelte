<script lang="ts">
import { page } from "$app/state"
import * as Sidebar from "$lib/components/ui/sidebar"

interface Item {
  icon: any
  title: string
  path: string
}

interface Props {
  items: Item[]
}

const { items }: Props = $props()

const currentPath = $derived(page.url.pathname)
</script>

<Sidebar.Group>
  <Sidebar.GroupContent>
    <Sidebar.Menu>
      {#each items as item}
        {@const isActive = currentPath === item.path}
        <Sidebar.MenuItem>
          <Sidebar.MenuButton tooltipContent={item.title} {isActive}>
            {#snippet child({ props })}
              <a href={item.path} {...props}>
                <item.icon />
                <span>{item.title}</span>
              </a>
            {/snippet}
          </Sidebar.MenuButton>
        </Sidebar.MenuItem>
      {/each}
    </Sidebar.Menu>
  </Sidebar.GroupContent>
</Sidebar.Group>
