import type { ColumnDef } from "@tanstack/svelte-table"
import type { UserPublic } from "@/client"

export type UserTableData = UserPublic & {
  isCurrentUser: boolean
}

export const columns: ColumnDef<UserTableData>[] = [
  {
    accessorKey: "full_name",
    header: "Full Name",
  },
  {
    accessorKey: "email",
    header: "Email",
  },
  {
    accessorKey: "is_superuser",
    header: "Role",
  },
  {
    accessorKey: "is_active",
    header: "Status",
  },
  {
    id: "actions",
    header: "",
  },
]
