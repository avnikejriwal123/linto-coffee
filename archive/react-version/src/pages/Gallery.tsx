import { useState } from 'react'
import { gallery, galleryCategories, type GalleryCategory } from '../data/gallery'
import Lightbox from '../components/Lightbox'
import { ButtonLink, Reveal, usePageMeta } from '../components/ui'

export default function Gallery() {
  usePageMeta('Gallery — Linto Coffe', 'Photographs of the room, the coffee and the food at Linto Coffe, JP Nagar, Bengaluru.')
  const [filter, setFilter] = useState<'All' | GalleryCategory>('All')
  const [open, setOpen] = useState<number | null>(null)
  const items = filter === 'All' ? gallery : gallery.filter((g) => g.category === filter)

  return (
    <>
      <section className="wrap py-14 sm:py-20">
        <p className="eyebrow">Gallery</p>
        <h1 className="h-display mt-3 text-5xl sm:text-6xl">The room, the cups, the plates</h1>
        <div role="group" aria-label="Filter photos" className="mt-10 flex flex-wrap gap-2">
          {galleryCategories.map((c) => (
            <button
              key={c}
              type="button"
              aria-pressed={filter === c}
              onClick={() => setFilter(c)}
              className={`min-h-[44px] border px-5 text-sm font-semibold transition-colors ${filter === c ? 'border-terracotta bg-terracotta text-soft' : 'border-chestnut/40 text-chestnut hover:border-terracotta hover:text-terracotta'}`}
            >
              {c}
            </button>
          ))}
        </div>
      </section>

      <section className="wrap pb-20 sm:pb-28" aria-label="Photographs">
        <ul className="columns-2 gap-3 sm:gap-4 lg:columns-3">
          {items.map((g, i) => (
            <li key={g.src} className="mb-3 break-inside-avoid sm:mb-4">
              <Reveal>
                <button type="button" onClick={() => setOpen(i)} className="zoom-img group relative block w-full overflow-hidden bg-sand text-left" aria-label={`View larger: ${g.caption}`}>
                  <img src={g.src} alt={g.alt} width={g.w} height={g.h} loading="lazy" decoding="async" className="block h-auto w-full" />
                  <span className="pointer-events-none absolute inset-x-0 bottom-0 translate-y-full bg-coffee/90 px-4 py-3 text-sm text-soft transition-transform duration-300 group-hover:translate-y-0 group-focus-visible:translate-y-0">{g.caption}</span>
                </button>
              </Reveal>
            </li>
          ))}
        </ul>
        <p className="mt-10 text-sm text-coffee/70">Photographs supplied for this project. More to come.</p>
      </section>

      <section className="bg-soft py-16">
        <div className="wrap flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
          <p className="font-display text-3xl font-light text-chestnut">Seen enough? Come and sit down.</p>
          <ButtonLink to="/contact#reserve">Reserve a table</ButtonLink>
        </div>
      </section>

      {open !== null && <Lightbox items={items} index={open} onClose={() => setOpen(null)} onIndex={setOpen} />}
    </>
  )
}
