// Single source of truth for business details.
// Only facts verified from the café's own Linktree or two-source public listings appear here.
// See docs/business-research.md for the evidence behind each value.

export const base = import.meta.env.BASE_URL
export const img = (name: string) => `${base}assets/images/${name}`

const WHATSAPP_NUMBER = '919686643411' // from the café's Linktree "Book on WhatsApp"

export const site = {
  name: 'Linto Coffe',
  area: 'JP Nagar, Bengaluru',
  addressLines: ['84, Dollars Colony', 'Sarakki IV Phase', 'JP Nagar, Bengaluru'],
  whatsappDisplay: '+91 96866 43411',
  whatsappNumber: WHATSAPP_NUMBER,
  whatsapp: `https://wa.me/${WHATSAPP_NUMBER}`,
  instagram: 'https://instagram.com/lintocoffe',
  facebook: 'https://www.facebook.com/lintocoffe',
  zomato: 'https://www.zomato.com/bangalore/linto-coffe-jp-nagar-bangalore',
  swiggy: 'https://www.swiggy.com/restaurants/linto-coffe-jp-nagar-bangalore-591254',
  directions: 'https://www.google.com/maps/dir/?api=1&destination=12.9035032,77.5948607',
  mapEmbed: 'https://www.google.com/maps?q=12.9035032,77.5948607&z=17&output=embed',
  menuCheckedOn: '6 December 2026',
} as const

export const nav = [
  { to: '/', label: 'Home' },
  { to: '/story', label: 'Our Story' },
  { to: '/menu', label: 'Menu' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/contact', label: 'Contact' },
] as const

export function whatsappLink(text: string) {
  return `${site.whatsapp}?text=${encodeURIComponent(text)}`
}
