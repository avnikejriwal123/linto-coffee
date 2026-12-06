import { img, site } from '../data/site'
import { ButtonLink, Photo } from '../components/ui'

export default function Hero() {
  return (
    <section aria-labelledby="hero-title" className="relative grid lg:min-h-[calc(100svh-5rem)] lg:grid-cols-12">
      <div className="relative order-2 flex items-center bg-terracotta text-soft lg:order-1 lg:col-span-6">
        <div className="wrap !mx-0 w-full pb-24 pt-12 sm:pt-16 lg:pb-28 lg:pl-12 lg:pr-14 xl:pl-[max(3rem,calc((100vw-78rem)/2+3rem))]">
          <img src={img('logo.png')} alt={`${site.name} logo`} width={96} height={96} className="h-24 w-24 rounded-full ring-4 ring-soft/25" />
          <p className="eyebrow mt-9 !text-glow">Café · {site.area}</p>
          <h1 id="hero-title" className="h-display mt-4 text-[3rem] !text-soft sm:text-6xl xl:text-[5.4rem]">
            Warm light, good coffee, and <em className="text-glow">time well spent.</em>
          </h1>
          <p className="mt-7 max-w-md text-lg leading-relaxed text-soft/90">
            A terracotta-and-rattan room in JP Nagar, with coffee at the bar and all-day breakfast, sandwiches, burgers and more at the table.
          </p>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <ButtonLink to="/menu" variant="cream">Explore menu</ButtonLink>
            <ButtonLink to="/contact#reserve" variant="light">Reserve a table</ButtonLink>
          </div>
        </div>
        <div className="lattice absolute inset-x-0 bottom-0 !bg-clay" aria-hidden />
      </div>
      <div className="relative order-1 lg:order-2 lg:col-span-6">
        <Photo
          eager
          src={img('counter.webp')}
          w={1206}
          h={1457}
          alt="The café counter: a perforated terracotta brick front glowing with warm light, rattan pendant lamps and a bamboo ceiling"
          className="h-[56svh] min-h-[320px] lg:h-full"
          imgClassName="object-[50%_45%]"
          sizes="(min-width:1024px) 50vw, 100vw"
        />
      </div>
    </section>
  )
}
