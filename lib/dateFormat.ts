const DAGER = [
  "søndag",
  "mandag",
  "tirsdag",
  "onsdag",
  "torsdag",
  "fredag",
  "lørdag",
]

const MÅNEDER = [
  "januar",
  "februar",
  "mars",
  "april",
  "mai",
  "juni",
  "juli",
  "august",
  "september",
  "oktober",
  "november",
  "desember",
]

export function formatDato(dato: Date): string {
  const d = dato.getDate().toString().padStart(2, "0")
  const m = (dato.getMonth() + 1).toString().padStart(2, "0")
  const y = dato.getFullYear()
  return `${d}.${m}.${y}`
}

export function formatDatoLang(dato: Date): string {
  const dag = DAGER[dato.getDay()]
  const d = dato.getDate()
  const mnd = MÅNEDER[dato.getMonth()]
  return `${dag} ${d}. ${mnd}`
}

export function formatTid(dato: Date): string {
  const h = dato.getHours().toString().padStart(2, "0")
  const m = dato.getMinutes().toString().padStart(2, "0")
  return `${h}:${m}`
}

export function formatTidspunkt(start: Date, slutt?: Date): string {
  if (!slutt) return `kl. ${formatTid(start)}`
  // Don't show end time if it's the same as start
  if (formatTid(start) === formatTid(slutt)) return `kl. ${formatTid(start)}`
  return `kl. ${formatTid(start)}–${formatTid(slutt)}`
}

export function formatMåned(dato: Date): string {
  const mnd = MÅNEDER[dato.getMonth()]
  return `${mnd.charAt(0).toUpperCase()}${mnd.slice(1)} ${dato.getFullYear()}`
}

export function formatUke(start: Date, slutt: Date): string {
  const startStr =
    start.getMonth() === slutt.getMonth()
      ? `${start.getDate()}.`
      : `${start.getDate()}. ${MÅNEDER[start.getMonth()]}`
  return `${startStr} – ${slutt.getDate()}. ${MÅNEDER[slutt.getMonth()]} ${slutt.getFullYear()}`
}
