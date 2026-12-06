import { Link } from 'react-router-dom'
import { gallery } from '../data/gallery'
import { ButtonLink, Reveal, SectionHead } from '../components/ui'

export default function GalleryStrip() {
  const picks = [gallery[3], gallery[4], gallery[7], gallery[8], gallery[9], gallery[6], gallery[1]]
  return (
    <section className="bg-cream py-24 sm:py-32">
      <div className="wrap">
        <Reveal className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <SectionHead eyebrow="Gallery" title={<span className="text-5xl sm:text-6xl">Plates, glasses <em className="text-terracotta">and corners</em></span>} />
          <ButtonLink to="/gallery" variant="line">Open the gallery</ButtonLink>
        </Reveal>
      </div>
      <div
        className="no-scrollbar mt-14 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-2 sm:px-8 lg:px-12"
        role="region"
        aria-label="Photo strip, scroll sideways"
        tabIndex={0}
      >
        {picks.map((g, i) => (
          <Link key={g.src} to="/gallery" aria-label={`${g.caption}: open gallery`} className={`zoom-img group relative block shrink-0 snap-start overflow-hidden bg-sand ${i % 2 ? 'mt-10' : ''}`}>
            <img src={g.src} alt={g.alt} width={g.w} height={g.h} loading="lazy" decoding="async" className="h-72 w-auto object-cover sm:h-[26rem]" />
            <span className="absolute bottom-0 left-0 bg-soft px-3 py-1.5 text-xs font-semibold text-chestnut">{g.caption}</span>
          </Link>
        ))}
      </div>
    </section>
  )
}
