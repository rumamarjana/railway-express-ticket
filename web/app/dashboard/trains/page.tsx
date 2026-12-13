import TrainCreateForm from "@/components/dashboard/train-create-form"
import { requireRole } from "@/lib/dal"

export const metadata = {
  title: "Trains — Railway Express",
}

export default async function TrainsPage() {
  // PERM-007: train management is Operator/Admin only.
  await requireRole("OPERATOR", "ADMIN")

  return (
    <section className="mx-auto w-full max-w-2xl">
      <header className="mb-6">
        <p className="font-mono text-[10px] tracking-[0.16em] uppercase text-primary">
          Catalog
        </p>
        <h1 className="mt-2 text-2xl font-semibold tracking-tight">Trains</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Add a train by providing its route, schedule, and fare.
        </p>
      </header>

      <TrainCreateForm />
    </section>
  )
}
