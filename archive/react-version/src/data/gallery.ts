import { img } from './site'

export type GalleryCategory = 'Interiors' | 'Coffee & drinks' | 'Food' | 'Breakfast'

export interface GalleryItem {
  src: string
  w: number
  h: number
  alt: string
  caption: string
  category: GalleryCategory
}

// All photographs come from the supplied reference PDF. Nothing is stock or generated.
export const gallery: GalleryItem[] = [
  { src: img('counter.webp'), w: 1206, h: 1457, category: 'Interiors', caption: 'The counter', alt: 'Café counter with a perforated terracotta brick front lit from within, rattan pendant lamps and a bamboo ceiling' },
  { src: img('espresso.webp'), w: 1191, h: 1454, category: 'Coffee & drinks', caption: 'Espresso, mid-pour', alt: 'Espresso pouring from a portafilter into a glass measuring cup' },
  { src: img('interior.webp'), w: 1141, h: 1393, category: 'Interiors', caption: 'Seating by the counter', alt: 'Round wooden table and wooden chairs in front of the terracotta counter and espresso machine' },
  { src: img('pineapple-cold-coffee.webp'), w: 395, h: 474, category: 'Coffee & drinks', caption: 'Iced coffee, pineapple wedge', alt: 'Layered iced coffee in a glass garnished with a pineapple wedge' },
  { src: img('burger.webp'), w: 755, h: 780, category: 'Food', caption: 'Chicken burger with egg', alt: 'Crumbed chicken burger topped with a fried egg and a sesame bun, served with fries and slaw' },
  { src: img('cups.webp'), w: 1167, h: 1596, category: 'Coffee & drinks', caption: 'Terracotta and cream cups', alt: 'Two-tone terracotta and cream ceramic cups stacked on top of the espresso machine' },
  { src: img('cinnamon-roll.webp'), w: 396, h: 493, category: 'Breakfast', caption: 'A bake with chocolate chips', alt: 'Swirled bun with chocolate chips on a speckled plate' },
  { src: img('iced-latte.webp'), w: 395, h: 493, category: 'Coffee & drinks', caption: 'Iced latte', alt: 'Layered iced latte in a short glass on a wooden table' },
  { src: img('breakfast-platter.webp'), w: 395, h: 484, category: 'Breakfast', caption: 'Breakfast platter', alt: 'Breakfast platter with toast, potato wedges, sausages, scrambled egg and salad' },
  { src: img('croissant-sandwich.webp'), w: 395, h: 484, category: 'Food', caption: 'Croissant sandwich with fries', alt: 'Croissant sandwich with fresh vegetables served with fries and a small cup of black coffee' },
]

export const galleryCategories: ('All' | GalleryCategory)[] = ['All', 'Interiors', 'Coffee & drinks', 'Food', 'Breakfast']
