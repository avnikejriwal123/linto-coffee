import { useEffect, useMemo } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { menu } from '../data/menu'
import { site } from '../data/site'
import { ButtonLink, DietLegend, DietMark, Photo, rupee, usePageMeta } from '../components/ui'

export default function Menu() {
  usePageMeta('Menu — Linto Coffe', 'The Linto Coffe menu: mains, rice and noodles, salads, starters, all-day breakfast, sandwiches and burgers, with prices.')
  const { hash } = useLocation()
  const navigate = useNavigate()
  const activeId = menu.find((c) => `#${c.id}` === hash)?.id ?? menu[0].id
  const cat = menu.find((c) => c.id === activeId)!

  const groups = useMemo(() => {
    const map = new Map<string, typeof cat.items>()
    cat.items.forEach((i) => {
      const k = i.group ?? ''
      map.set(k, [...(map.get(k) ?? []), i])
    })
    return [...map.entries()]
  }, [cat])

  useEffect(() => {
    // keep the active tab in view in the horizontal scroller
    document.getElementById(`tab-${activeId}`)?.scrollIntoView({ block: 'nearest', inline: 'center' })
  }, [activeId])

  const choose = (id: string) => navigate({ hash: id }, { replace: true, preventScrollReset: true })

  return (
    <>
      <section className="bg-soft">
        <div className="wrap flex flex-col justify-between gap-8 py-14 sm:py-20 md:flex-row md:items-end">
          <div>
            <p className="eyebrow">The menu</p>
            <h1 className="h-display mt-3 text-5xl sm:text-6xl">What’s on the table</h1>
            <p className="mt-5 max-w-lg text-coffee/80">Choose a category below. To have it brought to you, order online.</p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <ButtonLink href={site.zomato}>Order on Zomato</ButtonLink>
            <ButtonLink href={site.swiggy} variant="line">Order on Swiggy</ButtonLink>
          </div>
        </div>
      </section>

      <div className="sticky top-16 z-30 border-y border-sand bg-cream/95 backdrop-blur sm:top-20">
        <div className="wrap">
          <div role="group" aria-label="Menu categories" className="no-scrollbar -mx-5 flex gap-1 overflow-x-auto px-5 sm:mx-0 sm:px-0">
            {menu.map((c) => {
              const on = c.id === activeId
              return (
                <button
                  key={c.id}
                  id={`tab-${c.id}`}
                  type="button"
                  aria-pressed={on}
                  onClick={() => choose(c.id)}
                  className={`relative shrink-0 whitespace-nowrap px-4 py-4 text-sm font-semibold tracking-wide transition-colors ${on ? 'text-terracotta after:absolute after:inset-x-4 after:bottom-0 after:h-0.5 after:bg-terracotta' : 'text-coffee hover:text-terracotta'}`}
                >
                  {c.name}
                </button>
              )
            })}
          </div>
        </div>
      </div>

      <section className="wrap py-14 sm:py-20" aria-labelledby="cat-title">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-44">
              <h2 id="cat-title" className="h-display text-4xl sm:text-5xl">{cat.name}</h2>
              <p className="mt-3 text-coffee/80">{cat.blurb}</p>
              <p className="mt-2 text-sm text-coffee/60">{cat.items.length} dishes</p>
              {cat.image ? (
                <Photo src={cat.image.src} w={cat.image.w} h={cat.image.h} alt={cat.image.alt} className="mt-8 hidden aspect-[4/5] max-w-xs lg:block" sizes="320px" />
              ) : (
                <div className="lattice mt-8 hidden max-w-xs lg:block" aria-hidden />
              )}
            </div>
          </div>

          <div className="lg:col-span-8">
            <div className="mb-6"><DietLegend /></div>
            {groups.map(([g, items]) => (
              <div key={g || 'all'} className="mb-10 last:mb-0">
                {g && <h3 className="mb-2 font-sans text-xs font-semibold uppercase tracking-[0.18em] text-terracotta">{g}</h3>}
                <ul className="border-t border-chestnut md:columns-2 md:gap-x-10">
                  {items.map((it) => (
                    <li key={it.name} className="break-inside-avoid border-b border-sand py-4">
                      <div className="flex items-start gap-3">
                        <span className="mt-1"><DietMark diet={it.diet} /></span>
                        <span className="min-w-0 flex-1 font-display text-lg leading-snug text-chestnut">{it.name}</span>
                        <span className="tabular shrink-0 text-base font-semibold">{rupee(it.price)}</span>
                      </div>
                      {it.desc && <p className="mt-1 pl-7 text-sm leading-relaxed text-coffee/75">{it.desc}</p>}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-soft py-14">
        <div className="wrap grid gap-8 md:grid-cols-12">
          <div className="md:col-span-8">
            <h2 className="font-display text-2xl font-normal">About these prices</h2>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-coffee/80">
              This is a snapshot of the dishes and prices shown on Zomato (and cross-checked on Swiggy where possible) on {site.menuCheckedOn}. Prices may change and not every dish is available at every hour, so the ordering apps show the current menu. Coffee and other drinks, pasta, pizza and desserts are not listed here yet; ask on WhatsApp or look on the apps.
            </p>
          </div>
          <div className="flex flex-col gap-3 md:col-span-4">
            <ButtonLink href={site.zomato}>Order on Zomato</ButtonLink>
            <ButtonLink href={site.swiggy} variant="line">Order on Swiggy</ButtonLink>
            <ButtonLink href={site.whatsapp} variant="line">Ask on WhatsApp</ButtonLink>
          </div>
        </div>
      </section>
    </>
  )
}
