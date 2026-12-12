import DashboardView from "@/components/dashboard/dashboard-view"
import { requireRole } from "@/lib/dal"
import { ROLES } from "@/lib/roles"

export const metadata = {
  title: "Dashboard — Railway Express",
}

export default async function DashboardPage() {
  await requireRole(...ROLES)
  return <DashboardView />
}
