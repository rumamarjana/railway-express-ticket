import DashboardPlaceholder from "@/components/dashboard/dashboard-placeholder"
import { requireRole } from "@/lib/dal"

export const metadata = {
  title: "Trains — Railway Express",
}

export default async function TrainsPage() {
  // PERM-007: train management is Operator/Admin only.
  await requireRole("OPERATOR", "ADMIN")

  return (
    <DashboardPlaceholder
      kicker="Catalog"
      title="Trains"
      description="Create trains and update schedules and fares. Capacity stays fixed at 100."
    />
  )
}
