"use client"

import { LibraryEvent, PosterSize } from "@/types"
import { formatDatoLang, formatTidspunkt } from "@/lib/dateFormat"
import EditableText from "@/components/editor/EditableText"

// How many CSS columns to use per poster size
const COLUMNS: Record<PosterSize, number> = {
  a4: 1,
  a3: 2,
  a2: 3,
  a1: 4,
  a0: 5,
}

// Page size rules injected at print time
const PAGE_SIZES: Record<PosterSize, string> = {
  a4: "A4 portrait",
  a3: "A3 portrait",
  a2: "A2 portrait",
  a1: "A1 portrait",
  a0: "A0 portrait",
}

interface Props {
  events: LibraryEvent[]
  period: string
  size: PosterSize
  editMode?: boolean
}

export default function Poster({ events, period, size, editMode = false }: Props) {
  // Reduce columns if there are very few events
  const columns = Math.min(COLUMNS[size], Math.max(1, Math.ceil(events.length / 3)))

  return (
    <>
      {/* Inject correct @page size when printing */}
      <style dangerouslySetInnerHTML={{
        __html: `@media print { @page { size: ${PAGE_SIZES[size]}; margin: 0; } }`
      }} />

      <div className={`poster poster-${size}`}>
        <header className="poster-header">
          <div className="poster-logo">LOGO</div>
          <div className="poster-header-text">
            {editMode ? (
              <EditableText tag="h1" initialValue="Program" className="poster-title" />
            ) : (
              <h1 className="poster-title">Program</h1>
            )}
            {editMode ? (
              <EditableText tag="p" initialValue={period} className="poster-period" />
            ) : (
              <p className="poster-period">{period}</p>
            )}
          </div>
        </header>

        <div
          className="poster-events"
          style={{ columnCount: columns, columnGap: "2em" }}
        >
          {events.map((e) => (
            <div key={e.id} className="poster-event">
              <div className="event-date-line">
                <span className="event-date">{formatDatoLang(e.start)}</span>
                {!e.allDay && (
                  <span className="event-time"> — {formatTidspunkt(e.start, e.end)}</span>
                )}
              </div>

              {editMode ? (
                <EditableText tag="h3" initialValue={e.title} className="poster-event-title" />
              ) : (
                <h3 className="poster-event-title">{e.title}</h3>
              )}

              {e.location && (
                <div className="event-location">{e.location}</div>
              )}

              {e.description && (
                editMode ? (
                  <EditableText tag="p" initialValue={e.description} className="event-desc" />
                ) : (
                  <p className="event-desc">{e.description}</p>
                )
              )}

              {(e.ageGroup || e.price || e.registrationUrl) && (
                <div className="event-tags">
                  {e.ageGroup && <span className="event-tag">Alder: {e.ageGroup}</span>}
                  {e.price && <span className="event-tag">Pris: {e.price}</span>}
                  {e.registrationUrl && (
                    <span className="event-tag">Påmelding: {e.registrationUrl}</span>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>

        <footer className="poster-footer">
          {editMode ? (
            <EditableText
              tag="p"
              initialValue="bibliotek.no · Tlf: 00 00 00 00 · post@bibliotek.no"
              className="poster-footer-text"
            />
          ) : (
            <p>bibliotek.no · Tlf: 00 00 00 00 · post@bibliotek.no</p>
          )}
        </footer>
      </div>
    </>
  )
}
