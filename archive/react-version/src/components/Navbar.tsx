import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import { img, nav } from '../data/site'
import { useLockBody } from '../hooks/useLockBody'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const loc = useLocation()
  const btn = useRef<HTMLButtonElement>(null)
  useLockBody(open)

  useEffect(() => setOpen(false), [loc.pathname])
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 8)
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false)
        btn.current?.focus()
      }
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open])

  const link = ({ isActive }: { isActive: boolean }) =>
    `relative py-2 text-sm font-medium tracking-wide transition-colors ${isActive ? 'text-terracotta' : 'text-coffee hover:text-terracotta'} ${
      isActive ? 'after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:bg-terracotta' : ''
    }`

  return (
    <>
    <header className={`sticky top-0 z-40 border-b transition-colors ${scrolled || open ? 'border-sand bg-cream/95 backdrop-blur' : 'border-transparent bg-cream'}`}>
      <div className="wrap flex h-16 items-center justify-between sm:h-20">
        <Link to="/" aria-label="Linto Coffe — home" className="flex items-center gap-3">
          <img src={img('logo-192.png')} alt="" width={48} height={48} className="h-11 w-11 rounded-full ring-1 ring-sand sm:h-12 sm:w-12" />
          <span className="hidden font-display text-xl font-light text-chestnut sm:block">Linto Coffe</span>
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-8 lg:flex">
          {nav.map((n) => (
            <NavLink key={n.to} to={n.to} end={n.to === '/'} className={link}>{n.label}</NavLink>
          ))}
          <Link to="/contact#reserve" className="btn btn-solid !min-h-[44px] !px-5">Reserve a table</Link>
        </nav>

        <button
          ref={btn}
          type="button"
          className="-mr-2 flex h-12 w-12 items-center justify-center text-chestnut lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen((o) => !o)}
        >
          {open ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>

    </header>
      {open && (
        <nav id="mobile-nav" aria-label="Mobile" className="fixed inset-x-0 bottom-0 top-16 z-40 overflow-y-auto bg-cream lg:hidden">
          <ul className="wrap flex flex-col py-6">
            {nav.map((n) => (
              <li key={n.to} className="border-b border-sand">
                <NavLink to={n.to} end={n.to === '/'} className={({ isActive }) => `block py-4 font-display text-3xl font-light ${isActive ? 'text-terracotta' : 'text-chestnut'}`}>
                  {n.label}
                </NavLink>
              </li>
            ))}
            <li className="pt-8">
              <Link to="/contact#reserve" className="btn btn-solid w-full">Reserve a table</Link>
            </li>
          </ul>
        </nav>
      )}
    </>
  )
}
