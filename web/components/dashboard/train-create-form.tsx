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
import { apiRequest } from "@/lib/api"

type FieldProps = {
  id: string
  label: string
} & Omit<ComponentProps<typeof Input>, "id">

type CreatedTrain = { id: string; name: string; number: string }
type Message = { kind: "ok" | "error"; text: string }

function Field({ id, label, ...props }: FieldProps) {
  return (
    <div className="grid gap-2">
      <Label htmlFor={id}>{label}</Label>
      <Input id={id} name={id} {...props} />
    </div>
  )
}

export default function TrainCreateForm() {
  const [submitting, setSubmitting] = useState(false)
  const [message, setMessage] = useState<Message | null>(null)

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (submitting) return

    const form = event.currentTarget
    const data = new FormData(form)
    const read = (key: string) => String(data.get(key) ?? "").trim()
    const fareBdt = Number(read("fare"))

    if (!Number.isFinite(fareBdt) || fareBdt <= 0) {
      setMessage({ kind: "error", text: "Enter a fare greater than zero." })
      return
    }

    // The form collects BDT; the API stores minor units (paisa).
    const body = {
      name: read("name"),
      number: read("number"),
      origin: read("origin"),
      destination: read("destination"),
      departureTime: read("departureTime"),
      arrivalTime: read("arrivalTime"),
      fare: { amountMinor: Math.round(fareBdt * 100), currency: "BDT" },
    }

    setSubmitting(true)
    setMessage(null)
    try {
      const { train } = await apiRequest<{ train: CreatedTrain }>("/api/v1/trains", {
        method: "POST",
        body: JSON.stringify(body),
      })
      form.reset()
      setMessage({ kind: "ok", text: `Saved ${train.name} (${train.number}).` })
    } catch (error) {
      setMessage({
        kind: "error",
        text: error instanceof Error ? error.message : "Could not save the train.",
      })
    } finally {
      setSubmitting(false)
    }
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
          <Button type="submit" disabled={submitting}>
            {submitting ? "Saving…" : "Create train"}
          </Button>
          {message ? (
            <p
              className={`text-sm ${message.kind === "error" ? "text-destructive" : "text-muted-foreground"}`}
              role={message.kind === "error" ? "alert" : "status"}
              aria-live="polite"
            >
              {message.text}
            </p>
          ) : null}
        </CardFooter>
      </form>
    </Card>
  )
}
