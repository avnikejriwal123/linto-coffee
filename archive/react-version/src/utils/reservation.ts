import { whatsappLink } from '../data/site'

export interface ReservationInput {
  name: string
  phone: string
  date: string // yyyy-mm-dd
  time: string // HH:mm
  guests: string
  message: string
}

export type ReservationErrors = Partial<Record<keyof ReservationInput, string>>

export function todayISO(now = new Date()) {
  const m = String(now.getMonth() + 1).padStart(2, '0')
  const d = String(now.getDate()).padStart(2, '0')
  return `${now.getFullYear()}-${m}-${d}`
}

/** Accepts 10-digit Indian mobiles, optionally prefixed with +91 / 91 / 0. */
export function normalisePhone(raw: string): string | null {
  const digits = raw.replace(/[\s\-().]/g, '')
  const m = digits.match(/^(?:\+?91|0)?([6-9]\d{9})$/)
  return m ? m[1] : null
}

export function validateReservation(v: ReservationInput, now = new Date()): ReservationErrors {
  const errors: ReservationErrors = {}
  if (v.name.trim().length < 2) errors.name = 'Please enter your name.'
  if (!normalisePhone(v.phone)) errors.phone = 'Enter a 10-digit Indian mobile number, e.g. 98765 43210.'
  if (!v.date) errors.date = 'Please choose a date.'
  else if (v.date < todayISO(now)) errors.date = 'Please choose today or a future date.'
  if (!v.time) errors.time = 'Please choose a preferred time.'
  const g = Number(v.guests)
  if (!v.guests) errors.guests = 'Please enter the number of guests.'
  else if (!Number.isInteger(g) || g < 1 || g > 20) errors.guests = 'Guests must be between 1 and 20. For larger groups, use the events enquiry.'
  if (v.message.length > 400) errors.message = 'Please keep the note under 400 characters.'
  return errors
}

function formatDate(iso: string) {
  const [y, m, d] = iso.split('-').map(Number)
  return new Date(y, m - 1, d).toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' })
}

function formatTime(hhmm: string) {
  const [h, m] = hhmm.split(':').map(Number)
  const suffix = h >= 12 ? 'pm' : 'am'
  return `${h % 12 || 12}:${String(m).padStart(2, '0')} ${suffix}`
}

export function buildReservationMessage(v: ReservationInput): string {
  const phone = normalisePhone(v.phone) ?? v.phone.trim()
  const lines = [
    'Hello Linto Coffe, I would like to request a table.',
    '',
    `Name: ${v.name.trim()}`,
    `Phone: +91 ${phone}`,
    `Date: ${formatDate(v.date)}`,
    `Preferred time: ${formatTime(v.time)}`,
    `Guests: ${Number(v.guests)}`,
  ]
  if (v.message.trim()) lines.push(`Note: ${v.message.trim()}`)
  lines.push('', 'Sent from the Linto Coffe website. This is a request; please confirm availability. Thank you!')
  return lines.join('\n')
}

export const reservationLink = (v: ReservationInput) => whatsappLink(buildReservationMessage(v))

export const eventsEnquiryLink = () =>
  whatsappLink(
    'Hello Linto Coffe, I would like to enquire about a private event, group gathering or corporate booking.\n\nApproximate date:\nNumber of guests:\nType of event:\n\nSent from the Linto Coffe website.',
  )
