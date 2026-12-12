import DashboardPlaceholder from "@/components/dashboard/dashboard-placeholder"

export const metadata = {
  title: "Trains — Railway Express",
}

export default function TrainsPage() {
  return (
    <DashboardPlaceholder
      kicker="Catalog"
      title="Trains"
      description="Create trains and update schedules and fares. Capacity stays fixed at 100."
    />
  )
}
