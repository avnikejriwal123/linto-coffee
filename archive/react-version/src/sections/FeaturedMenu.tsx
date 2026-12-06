import { featuredItems } from '../data/menu'
import { site } from '../data/site'
import { ButtonLink, DietLegend, DietMark, Reveal, rupee } from '../components/ui'

export default function FeaturedMenu() {
  return (
    <section className="bg-coffee py-24 text-soft sm:py-32">
      <div className="wrap grid gap-14 lg:grid-cols-12 lg:gap-20">
        <Reveal className="lg:col-span-4">
          <p className="eyebrow !text-glow">From the menu</p>
          <h2 className="h-display mt-3 text-5xl !text-soft sm:text-6xl">A few to <em className="text-glow">start with</em></h2>
          <p className="mt-6 text-sm leading-relaxed text-sand">
            Prices as listed on Zomato and Swiggy on {site.menuCheckedOn}. The ordering apps always show the current menu.
          </p>
          <div className="mt-6 text-sand [&_*]:!text-sand"><DietLegend /></div>
          <div className="mt-9"><ButtonLink to="/menu" variant="cream">See the full menu</ButtonLink></div>
        </Reveal>
        <Reveal className="lg:col-span-8" delay={1}>
          <ul className="border-t border-glow/60">
            {featuredItems.map((it) => (
              <li key={it.name} className="group flex items-start gap-4 border-b border-soft/15 py-6 transition-colors hover:bg-soft/[0.04] sm:py-7">
                <span className="mt-3"><DietMark diet={it.diet} /></span>
                <div className="min-w-0 flex-1">
                  <h3 className="font-display text-2xl font-light !text-soft sm:text-3xl">{it.name}</h3>
                  {it.desc && <p className="mt-1.5 max-w-xl text-sm leading-relaxed text-sand">{it.desc}</p>}
                </div>
                <span className="tabular font-display text-3xl font-light italic text-glow sm:text-4xl">{rupee(it.price)}</span>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  )
}
