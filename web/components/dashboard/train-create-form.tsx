"use client"

import { useState, type ComponentProps, type FormEvent } from "react"

import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

type FieldProps = {
  id: string
  label: string
} & Omit<ComponentProps<typeof Input>, "id">

function Field({ id, label, ...props }: FieldProps) {
  return (
    <div className="grid gap-2">
      <Label htmlFor={id}>{label}</Label>
      <Input id={id} name={id} {...props} />
    </div>
  )
}

/**
 * UI only. Nothing is posted and no database call is made — submission is
 * intentionally left unimplemented for a later task.
 */
export default function TrainCreateForm() {
  const [attempted, setAttempted] = useState(false)

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setAttempted(true)
  }

  return (
    <Card className="w-full max-w-2xl">
      <CardHeader>
        <CardTitle>Add a train</CardTitle>
        <CardDescription>
          Enter the schedule and fare. Capacity is fixed at 100 by the server.
        </CardDescription>
      </CardHeader>

      <form onSubmit={handleSubmit}>
        <CardContent className="grid gap-4 md:grid-cols-2">
          <Field
            id="name"
            label="Train name"
            type="text"
            placeholder="Dhaka Express"
            autoComplete="off"
            required
          />
          <Field
            id="number"
            label="Train number"
            type="text"
            placeholder="EX-101"
            autoComplete="off"
            required
          />
          <Field
            id="origin"
            label="Origin"
            type="text"
            placeholder="Dhaka"
            autoComplete="off"
            required
          />
          <Field
            id="destination"
            label="Destination"
            type="text"
            placeholder="Chattogram"
            autoComplete="off"
            required
          />
          <Field id="departureTime" label="Departure time" type="time" required />
          <Field id="arrivalTime" label="Arrival time" type="time" required />
          <Field
            id="fare"
            label="Fare (BDT)"
            type="number"
            min="1"
            step="1"
            inputMode="numeric"
            placeholder="850"
            required
          />
        </CardContent>

        <CardFooter className="flex flex-col items-start gap-2">
          <Button type="submit">Create train</Button>
          <p className="text-sm text-muted-foreground" role="status" aria-live="polite">
            {attempted
              ? "Validated locally. No train was saved — persistence is not wired up yet."
              : "Submission is not connected to the API yet."}
          </p>
        </CardFooter>
      </form>
    </Card>
  )
}
