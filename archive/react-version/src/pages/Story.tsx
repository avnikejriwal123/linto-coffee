import { img } from '../data/site'
import { ButtonLink, Photo, Reveal, SectionHead, usePageMeta } from '../components/ui'

export default function Story() {
  usePageMeta('Our Story — Linto Coffe', 'The room, the coffee and the food at Linto Coffe, a café in JP Nagar, Bengaluru.')
  return (
    <>
      <section className="wrap grid items-center gap-12 py-16 sm:py-24 lg:grid-cols-12 lg:gap-20">
        <div className="lg:col-span-6">
          <p className="eyebrow">Our story</p>
          <h1 className="h-display mt-4 text-5xl sm:text-6xl xl:text-7xl">A room worth <em className="text-terracotta">staying in.</em></h1>
          <p className="mt-7 max-w-lg text-lg leading-relaxed text-coffee/85">
            Linto Coffe is a café in JP Nagar, Bengaluru. Start with the counter: perforated terracotta brick lit from within, a bamboo ceiling, rattan lamps. Everything else is built around it.
          </p>
        </div>
        <Reveal className="lg:col-span-6">
          <Photo eager src={img('counter.webp')} w={1206} h={1457} alt="The terracotta counter with rattan pendant lamps and glowing shelves behind the espresso machine" className="aspect-[4/5] sm:aspect-[5/4]" imgClassName="object-[50%_50%]" sizes="(min-width:1024px) 50vw, 100vw" />
        </Reveal>
      </section>

      <section className="bg-soft py-20 sm:py-28">
        <div className="wrap grid items-center gap-12 lg:grid-cols-12 lg:gap-20">
          <Reveal className="lg:col-span-5 lg:order-2">
            <SectionHead eyebrow="The coffee" title="Made at the bar, in front of you.">
              The espresso machine sits at the centre of the counter, and the cups match the room: two-tone, terracotta and cream. Order a coffee and you can see exactly where it comes from.
            </SectionHead>
          </Reveal>
          <Reveal className="lg:col-span-7 lg:order-1" delay={1}>
            <div className="grid grid-cols-5 gap-4">
              <Photo src={img('espresso.webp')} w={1191} h={1454} alt="Espresso pouring into a glass measuring cup" className="col-span-3 aspect-[4/5]" sizes="(min-width:1024px) 34vw, 60vw" />
              <Photo src={img('cups.webp')} w={1167} h={1596} alt="Terracotta and cream cups on the espresso machine" className="col-span-2 mt-10 aspect-[3/4]" sizes="(min-width:1024px) 24vw, 40vw" />
            </div>
          </Reveal>
        </div>
      </section>

      <section className="wrap py-20 sm:py-28">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-20">
          <Reveal className="lg:col-span-5">
            <SectionHead eyebrow="The food" title="Breakfast all day, and then some.">
              The menu runs from all-day breakfast, sandwiches and burgers to mains, rice and noodles, salads and a long list of starters and sides.
            </SectionHead>
            <div className="mt-8"><ButtonLink to="/menu">See the menu</ButtonLink></div>
          </Reveal>
          <Reveal className="lg:col-span-7" delay={1}>
            <div className="grid grid-cols-3 gap-3 sm:gap-4">
              <Photo src={img('burger.webp')} w={755} h={780} alt="Chicken burger with a fried egg, fries and slaw" className="aspect-[3/4]" sizes="(min-width:1024px) 20vw, 33vw" />
              <Photo src={img('breakfast-platter.webp')} w={395} h={484} alt="Breakfast platter with toast, potato wedges, sausages and eggs" className="mt-8 aspect-[3/4]" sizes="(min-width:1024px) 20vw, 33vw" />
              <Photo src={img('croissant-sandwich.webp')} w={395} h={484} alt="Croissant sandwich with vegetables and fries" className="aspect-[3/4]" sizes="(min-width:1024px) 20vw, 33vw" />
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-clay">
        <Reveal>
          <Photo src={img('interior.webp')} w={1141} h={1393} alt="Wooden chairs and a round table in front of the terracotta counter" className="mx-auto aspect-[4/5] max-h-[80svh] w-full max-w-page sm:aspect-[16/9]" imgClassName="object-[50%_62%]" sizes="100vw" />
        </Reveal>
      </section>

      <section className="wrap py-20 sm:py-28">
        <Reveal><SectionHead eyebrow="What to expect" title="Easy, warm, unhurried." /></Reveal>
        <div className="mt-12 grid gap-10 border-t border-chestnut pt-10 md:grid-cols-3">
          {[
            ['Coffee at the bar', 'Espresso made at the counter, in cups that match the room.'],
            ['A menu with range', 'Breakfast, sandwiches and burgers through to mains, noodles and starters.'],
            ['Your way of ordering', 'Stay in, or order on Zomato or Swiggy. To sit down, send a table request on WhatsApp.'],
          ].map(([h, p], i) => (
            <Reveal key={h} delay={i as 0 | 1 | 2}>
              <h3 className="font-display text-2xl font-normal">{h}</h3>
              <p className="mt-3 leading-relaxed text-coffee/80">{p}</p>
            </Reveal>
          ))}
        </div>
        <div className="mt-12 flex flex-col gap-3 sm:flex-row">
          <ButtonLink to="/contact#reserve">Reserve a table</ButtonLink>
          <ButtonLink to="/gallery" variant="line">See the gallery</ButtonLink>
        </div>
      </section>
    </>
  )
}
