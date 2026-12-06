import { ButtonLink, usePageMeta } from '../components/ui'

export default function NotFound() {
  usePageMeta('Page not found — Linto Coffe')
  return (
    <section className="wrap py-28 text-center">
      <p className="eyebrow">404</p>
      <h1 className="h-display mt-4 text-5xl sm:text-6xl">This table isn’t here.</h1>
      <p className="mx-auto mt-5 max-w-md text-coffee/80">The page you were looking for doesn’t exist. Try the menu, or head home.</p>
      <div className="mt-8 flex justify-center gap-3">
        <ButtonLink to="/">Home</ButtonLink>
        <ButtonLink to="/menu" variant="line">Menu</ButtonLink>
      </div>
    </section>
  )
}
