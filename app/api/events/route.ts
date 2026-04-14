import { NextRequest, NextResponse } from "next/server"
import { getServerSession } from "next-auth"
import { authOptions } from "@/lib/auth"
import { getCalendarEvents } from "@/lib/calendar"
import { transformEvents } from "@/lib/events"

export async function GET(req: NextRequest) {
  const session = await getServerSession(authOptions)
  if (!session?.accessToken) {
    return NextResponse.json({ error: "Ikke innlogget" }, { status: 401 })
  }

  const { searchParams } = new URL(req.url)
  const start = searchParams.get("start")
  const end = searchParams.get("end")
  const calendarId = searchParams.get("calendarId") || "primary"

  if (!start || !end) {
    return NextResponse.json(
      { error: "Mangler start eller end parameter" },
      { status: 400 }
    )
  }

  try {
    const raw = await getCalendarEvents(
      session.accessToken,
      new Date(start),
      new Date(end),
      calendarId
    )
    const events = transformEvents(raw)

    // Serialize dates as ISO strings for JSON transport
    const serialized = events.map((e) => ({
      ...e,
      start: e.start.toISOString(),
      end: e.end?.toISOString() ?? null,
    }))

    return NextResponse.json(serialized)
  } catch (err) {
    console.error("Klarte ikke hente kalender-hendelser:", err)
    return NextResponse.json(
      { error: "Klarte ikke hente hendelser fra Google Kalender" },
      { status: 500 }
    )
  }
}
