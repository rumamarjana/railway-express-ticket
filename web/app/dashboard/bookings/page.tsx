import DashboardPlaceholder from "@/components/dashboard/dashboard-placeholder"
import { requireRole } from "@/lib/dal"

export const metadata = {
  title: "All bookings — Railway Express",
}

export default async function BookingsPage() {
  // PERM-006: all-bookings view is Operator/Admin only.
  await requireRole("OPERATOR", "ADMIN")

  return (
    <DashboardPlaceholder
      kicker="Operations"
      title="All bookings"
      description="Review confirmed bookings across every passenger account."
    />
  )
}
