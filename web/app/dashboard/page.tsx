import DashboardView from "@/components/dashboard-view"
import Navbar from "@/components/navbar"

export const metadata = {
  title: "Dashboard — Railway Express",
}

export default function DashboardPage() {
  return (
    <>
      <Navbar />
      <DashboardView />
    </>
  )
}
