import { MapPin, MessageCircle } from 'lucide-react'
import { Facebook, Instagram } from '../components/icons'
import { site } from '../data/site'
import { eventsEnquiryLink } from '../utils/reservation'
import ReservationForm from '../sections/ReservationForm'
import { ButtonLink, Ext, usePageMeta } from '../components/ui'

export default function Contact() {
  usePageMeta('Visit & Reserve — Linto Coffe', 'Find Linto Coffe in JP Nagar, Bengaluru, get directions, or send a table request on WhatsApp.')
  return (
    <>
      <section className="bg-soft">
        <div className="wrap py-14 sm:py-20">
          <p className="eyebrow">Contact</p>
          <h1 className="h-display mt-3 text-5xl sm:text-6xl">Visit us</h1>
        </div>
      </section>

      <section className="wrap grid gap-14 py-16 sm:py-24 lg:grid-cols-12 lg:gap-20">
        <div id="reserve" className="scroll-mt-28 lg:col-span-6">
          <h2 className="h-display text-4xl sm:text-5xl">Reserve a table</h2>
          <p className="mb-8 mt-4 max-w-md text-coffee/80">Tell us when you’d like to come. We’ll get your request on WhatsApp and reply to confirm.</p>
          <ReservationForm />
        </div>

        <div className="lg:col-span-6">
          <h2 className="h-display text-4xl sm:text-5xl">Find us</h2>
          <address className="mt-6 flex gap-3 text-lg not-italic leading-relaxed">
            <MapPin className="mt-1 shrink-0 text-terracotta" size={20} aria-hidden />
            <span>{site.addressLines.map((l) => <span key={l} className="block">{l}</span>)}</span>
          </address>
          <div className="mt-6"><ButtonLink href={site.directions}>Get directions</ButtonLink></div>
          <div className="mt-8 aspect-[4/3] overflow-hidden border border-sand bg-sand">
            <iframe title="Map showing the location of Linto Coffe in JP Nagar, Bengaluru" src={site.mapEmbed} loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="h-full w-full border-0" />
          </div>

          <h3 className="mt-12 font-display text-2xl font-normal">Message or follow us</h3>
          <ul className="mt-4 space-y-3">
            <li><Ext href={site.whatsapp} className="link-u inline-flex items-center gap-2"><MessageCircle size={18} aria-hidden />WhatsApp {site.whatsappDisplay}<span className="sr-only"> (opens in a new tab)</span></Ext></li>
            <li><Ext href={site.instagram} className="link-u inline-flex items-center gap-2"><Instagram size={18} aria-hidden />Instagram @lintocoffe<span className="sr-only"> (opens in a new tab)</span></Ext></li>
            <li><Ext href={site.facebook} className="link-u inline-flex items-center gap-2"><Facebook size={18} aria-hidden />Facebook<span className="sr-only"> (opens in a new tab)</span></Ext></li>
          </ul>
          <p className="mt-6 max-w-md text-sm text-coffee/75">For today’s opening hours, message us on WhatsApp.</p>
        </div>
      </section>

      <section id="events" className="scroll-mt-28 bg-clay py-16 text-soft sm:py-24">
        <div className="wrap grid items-center gap-8 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <p className="eyebrow !text-sand">Events &amp; groups</p>
            <h2 className="h-display mt-3 text-4xl !text-soft sm:text-5xl">Planning something bigger?</h2>
            <p className="mt-5 max-w-xl text-sand">For private events, group gatherings or corporate bookings, send us a message and we’ll talk it through.</p>
          </div>
          <div className="lg:col-span-4 lg:text-right">
            <ButtonLink href={eventsEnquiryLink()} variant="light">Enquire on WhatsApp</ButtonLink>
          </div>
        </div>
      </section>
    </>
  )
}
