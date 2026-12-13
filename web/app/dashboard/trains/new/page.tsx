import Link from "next/link"

import TrainCreateForm from "@/components/dashboard/train-create-form"
import { requireRole } from "@/lib/dal"

export const metadata = {
  title: "New train — Railway Express",
}

export default async function NewTrainPage() {
  // PERM-007: train management is Operator/Admin only.
  await requireRole("OPERATOR", "ADMIN")

  return (
    <section className="mx-auto w-full max-w-2xl">
      <header className="mb-6">
        <p className="font-mono text-[10px] tracking-[0.16em] uppercase text-primary">
          Catalog
        </p>
        <h1 className="mt-2 text-2xl font-semibold tracking-tight">New train</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Add a train by providing its route, schedule, and fare.
        </p>
        <Link
          className="mt-3 inline-block text-sm text-muted-foreground underline underline-offset-4 hover:text-foreground"
          href="/dashboard/trains"
        >
          Back to trains
        </Link>
      </header>

      <TrainCreateForm />
    </section>
  )
}
