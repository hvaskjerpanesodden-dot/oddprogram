import { calendar_v3 } from "googleapis"
import { LibraryEvent } from "@/types"

export function transformEvents(
  rawEvents: calendar_v3.Schema$Event[]
): LibraryEvent[] {
  return rawEvents
    .filter((e) => e.status !== "cancelled")
    .map((e) => {
      const startRaw = e.start?.dateTime || e.start?.date
      const endRaw = e.end?.dateTime || e.end?.date
      const allDay = !e.start?.dateTime

      const start = startRaw ? new Date(startRaw) : new Date()
      const end = endRaw ? new Date(endRaw) : undefined

      const rawDesc = e.description || ""
      const ageGroup = extractField(rawDesc, ["aldersgruppe", "alder"])
      const price = extractField(rawDesc, ["pris"])
      const registrationUrl = extractField(rawDesc, [
        "påmelding",
        "pamelding",
        "registrering",
      ])
      const category = extractField(rawDesc, ["kategori"])
      const description = cleanDescription(rawDesc)

      return {
        id: e.id || Math.random().toString(36),
        title: e.summary || "Uten tittel",
        start,
        end,
        allDay,
        location: e.location || undefined,
        description: description || undefined,
        ageGroup,
        price,
        registrationUrl,
        category,
      }
    })
    .sort((a, b) => a.start.getTime() - b.start.getTime())
}

// Parse "Nøkkel: verdi" lines from calendar event descriptions
function extractField(text: string, keys: string[]): string | undefined {
  for (const line of text.split("\n")) {
    const lower = line.toLowerCase().trim()
    for (const key of keys) {
      if (lower.startsWith(key + ":")) {
        return line.substring(line.indexOf(":") + 1).trim()
      }
    }
  }
  return undefined
}

function cleanDescription(text: string): string {
  const reservedPrefixes = [
    "aldersgruppe:",
    "alder:",
    "pris:",
    "påmelding:",
    "pamelding:",
    "registrering:",
    "kategori:",
  ]
  return text
    .split("\n")
    .filter((line) => {
      const lower = line.toLowerCase().trim()
      return !reservedPrefixes.some((p) => lower.startsWith(p))
    })
    .join("\n")
    .trim()
}

export function getMonthRange(date: Date): { start: Date; end: Date } {
  const start = new Date(date.getFullYear(), date.getMonth(), 1, 0, 0, 0)
  const end = new Date(date.getFullYear(), date.getMonth() + 1, 0, 23, 59, 59)
  return { start, end }
}

export function getWeekRange(date: Date): { start: Date; end: Date } {
  const day = date.getDay()
  const diffToMonday = day === 0 ? -6 : 1 - day
  const start = new Date(date)
  start.setDate(date.getDate() + diffToMonday)
  start.setHours(0, 0, 0, 0)
  const end = new Date(start)
  end.setDate(start.getDate() + 6)
  end.setHours(23, 59, 59, 999)
  return { start, end }
}
