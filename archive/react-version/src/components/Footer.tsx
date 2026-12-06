import { Link } from 'react-router-dom'
import { MessageCircle } from 'lucide-react'
import { Facebook, Instagram } from './icons'
import { img, nav, site } from '../data/site'
import { Ext } from './ui'

export default function Footer() {
  return (
    <footer className="bg-coffee text-sand">
      <div className="lattice" aria-hidden />
      <div className="wrap grid gap-12 py-16 md:grid-cols-12">
        <div className="md:col-span-4">
          <img src={img('logo-192.png')} alt="Linto Coffe logo" width={96} height={96} loading="lazy" className="h-20 w-20 rounded-full" />
          <p className="mt-6 max-w-xs font-display text-2xl font-light leading-snug text-soft">Warm light, good coffee, and time well spent.</p>
        </div>

        <nav aria-label="Footer" className="md:col-span-2">
          <h2 className="eyebrow !text-sand">Explore</h2>
          <ul className="mt-4 space-y-3 text-sm">
            {nav.map((n) => (
              <li key={n.to}><Link to={n.to} className="hover:text-soft">{n.label}</Link></li>
            ))}
            <li><Link to="/contact#reserve" className="hover:text-soft">Reserve a table</Link></li>
          </ul>
        </nav>

        <div className="md:col-span-3">
          <h2 className="eyebrow !text-sand">Visit</h2>
          <address className="mt-4 text-sm not-italic leading-relaxed">
            {site.addressLines.map((l) => <span key={l} className="block">{l}</span>)}
          </address>
          <p className="mt-4 text-sm">WhatsApp: <Ext href={site.whatsapp} className="underline underline-offset-4 hover:text-soft">{site.whatsappDisplay}</Ext></p>
          <p className="mt-3 text-sm"><Ext href={site.directions} className="underline underline-offset-4 hover:text-soft">Get directions<span className="sr-only"> (opens in a new tab)</span></Ext></p>
        </div>

        <div className="md:col-span-3">
          <h2 className="eyebrow !text-sand">Order &amp; follow</h2>
          <ul className="mt-4 space-y-3 text-sm">
            <li><Ext href={site.zomato} className="hover:text-soft">Order on Zomato<span className="sr-only"> (opens in a new tab)</span></Ext></li>
            <li><Ext href={site.swiggy} className="hover:text-soft">Order on Swiggy<span className="sr-only"> (opens in a new tab)</span></Ext></li>
          </ul>
          <div className="mt-6 flex gap-3">
            {[
              { href: site.instagram, label: 'Instagram', Icon: Instagram },
              { href: site.facebook, label: 'Facebook', Icon: Facebook },
              { href: site.whatsapp, label: 'WhatsApp', Icon: MessageCircle },
            ].map(({ href, label, Icon }) => (
              <Ext key={label} href={href} className="flex h-11 w-11 items-center justify-center border border-sand/40 hover:border-soft hover:text-soft">
                <Icon size={18} aria-hidden />
                <span className="sr-only">{label} (opens in a new tab)</span>
              </Ext>
            ))}
          </div>
        </div>
      </div>
      <div className="border-t border-sand/20">
        <div className="wrap flex flex-col gap-2 py-6 text-xs text-sand/80 sm:flex-row sm:justify-between">
          <p>© {new Date().getFullYear()} Linto Coffe, JP Nagar, Bengaluru.</p>
          <p>Website built as a student project with the owner's permission. Not yet reviewed by the owner.</p>
        </div>
      </div>
    </footer>
  )
}
