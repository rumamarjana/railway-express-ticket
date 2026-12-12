import DashboardView from "@/components/dashboard/dashboard-view"
import { requireRole } from "@/lib/dal"

export const metadata = {
  title: "Admin dashboard — Railway Express",
}

export default async function AdminDashboardPage() {
  await requireRole("ADMIN")
  return <DashboardView />
}
