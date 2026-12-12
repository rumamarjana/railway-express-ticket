import DashboardView from "@/components/dashboard/dashboard-view"
import { requireRole } from "@/lib/dal"

export const metadata = {
  title: "Passenger dashboard — Railway Express",
}

export default async function PassengerDashboardPage() {
  await requireRole("PASSENGER")
  return <DashboardView />
}
