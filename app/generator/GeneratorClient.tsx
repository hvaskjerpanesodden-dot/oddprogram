"use client"

import { useState } from "react"
import { LibraryEvent, LayoutType, PeriodType } from "@/types"
import { getMonthRange, getWeekRange } from "@/lib/events"
import { formatMåned, formatUke } from "@/lib/dateFormat"
import LogoutButton from "@/components/LogoutButton"
import Leaflet from "@/components/layouts/Leaflet"
import Poster from "@/components/layouts/Poster"

const LAYOUTS: { id: LayoutType; label: string; icon: React.ReactNode }[] = [
  {
    id: "leaflet",
    label: "Folder A4",
    icon: (
      <svg width="32" height="24" viewBox="0 0 32 24" fill="none">
        <rect x="1" y="2" width="30" height="20" rx="1" stroke="currentColor" strokeWidth="1.5" fill="none"/>
        <line x1="11" y1="2" x2="11" y2="22" stroke="currentColor" strokeWidth="1" strokeDasharray="2,1"/>
        <line x1="21" y1="2" x2="21" y2="22" stroke="currentColor" strokeWidth="1" strokeDasharray="2,1"/>
      </svg>
    ),
  },
  { id: "poster-a4", label: "Plakat A4", icon: <PosterIcon ratio={1 / 1.41} /> },
  { id: "poster-a3", label: "Plakat A3", icon: <PosterIcon ratio={1 / 1.41} wider /> },
  { id: "poster-a2", label: "Plakat A2", icon: <PosterIcon ratio={1 / 1.41} wider /> },
  { id: "poster-a1", label: "Plakat A1", icon: <PosterIcon ratio={1 / 1.41} wider /> },
  { id: "poster-a0", label: "Plakat A0", icon: <PosterIcon ratio={1 / 1.41} wider /> },
]

function PosterIcon({ ratio, wider }: { ratio: number; wider?: boolean }) {
  const w = wider ? 22 : 18
  const h = Math.round(w / ratio)
  const x = Math.round((32 - w) / 2)
  const y = Math.round((24 - Math.min(h, 22)) / 2)
  return (
    <svg width="32" height="24" viewBox="0 0 32 24" fill="none">
      <rect x={x} y={y} width={w} height={Math.min(h, 22)} rx="1" stroke="currentColor" strokeWidth="1.5" fill="none"/>
    </svg>
  )
}

export default function GeneratorClient() {
  const [periodType, setPeriodType] = useState<PeriodType>("monthly")
  const [referenceDate, setReferenceDate] = useState(() => new Date())
  const [layout, setLayout] = useState<LayoutType>("leaflet")
  const [generatedEvents, setGeneratedEvents] = useState<LibraryEvent[] | null>(null)
  const [generatedPeriod, setGeneratedPeriod] = useState("")
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const { start, end } =
    periodType === "monthly"
      ? getMonthRange(referenceDate)
      : getWeekRange(referenceDate)

  const periodLabel =
    periodType === "monthly"
      ? formatMåned(referenceDate)
      : formatUke(start, end)

  function navigate(direction: -1 | 1) {
    const d = new Date(referenceDate)
    if (periodType === "monthly") {
      d.setMonth(d.getMonth() + direction)
    } else {
      d.setDate(d.getDate() + direction * 7)
    }
    setReferenceDate(d)
  }

  async function generate() {
    setLoading(true)
    setError(null)
    try {
      const params = new URLSearchParams({
        start: start.toISOString(),
        end: end.toISOString(),
      })
      const res = await fetch(`/api/events?${params}`)
      const data = await res.json()

      if (!res.ok) {
        setError(data.error || "Noe gikk galt")
        return
      }

      const events: LibraryEvent[] = data.map(
        (e: { start: string; end: string | null } & Omit<LibraryEvent, "start" | "end">) => ({
          ...e,
          start: new Date(e.start),
          end: e.end ? new Date(e.end) : undefined,
        })
      )

      setGeneratedEvents(events)
      setGeneratedPeriod(periodLabel)
    } catch {
      setError("Klarte ikke koble til serveren")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="generator">
      {/* Controls bar – hidden when printing */}
      <div className="controls no-print">
        <div className="controls-header">
          <h1>Programgenerator</h1>
          <LogoutButton />
        </div>

        <div className="controls-body">
          {/* Period type toggle + date navigation */}
          <div className="period-section">
            <label>Periode</label>
            <div className="toggle-group">
              <button
                className={periodType === "monthly" ? "active" : ""}
                onClick={() => setPeriodType("monthly")}
              >
                Måned
              </button>
              <button
                className={periodType === "weekly" ? "active" : ""}
                onClick={() => setPeriodType("weekly")}
              >
                Uke
              </button>
            </div>
            <div className="date-nav" style={{ marginTop: "0.5rem" }}>
              <button onClick={() => navigate(-1)} title="Forrige">‹</button>
              <span className="period-label">{periodLabel}</span>
              <button onClick={() => navigate(1)} title="Neste">›</button>
            </div>
          </div>

          {/* Layout selector */}
          <div className="layout-section">
            <label>Layout</label>
            <div className="layout-grid">
              {LAYOUTS.map((l) => (
                <button
                  key={l.id}
                  className={`layout-card ${layout === l.id ? "selected" : ""}`}
                  onClick={() => setLayout(l.id)}
                >
                  <div className="layout-icon">{l.icon}</div>
                  <span>{l.label}</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Generate button */}
        <div style={{ display: "flex", alignItems: "center", gap: "1rem", flexWrap: "wrap" }}>
          <button className="btn-generate" onClick={generate} disabled={loading}>
            {loading ? "Henter hendelser…" : "Generer program"}
          </button>

          {generatedEvents !== null && !loading && (
            <div className="print-bar" style={{ flex: 1 }}>
              <span>
                {generatedEvents.length === 0
                  ? "Ingen hendelser funnet for denne perioden"
                  : `${generatedEvents.length} hendelse${generatedEvents.length !== 1 ? "r" : ""} hentet — klikk på tekst for å redigere`}
              </span>
              {generatedEvents.length > 0 && (
                <button className="btn-print" onClick={() => window.print()}>
                  Skriv ut / Eksporter PDF
                </button>
              )}
            </div>
          )}

          {error && (
            <div style={{ color: "red", fontSize: "0.875rem" }}>{error}</div>
          )}
        </div>
      </div>

      {/* Generated layout */}
      {generatedEvents !== null && generatedEvents.length > 0 && (
        <div className="layout-preview">
          {layout === "leaflet" ? (
            <Leaflet events={generatedEvents} period={generatedPeriod} editMode />
          ) : (
            <Poster
              events={generatedEvents}
              period={generatedPeriod}
              size={layout.replace("poster-", "") as "a4" | "a3" | "a2" | "a1" | "a0"}
              editMode
            />
          )}
        </div>
      )}
    </div>
  )
}
