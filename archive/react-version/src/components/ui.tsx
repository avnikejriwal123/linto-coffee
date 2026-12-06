import { useEffect, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { useReveal } from '../hooks/useReveal'
import type { Diet } from '../data/menu'

export function Reveal({ children, className = '', delay = 0 }: { children: ReactNode; className?: string; delay?: 0 | 1 | 2 | 3 }) {
  const ref = useReveal<HTMLDivElement>()
  return (
    <div ref={ref} className={`reveal ${className}`} data-delay={delay || undefined}>
      {children}
    </div>
  )
}

interface PhotoProps {
  src: string
  alt: string
  w: number
  h: number
  className?: string
  imgClassName?: string
  eager?: boolean
  sizes?: string
}

/** Image with intrinsic dimensions (no layout shift) and lazy loading by default. */
export function Photo({ src, alt, w, h, className = '', imgClassName = '', eager, sizes }: PhotoProps) {
  return (
    <div className={`zoom-img overflow-hidden bg-sand ${className}`}>
      <img
        src={src}
        alt={alt}
        width={w}
        height={h}
        sizes={sizes}
        srcSet={w >= 1100 && src.endsWith('.webp') ? `${src.replace('.webp', '-640.webp')} 640w, ${src} ${w}w` : undefined}
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
        {...(eager ? { fetchPriority: 'high' as const } : {})}
        className={`h-full w-full object-cover ${imgClassName}`}
      />
    </div>
  )
}

export function Ext({ href, children, className = '' }: { href: string; children: ReactNode; className?: string }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
      {children}
    </a>
  )
}

export function ButtonLink({ to, href, variant = 'solid', children, className = '' }: { to?: string; href?: string; variant?: 'solid' | 'line' | 'light' | 'cream'; children: ReactNode; className?: string }) {
  const cls = `btn btn-${variant} ${className}`
  if (to) return <Link to={to} className={cls}>{children}</Link>
  return <Ext href={href!} className={cls}>{children}<span className="sr-only"> (opens in a new tab)</span></Ext>
}

export function SectionHead({ eyebrow, title, children, light }: { eyebrow?: string; title: ReactNode; children?: ReactNode; light?: boolean }) {
  return (
    <div className="max-w-2xl">
      {eyebrow && <p className={`eyebrow ${light ? '!text-sand' : ''}`}>{eyebrow}</p>}
      <h2 className={`h-display mt-3 text-4xl sm:text-5xl ${light ? '!text-soft' : ''}`}>{title}</h2>
      {children && <p className={`mt-5 text-base leading-relaxed sm:text-lg ${light ? 'text-sand' : 'text-coffee/80'}`}>{children}</p>}
    </div>
  )
}

const dietMeta: Record<Diet, { label: string; color: string; shape: 'dot' | 'tri' }> = {
  veg: { label: 'Vegetarian', color: '#2F7A3E', shape: 'dot' },
  egg: { label: 'Contains egg', color: '#C58B16', shape: 'dot' },
  nonveg: { label: 'Non-vegetarian', color: '#B3261E', shape: 'tri' },
}

export function DietMark({ diet }: { diet?: Diet }) {
  if (!diet) return <span className="inline-block h-4 w-4 shrink-0" aria-hidden />
  const m = dietMeta[diet]
  return (
    <span className="inline-flex h-4 w-4 shrink-0 items-center justify-center border bg-soft" style={{ borderColor: m.color }} role="img" aria-label={m.label} title={m.label}>
      {m.shape === 'dot' ? (
        <span className="h-2 w-2 rounded-full" style={{ background: m.color }} />
      ) : (
        <span style={{ borderLeft: '4px solid transparent', borderRight: '4px solid transparent', borderBottom: `7px solid ${m.color}` }} />
      )}
    </span>
  )
}

export function DietLegend() {
  return (
    <ul className="flex flex-wrap gap-x-5 gap-y-2 text-xs text-coffee/80">
      {(Object.keys(dietMeta) as Diet[]).map((d) => (
        <li key={d} className="flex items-center gap-2"><DietMark diet={d} />{dietMeta[d].label}</li>
      ))}
    </ul>
  )
}

export function usePageMeta(title: string, description?: string) {
  useEffect(() => {
    document.title = title
    if (description) document.querySelector('meta[name="description"]')?.setAttribute('content', description)
  }, [title, description])
}

export const rupee = (n: number) => `₹${n}`
