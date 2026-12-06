import { img } from '../data/site'
import { Photo, Reveal } from '../components/ui'

export default function Ambience() {
  return (
    <section aria-labelledby="ambience-title" className="relative overflow-hidden bg-clay">
      <div className="wrap grid items-end py-16 sm:py-24 lg:grid-cols-12 lg:py-28">
        <Reveal className="lg:col-span-7 lg:col-start-6 lg:row-start-1">
          <Photo src={img('interior.webp')} w={1141} h={1393} alt="Wooden chairs and a round table in front of the terracotta counter, shelves of glassware and the espresso machine" className="aspect-[4/5] w-full lg:aspect-[5/6]" imgClassName="object-[50%_30%]" sizes="(min-width:1024px) 58vw, 100vw" />
        </Reveal>
        <Reveal className="relative z-10 -mt-16 mr-4 lg:col-span-6 lg:col-start-1 lg:row-start-1 lg:mb-16 lg:mt-0 lg:mr-0" delay={1}>
          <div className="bg-soft p-8 sm:p-12">
            <p className="eyebrow">The room</p>
            <h2 id="ambience-title" className="h-display mt-3 text-5xl sm:text-6xl lg:text-7xl">
              Terracotta, rattan, <em className="text-terracotta">amber light.</em>
            </h2>
            <p className="mt-6 max-w-sm text-coffee/80">Pull up a round wooden table by the counter and watch the espresso machine work.</p>
          </div>
        </Reveal>
      </div>
      <div className="lattice" aria-hidden />
    </section>
  )
}
