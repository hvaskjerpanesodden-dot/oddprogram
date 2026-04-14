import { google, calendar_v3 } from "googleapis"

export async function getCalendarEvents(
  accessToken: string,
  startDate: Date,
  endDate: Date,
  calendarId = "primary"
): Promise<calendar_v3.Schema$Event[]> {
  const auth = new google.auth.OAuth2(
    process.env.GOOGLE_CLIENT_ID,
    process.env.GOOGLE_CLIENT_SECRET
  )
  auth.setCredentials({ access_token: accessToken })

  const calendar = google.calendar({ version: "v3", auth })

  const response = await calendar.events.list({
    calendarId,
    timeMin: startDate.toISOString(),
    timeMax: endDate.toISOString(),
    singleEvents: true,
    orderBy: "startTime",
    maxResults: 250,
  })

  return response.data.items || []
}

export async function listCalendars(accessToken: string) {
  const auth = new google.auth.OAuth2(
    process.env.GOOGLE_CLIENT_ID,
    process.env.GOOGLE_CLIENT_SECRET
  )
  auth.setCredentials({ access_token: accessToken })

  const calendar = google.calendar({ version: "v3", auth })
  const response = await calendar.calendarList.list()
  return response.data.items || []
}
