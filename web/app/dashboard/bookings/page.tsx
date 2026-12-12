import DashboardPlaceholder from "@/components/dashboard/dashboard-placeholder"

export const metadata = {
  title: "All bookings — Railway Express",
}

export default function BookingsPage() {
  return (
    <DashboardPlaceholder
      kicker="Operations"
      title="All bookings"
      description="Review confirmed bookings across every passenger account."
    />
  )
}
