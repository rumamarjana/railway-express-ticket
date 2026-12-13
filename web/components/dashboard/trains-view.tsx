"use client"

import Link from "next/link"
import { useCallback, useEffect, useState } from "react"

import { apiRequest } from "@/lib/api"

type TrainRow = {
  _id?: string
  name: string
  number: string
  origin: string
  destination: string
  departureTime: string
  arrivalTime: string
  timezone: string
  fare: { amountMinor: number; currency: string }
  capacity: number
  confirmedCount: number
}

const styles = `
.tv-root {
  --tv-paper: #F6F4EE;
  --tv-ink: #14171A;
  --tv-muted: #5C646D;
  --tv-amber: #D95D1E;
  --tv-rule: rgba(20, 23, 26, 0.15);
  --tv-sans: var(--font-sans, "Geist", "Helvetica Neue", Arial, sans-serif);
  --tv-mono: var(--font-mono, "Geist Mono", "SFMono-Regular", Consolas, monospace);
  width: 100%; max-width: 1080px;
  color: var(--tv-ink);
  font-family: var(--tv-sans);
}
.tv-root *, .tv-root *::before, .tv-root *::after { box-sizing: border-box; }
.tv-root :focus-visible { outline: 2px solid var(--tv-amber); outline-offset: 3px; }
.tv-top { display: flex; align-items: flex-end; justify-content: space-between; gap: 24px; flex-wrap: wrap; }
.tv-kicker { margin: 0 0 12px; font-family: var(--tv-mono); font-size: 10px; letter-spacing: 0.16em; text-transform: uppercase; color: var(--tv-amber); }
.tv-heading { margin: 0; font-size: clamp(28px, 4vw, 40px); font-weight: 650; line-height: 1.05; letter-spacing: -0.04em; }
.tv-intro { margin: 12px 0 0; font-size: 14px; line-height: 1.6; color: var(--tv-muted); max-width: 58ch; }
.tv-new {
  display: inline-flex; align-items: center; gap: 10px;
  padding: 12px 18px; border: 0; border-radius: 3px;
  background: var(--tv-ink); color: var(--tv-paper);
  font: inherit; font-size: 13px; font-weight: 700; text-decoration: none;
  cursor: pointer;
}
.tv-new:hover { background: var(--tv-amber); }
.tv-new-mark { display: grid; place-items: center; width: 16px; height: 16px; font-size: 17px; line-height: 1; font-weight: 400; }
.tv-panel { margin-top: 32px; border: 1px solid var(--tv-rule); border-top: 3px solid var(--tv-ink); border-radius: 4px; background: #FFFFFF; }
.tv-head, .tv-row {
  display: grid;
  grid-template-columns: minmax(160px, 1.2fr) minmax(150px, 1.1fr) 128px 96px 96px 150px;
  gap: 16px; align-items: center; padding: 15px 20px;
}
.tv-head { border-bottom: 1px solid var(--tv-rule); font-family: var(--tv-mono); font-size: 9px; letter-spacing: 0.12em; text-transform: uppercase; color: var(--tv-muted); }
.tv-row + .tv-row { border-top: 1px solid var(--tv-rule); }
.tv-name { margin: 0; font-size: 14px; font-weight: 650; letter-spacing: -0.01em; }
.tv-number { display: inline-block; margin-top: 5px; font-family: var(--tv-mono); font-size: 10px; letter-spacing: 0.06em; color: var(--tv-muted); }
.tv-route { font-size: 13px; font-weight: 550; }
.tv-route-arrow { margin: 0 7px; color: var(--tv-amber); font-weight: 400; }
.tv-cell { font-size: 13px; color: var(--tv-ink); }
.tv-sub { display: block; margin-top: 4px; font-family: var(--tv-mono); font-size: 10px; color: var(--tv-muted); }
.tv-seats { font-family: var(--tv-mono); font-size: 12px; }
.tv-actions { display: flex; gap: 6px; justify-content: flex-end; }
.tv-action {
  padding: 5px 8px; border: 1px solid var(--tv-rule); border-radius: 3px;
  background: #FFFFFF; color: var(--tv-muted);
  font: inherit; font-size: 11px; cursor: not-allowed;
}
.tv-action[disabled] { opacity: 0.6; }
.tv-state { padding: 34px 22px; font-size: 14px; line-height: 1.6; color: var(--tv-muted); }
.tv-retry { margin-left: 12px; padding: 0; border: 0; background: transparent; color: var(--tv-ink); font: inherit; font-size: 13px; text-decoration: underline; text-underline-offset: 3px; cursor: pointer; }
.tv-foot { margin: 18px 0 0; font-size: 12px; line-height: 1.6; color: var(--tv-muted); }
@media (max-width: 900px) {
  .tv-head { display: none; }
  .tv-row { grid-template-columns: 1fr 1fr; gap: 14px 20px; padding: 20px; }
  .tv-identity, .tv-route { grid-column: 1 / -1; }
  .tv-actions { grid-column: 1 / -1; justify-content: flex-start; }
}
@media (max-width: 480px) {
  .tv-new { width: 100%; justify-content: center; }
}
`

const formatFare = (fare: TrainRow["fare"]) =>
  `${(fare.amountMinor / 100).toLocaleString("en-BD")} ${fare.currency}`

export default function TrainsView() {
  const [trains, setTrains] = useState<TrainRow[]>([])
  const [loading, setLoading] = useState(true)
  const [loadError, setLoadError] = useState<string | null>(null)

  const loadTrains = useCallback(async () => {
    setLoading(true)
    setLoadError(null)
    try {
      const response = await apiRequest<{ trains: TrainRow[] }>("/api/v1/trains")
      setTrains(response.trains)
    } catch (error) {
      setLoadError(error instanceof Error ? error.message : "Could not load trains.")
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    void loadTrains()
  }, [loadTrains])

  return (
    <section className="tv-root">
      <style>{styles}</style>

      <div className="tv-top">
        <div>
          <p className="tv-kicker">Catalog</p>
          <h1 className="tv-heading">Trains</h1>
          <p className="tv-intro">
            Every train in the timetable. Open a train to see its details, or add a new one.
          </p>
        </div>
        <Link className="tv-new" href="/dashboard/trains/new">
          <span className="tv-new-mark" aria-hidden="true">+</span>
          New train
        </Link>
      </div>

      <div className="tv-panel">
        {loading ? (
          <p className="tv-state">Loading trains…</p>
        ) : loadError ? (
          <p className="tv-state">
            {loadError}
            <button className="tv-retry" type="button" onClick={() => void loadTrains()}>Retry</button>
          </p>
        ) : trains.length === 0 ? (
          <p className="tv-state">No trains yet. Add the first one with New train.</p>
        ) : (
          <>
            <div className="tv-head" aria-hidden="true">
              <span>Train</span>
              <span>Route</span>
              <span>Schedule</span>
              <span>Fare</span>
              <span>Seats left</span>
              <span style={{ textAlign: "right" }}>Actions</span>
            </div>
            {trains.map((train) => {
              const key = train._id ?? train.number
              const seatsLeft = train.capacity - train.confirmedCount
              return (
                <div className="tv-row" key={key}>
                  <div className="tv-identity">
                    <p className="tv-name">{train.name}</p>
                    <span className="tv-number">{train.number}</span>
                  </div>
                  <p className="tv-route">
                    {train.origin}
                    <span className="tv-route-arrow" aria-hidden="true">→</span>
                    {train.destination}
                    <span className="tv-sub" aria-hidden="true">{train.timezone}</span>
                  </p>
                  <span className="tv-cell">
                    {train.departureTime}
                    <span className="tv-sub">to {train.arrivalTime}</span>
                  </span>
                  <span className="tv-cell">{formatFare(train.fare)}</span>
                  <span className="tv-seats">{seatsLeft} / {train.capacity}</span>
                  <div className="tv-actions">
                    <button className="tv-action" type="button" disabled title="Not available yet" aria-label={`View ${train.name} (not available yet)`}>View</button>
                    <button className="tv-action" type="button" disabled title="Not available yet" aria-label={`Edit ${train.name} (not available yet)`}>Edit</button>
                    <button className="tv-action" type="button" disabled title="Not available yet" aria-label={`Delete ${train.name} (not available yet)`}>Delete</button>
                  </div>
                </div>
              )
            })}
          </>
        )}
      </div>

      <p className="tv-foot">Details, edit, and delete are added in a later step.</p>
    </section>
  )
}
