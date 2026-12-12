import UsersRolesView from "@/components/dashboard/users-roles-view"
import { requireRole } from "@/lib/dal"

export const metadata = {
  title: "Users & roles — Railway Express",
}

export default async function UsersPage() {
  // PERM-009: user/role management is Admin only.
  await requireRole("ADMIN")

  return <UsersRolesView />
}
