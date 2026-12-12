import DashboardView from "@/components/dashboard/dashboard-view"
import { requireRole } from "@/lib/dal"

export const metadata = {
  title: "Operator dashboard — Railway Express",
}

export default async function OperatorDashboardPage() {
  await requireRole("OPERATOR")
  return <DashboardView />
}
