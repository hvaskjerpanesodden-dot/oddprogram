"use client"

import { LibraryEvent } from "@/types"
import { formatDatoLang, formatTidspunkt } from "@/lib/dateFormat"
import EditableText from "@/components/editor/EditableText"

interface Props {
  events: LibraryEvent[]
  period: string
  editMode?: boolean
}

/**
 * Tri-fold A4 leaflet (folder).
 * Printed landscape on both sides of one A4 sheet.
 *
 * Side 1 panels (left → right):
 *   [Back cover] [Content A] [Front cover]
 *
 * Side 2 panels (left → right):
 *   [Content B] [Content C] [Opening hours / flap]
 *
 * Fold: right panel folds in first, then left panel folds over.
 */
export default function Leaflet({ events, period, editMode = false }: Props) {
  // Distribute events across 3 content panels
  const total = events.length
  const sizeA = Math.ceil(total / 3)
  const sizeB = Math.ceil((total - sizeA) / 2)
  const panelA = events.slice(0, sizeA)
  const panelB = events.slice(sizeA, sizeA + sizeB)
  const panelC = events.slice(sizeA + sizeB)

  return (
    <div className="leaflet">
      {/* ── SIDE 1 ── */}
      <div className="leaflet-side" id="side-1">
        {/* Panel: Back cover */}
        <div className="leaflet-panel panel-back">
          {editMode ? (
            <EditableText tag="h3" initialValue="Biblioteket" />
          ) : (
            <h3>Biblioteket</h3>
          )}
          {editMode ? (
            <EditableText
              tag="p"
              initialValue={"Gateadresse 1\n0000 By\n\nTlf: 00 00 00 00\npost@bibliotek.no\nbibliotek.no"}
            />
          ) : (
            <p style={{ whiteSpace: "pre-line" }}>
              {"Gateadresse 1\n0000 By\n\nTlf: 00 00 00 00\npost@bibliotek.no\nbibliotek.no"}
            </p>
          )}
        </div>

        {/* Panel: Content A */}
        <div className="leaflet-panel">
          {panelA.length > 0 && (
            <>
              <div className="panel-header">Program</div>
              <EventList events={panelA} editMode={editMode} />
            </>
          )}
        </div>

        {/* Panel: Front cover */}
        <div className="leaflet-panel panel-front">
          <div className="front-logo">LOGO</div>
          {editMode ? (
            <EditableText tag="h1" initialValue="Program" className="front-title" />
          ) : (
            <h1 className="front-title">Program</h1>
          )}
          {editMode ? (
            <EditableText tag="p" initialValue={period} className="front-period" />
          ) : (
            <p className="front-period">{period}</p>
          )}
        </div>
      </div>

      {/* ── SIDE 2 ── */}
      <div className="leaflet-side" id="side-2">
        {/* Panel: Content B */}
        <div className="leaflet-panel">
          {panelB.length > 0 && <EventList events={panelB} editMode={editMode} />}
        </div>

        {/* Panel: Content C */}
        <div className="leaflet-panel">
          {panelC.length > 0 && <EventList events={panelC} editMode={editMode} />}
        </div>

        {/* Panel: Opening hours / flap */}
        <div className="leaflet-panel panel-flap">
          {editMode ? (
            <EditableText tag="h3" initialValue="Åpningstider" />
          ) : (
            <h3>Åpningstider</h3>
          )}
          {editMode ? (
            <EditableText
              tag="p"
              initialValue={"Man–fre: 10:00–18:00\nLørdag: 10:00–15:00\nSøndag: Stengt"}
            />
          ) : (
            <p style={{ whiteSpace: "pre-line" }}>
              {"Man–fre: 10:00–18:00\nLørdag: 10:00–15:00\nSøndag: Stengt"}
            </p>
          )}
        </div>
      </div>
    </div>
  )
}

function EventList({
  events,
  editMode,
}: {
  events: LibraryEvent[]
  editMode: boolean
}) {
  return (
    <ul className="event-list">
      {events.map((e) => (
        <li key={e.id} className="event-item">
          <div className="event-date">{formatDatoLang(e.start)}</div>
          {!e.allDay && (
            <div className="event-time">{formatTidspunkt(e.start, e.end)}</div>
          )}
          {editMode ? (
            <EditableText tag="h4" initialValue={e.title} className="event-title" />
          ) : (
            <h4 className="event-title">{e.title}</h4>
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
          {(e.ageGroup || e.price) && (
            <div className="event-meta">
              {e.ageGroup && <span>Alder: {e.ageGroup}</span>}
              {e.ageGroup && e.price && " · "}
              {e.price && <span>Pris: {e.price}</span>}
            </div>
          )}
        </li>
      ))}
    </ul>
  )
}
