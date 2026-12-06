import Hero from '../sections/Hero'
import Marquee from '../components/Marquee'
import Intro from '../sections/Intro'
import Categories from '../sections/Categories'
import Ambience from '../sections/Ambience'
import FeaturedMenu from '../sections/FeaturedMenu'
import GalleryStrip from '../sections/GalleryStrip'
import Visit from '../sections/Visit'
import { usePageMeta } from '../components/ui'

export default function Home() {
  usePageMeta('Linto Coffe — Café in JP Nagar, Bengaluru', 'Linto Coffe is a café in JP Nagar, Bengaluru: coffee, all-day breakfast, sandwiches, burgers and more in a warm terracotta-and-rattan room. See the menu, find us, or request a table.')
  return (
    <>
      <Hero />
      <Marquee />
      <Intro />
      <Categories />
      <Ambience />
      <FeaturedMenu />
      <GalleryStrip />
      <Visit />
    </>
  )
}
