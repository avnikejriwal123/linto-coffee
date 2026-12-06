import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { img } from '../data/site'
import { Photo, Reveal, SectionHead } from '../components/ui'

const tiles = [
  { label: 'Coffee', to: '/gallery', src: img('espresso.webp'), w: 1191, h: 1454, alt: 'Espresso being pulled into a glass measuring cup', cls: 'col-span-2 row-span-2', pos: 'object-[50%_55%]' },
  { label: 'Iced coffees', to: '/gallery', src: img('pineapple-cold-coffee.webp'), w: 395, h: 474, alt: 'Layered iced coffee garnished with a pineapple wedge', cls: '', pos: '' },
  { label: 'All-day breakfast', to: '/menu#breakfast', src: img('breakfast-platter.webp'), w: 395, h: 484, alt: 'Breakfast platter with toast, potato wedges, sausages and scrambled egg', cls: 'lg:row-span-2', pos: '' },
  { label: 'Sandwiches', to: '/menu#sandwiches', src: img('croissant-sandwich.webp'), w: 395, h: 484, alt: 'Croissant sandwich with fresh vegetables and fries', cls: '', pos: '' },
  { label: 'Burgers', to: '/menu#burgers', src: img('burger.webp'), w: 755, h: 780, alt: 'Chicken burger with fried egg, fries and slaw', cls: 'col-span-2', pos: 'object-[50%_55%]' },
]

export default function Categories() {
  return (
    <section className="bg-soft py-24 sm:py-32">
      <div className="wrap">
        <Reveal><SectionHead eyebrow="At the table" title={<span className="text-5xl sm:text-6xl">What we <em className="text-terracotta">serve</em></span>} /></Reveal>
        <ul className="mt-14 grid auto-rows-[190px] grid-cols-2 gap-3 sm:auto-rows-[240px] sm:gap-4 lg:grid-cols-4">
          {tiles.map((t) => (
            <li key={t.label} className={t.cls}>
              <Link to={t.to} className="group relative block h-full overflow-hidden">
                <Photo src={t.src} w={t.w} h={t.h} alt={t.alt} className="h-full w-full" imgClassName={t.pos} sizes="(min-width:1024px) 50vw, 100vw" />
                <span className="absolute bottom-0 left-0 flex items-center gap-3 bg-soft px-4 py-3 font-display text-lg font-light text-chestnut transition-colors group-hover:bg-terracotta group-hover:text-soft sm:text-2xl">
                  {t.label}
                  <ArrowUpRight size={18} aria-hidden className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </span>
              </Link>
            </li>
          ))}
          <li className="col-span-2">
            <Link to="/menu" className="group relative flex h-full flex-col justify-end overflow-hidden bg-chestnut p-6 text-soft transition-colors hover:bg-clay sm:p-9">
              <div className="lattice absolute inset-x-0 top-0" aria-hidden />
              <span className="font-display text-3xl font-light italic leading-tight sm:text-5xl">Mains, noodles, salads &amp; starters</span>
              <span className="mt-4 flex items-center gap-2 text-sm font-semibold text-glow">See the full menu <ArrowUpRight size={16} aria-hidden /></span>
            </Link>
          </li>
        </ul>
      </div>
    </section>
  )
}
