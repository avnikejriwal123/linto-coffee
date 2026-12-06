import { img } from '../data/site'
import { Photo, Reveal, SectionHead } from '../components/ui'
import { ButtonLink } from '../components/ui'

export default function Intro() {
  return (
    <section className="wrap grid items-center gap-16 py-24 sm:py-32 lg:grid-cols-12 lg:gap-20">
      <Reveal className="lg:col-span-6">
        <SectionHead eyebrow="Welcome" title={<span className="text-5xl sm:text-6xl lg:text-7xl">A café that does <em className="text-terracotta">a lot</em> with light.</span>}>
          Linto Coffe is a café in JP Nagar where the room does much of the talking: a counter of terracotta brick that glows from within, rattan lamps overhead, warm wood underfoot.
        </SectionHead>
        <p className="mt-5 max-w-xl text-base leading-relaxed text-coffee/80 sm:text-lg">
          The menu keeps pace. Espresso at the bar, breakfast all day, sandwiches and burgers, and a longer list of mains, noodles, rice and starters for when you stay.
        </p>
        <div className="mt-9"><ButtonLink to="/story" variant="line">Our story</ButtonLink></div>
      </Reveal>
      <Reveal className="lg:col-span-6" delay={1}>
        <div className="relative pb-10 pr-6 pt-6">
          <div className="absolute right-0 top-0 h-[78%] w-[72%] bg-terracotta" aria-hidden />
          <div className="relative grid grid-cols-5 gap-4">
            <Photo src={img('espresso.webp')} w={1191} h={1454} alt="Espresso pouring from the machine into a glass measuring cup" className="col-span-3 aspect-[4/5]" sizes="(min-width:1024px) 30vw, 60vw" />
            <Photo src={img('cups.webp')} w={1167} h={1596} alt="Terracotta and cream ceramic cups on the espresso machine" className="col-span-2 mt-16 aspect-[3/4]" sizes="(min-width:1024px) 20vw, 40vw" />
          </div>
        </div>
      </Reveal>
    </section>
  )
}
