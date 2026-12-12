import Navbar from "@/components/navbar"
import DashboardSidebar from "@/components/dashboard/dashboard-sidebar"
import { requireSession } from "@/lib/dal"

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const session = await requireSession()

  return (
    <>
      <Navbar />
      <DashboardSidebar role={session.role}>{children}</DashboardSidebar>
    </>
  )
}
