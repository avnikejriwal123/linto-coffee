import { Link } from 'react-router-dom'
import { MapPin, MessageCircle } from 'lucide-react'
import { Facebook, Instagram } from '../components/icons'
import { site } from '../data/site'
import { ButtonLink, Ext, Reveal, SectionHead } from '../components/ui'

export default function Visit() {
  return (
    <section aria-labelledby="visit-title" className="bg-cream">
      <div className="lattice" aria-hidden />
      <div className="wrap grid gap-12 py-20 sm:py-28 lg:grid-cols-2 lg:gap-20">
        <Reveal>
          <SectionHead eyebrow="Find us" title={<span id="visit-title">Come by.</span>} />
          <address className="mt-8 flex gap-3 text-lg not-italic leading-relaxed">
            <MapPin className="mt-1 shrink-0 text-terracotta" size={20} aria-hidden />
            <span>
              {site.addressLines.map((l) => <span key={l} className="block">{l}</span>)}
            </span>
          </address>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href={site.directions}>Get directions</ButtonLink>
            <ButtonLink to="/contact#reserve" variant="line">Reserve a table</ButtonLink>
          </div>
          <ul className="mt-10 space-y-3 text-sm">
            <li><Ext href={site.whatsapp} className="link-u inline-flex items-center gap-2"><MessageCircle size={16} aria-hidden />WhatsApp {site.whatsappDisplay}<span className="sr-only"> (opens in a new tab)</span></Ext></li>
            <li><Ext href={site.instagram} className="link-u inline-flex items-center gap-2"><Instagram size={16} aria-hidden />@lintocoffe on Instagram<span className="sr-only"> (opens in a new tab)</span></Ext></li>
            <li><Ext href={site.facebook} className="link-u inline-flex items-center gap-2"><Facebook size={16} aria-hidden />Linto Coffe on Facebook<span className="sr-only"> (opens in a new tab)</span></Ext></li>
          </ul>
          <p className="mt-8 max-w-sm text-sm text-coffee/70">
            For today’s opening hours, message us on WhatsApp, or see <Link to="/contact" className="link-u">the contact page</Link>.
          </p>
        </Reveal>
        <Reveal delay={1}>
          <div className="aspect-[4/3] w-full overflow-hidden border border-sand bg-sand lg:aspect-auto lg:h-full lg:min-h-[420px]">
            <iframe title="Map showing the location of Linto Coffe in JP Nagar, Bengaluru" src={site.mapEmbed} loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="h-full w-full border-0" />
          </div>
        </Reveal>
      </div>
    </section>
  )
}
