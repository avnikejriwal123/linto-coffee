import { useState, type FormEvent } from 'react'
import { MessageCircle } from 'lucide-react'
import { Ext } from '../components/ui'
import { reservationLink, todayISO, validateReservation, type ReservationErrors, type ReservationInput } from '../utils/reservation'

const empty: ReservationInput = { name: '', phone: '', date: '', time: '', guests: '2', message: '' }

function Field({ id, label, error, hint, children }: { id: string; label: string; error?: string; hint?: string; children: React.ReactNode }) {
  return (
    <div>
      <label htmlFor={id} className="mb-2 block text-sm font-semibold text-chestnut">{label}</label>
      {children}
      {hint && !error && <p id={`${id}-hint`} className="mt-1.5 text-xs text-coffee/70">{hint}</p>}
      {error && <p id={`${id}-err`} role="alert" className="mt-1.5 text-sm font-medium text-[#A32117]">{error}</p>}
    </div>
  )
}

const input = (err?: string) =>
  `block min-h-[48px] w-full border bg-soft px-4 py-3 text-base text-coffee placeholder:text-coffee/40 ${err ? 'border-[#A32117]' : 'border-sand focus:border-terracotta'}`

export default function ReservationForm() {
  const [v, setV] = useState<ReservationInput>(empty)
  const [errors, setErrors] = useState<ReservationErrors>({})
  const [sentLink, setSentLink] = useState<string | null>(null)

  const set = (k: keyof ReservationInput) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setV((p) => ({ ...p, [k]: e.target.value }))
    if (errors[k]) setErrors((p) => ({ ...p, [k]: undefined }))
  }

  const aria = (k: keyof ReservationInput, hint = false) => ({
    'aria-invalid': errors[k] ? true : undefined,
    'aria-describedby': errors[k] ? `${k}-err` : hint ? `${k}-hint` : undefined,
  })

  const onSubmit = (e: FormEvent) => {
    e.preventDefault()
    const errs = validateReservation(v)
    setErrors(errs)
    const first = (Object.keys(errs) as (keyof ReservationInput)[])[0]
    if (first) {
      document.getElementById(first)?.focus()
      setSentLink(null)
      return
    }
    const link = reservationLink(v)
    setSentLink(link)
    window.open(link, '_blank', 'noopener,noreferrer')
  }

  return (
    <form onSubmit={onSubmit} noValidate className="grid gap-5 sm:grid-cols-2" aria-describedby="reserve-note">
      <div className="sm:col-span-2">
        <Field id="name" label="Your name" error={errors.name}>
          <input id="name" name="name" autoComplete="name" value={v.name} onChange={set('name')} className={input(errors.name)} {...aria('name')} />
        </Field>
      </div>
      <div className="sm:col-span-2">
        <Field id="phone" label="Mobile number" error={errors.phone} hint="10-digit Indian mobile, with or without +91.">
          <input id="phone" name="phone" type="tel" inputMode="tel" autoComplete="tel" placeholder="98765 43210" value={v.phone} onChange={set('phone')} className={input(errors.phone)} {...aria('phone', true)} />
        </Field>
      </div>
      <Field id="date" label="Date" error={errors.date}>
        <input id="date" name="date" type="date" min={todayISO()} value={v.date} onChange={set('date')} className={input(errors.date)} {...aria('date')} />
      </Field>
      <Field id="time" label="Preferred time" error={errors.time}>
        <input id="time" name="time" type="time" value={v.time} onChange={set('time')} className={input(errors.time)} {...aria('time')} />
      </Field>
      <div className="sm:col-span-2">
        <Field id="guests" label="Number of guests" error={errors.guests}>
          <input id="guests" name="guests" type="number" inputMode="numeric" min={1} max={20} value={v.guests} onChange={set('guests')} className={input(errors.guests)} {...aria('guests')} />
        </Field>
      </div>
      <div className="sm:col-span-2">
        <Field id="message" label="Anything we should know? (optional)" error={errors.message}>
          <textarea id="message" name="message" rows={3} value={v.message} onChange={set('message')} className={input(errors.message)} {...aria('message')} />
        </Field>
      </div>

      <div className="sm:col-span-2">
        <button type="submit" className="btn btn-solid w-full sm:w-auto">
          <MessageCircle size={18} aria-hidden /> Send request on WhatsApp
        </button>
        <p id="reserve-note" className="mt-4 max-w-md text-sm leading-relaxed text-coffee/80">
          This sends a <strong>request</strong>, not a confirmed booking. A table is only held once the café replies to you on WhatsApp.
        </p>
        {sentLink && (
          <p role="status" className="mt-4 border-l-2 border-terracotta bg-soft p-4 text-sm leading-relaxed">
            WhatsApp should now be open with your message ready to send. Nothing is booked until you press send and the café replies.{' '}
            <Ext href={sentLink} className="link-u font-semibold">Didn’t open? Tap here<span className="sr-only"> (opens in a new tab)</span></Ext>
          </p>
        )}
      </div>
    </form>
  )
}
