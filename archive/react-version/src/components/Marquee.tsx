const words = ['Coffee at the bar', 'All-day breakfast', 'Sandwiches', 'Burgers', 'Mains & noodles', 'Starters & sides']

export default function Marquee() {
  const row = (hidden: boolean) => (
    <ul className="flex shrink-0 items-center" aria-hidden={hidden || undefined}>
      {words.map((w) => (
        <li key={w} className="flex items-center whitespace-nowrap font-display text-3xl font-light italic text-soft sm:text-4xl">
          <span className="px-8 sm:px-12">{w}</span>
          <span aria-hidden className="h-0 w-0 border-x-[7px] border-b-[12px] border-x-transparent border-b-glow" />
        </li>
      ))}
    </ul>
  )
  return (
    <div className="marquee overflow-hidden bg-chestnut py-6" role="region" aria-label="What we serve">
      <div className="marquee-track">
        {row(false)}
        {row(true)}
      </div>
    </div>
  )
}
