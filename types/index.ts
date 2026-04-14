export interface LibraryEvent {
  id: string
  title: string
  start: Date
  end?: Date
  allDay: boolean
  location?: string
  description?: string
  ageGroup?: string
  price?: string
  registrationUrl?: string
  category?: string
}

export type LayoutType =
  | "leaflet"
  | "poster-a4"
  | "poster-a3"
  | "poster-a2"
  | "poster-a1"
  | "poster-a0"

export type PeriodType = "monthly" | "weekly"

export type PosterSize = "a4" | "a3" | "a2" | "a1" | "a0"
