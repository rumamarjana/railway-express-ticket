import TrainsView from "@/components/dashboard/trains-view"
import { requireRole } from "@/lib/dal"

export const metadata = {
  title: "Trains — Railway Express",
}

export default async function TrainsPage() {
  // PERM-007: train management is Operator/Admin only.
  await requireRole("OPERATOR", "ADMIN")

  return <TrainsView />
}
