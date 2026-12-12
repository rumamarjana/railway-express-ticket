import Navbar from "@/components/navbar"
import DashboardSidebar from "@/components/dashboard/dashboard-sidebar"

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <>
      <Navbar />
      <DashboardSidebar>{children}</DashboardSidebar>
    </>
  )
}
