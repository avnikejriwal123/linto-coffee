import { img } from './site'

/**
 * MENU DATA — a dated snapshot, not a live feed.
 *
 * Source: the Zomato delivery menu, read 6 December 2026.
 * `checked: true`  → the same price was also seen on Swiggy (or the supplied reference PDF).
 * `diet`           → set ONLY where Swiggy / the PDF marks it, or the dish name states it
 *                    (e.g. "Veg", "Chicken", "Egg", "Paneer"). Otherwise left undefined.
 * `desc`           → set ONLY where the source text was complete (many were truncated).
 * Beverages, pasta, pizza and desserts are not here: no reliable source was found.
 * See docs/business-research.md §7.
 */

export type Diet = 'veg' | 'egg' | 'nonveg'

export interface MenuItem {
  name: string
  price: number
  diet?: Diet
  desc?: string
  checked?: boolean
  group?: string
}

export interface MenuCategory {
  id: string
  name: string
  blurb: string
  image?: { src: string; w: number; h: number; alt: string }
  items: MenuItem[]
}

const v = (name: string, price: number, o: Partial<MenuItem> = {}): MenuItem => ({ name, price, diet: 'veg', ...o })
const n = (name: string, price: number, o: Partial<MenuItem> = {}): MenuItem => ({ name, price, diet: 'nonveg', ...o })
const e = (name: string, price: number, o: Partial<MenuItem> = {}): MenuItem => ({ name, price, diet: 'egg', ...o })
const u = (name: string, price: number, o: Partial<MenuItem> = {}): MenuItem => ({ name, price, ...o })

export const menu: MenuCategory[] = [
  {
    id: 'mains',
    name: 'Mains',
    blurb: 'Plated dishes, from Continental to Thai.',
    items: [
      v('Cacciatore Steak', 439, { checked: true, desc: 'Grilled cottage cheese with mashed potato, grilled vegetables and cacciatore sauce.' }),
      v('Thai Green Curry Veg', 345),
      n('Thai Green Curry Chicken', 389),
      v('Thai Red Curry Veg', 345),
      n('Thai Red Curry Chicken', 389),
      n('Chicken Stroganoff', 289, { checked: true, desc: 'Tender chicken and mushrooms in a creamy white sauce, often served with butter-herbed rice.' }),
    ],
  },
  {
    id: 'rice-noodles',
    name: 'Rice & Noodles',
    blurb: 'Fried rice, risotto and noodles, wok-style.',
    items: [
      u('Steamed Rice', 110, { group: 'Rice' }),
      u('Coastal Risotto', 459, { group: 'Rice' }),
      u('Chef Signature Risotto', 329, { group: 'Rice' }),
      v('Fried Rice Veg', 249, { group: 'Rice', checked: true }),
      e('Fried Rice Egg', 269, { group: 'Rice' }),
      v('Schezwan Fried Rice Veg', 269, { group: 'Rice' }),
      n('Schezwan Fried Rice Chicken', 289, { group: 'Rice', checked: true }),
      u('Schezwan Fried Rice Mix', 329, { group: 'Rice' }),
      v('Veg Noodles', 219, { group: 'Noodles' }),
      n('Chicken Noodles', 249, { group: 'Noodles' }),
      v('Schezwan Noodles Veg', 309, { group: 'Noodles', checked: true }),
      n('Schezwan Noodles Chicken', 319, { group: 'Noodles' }),
      v('Hot Garlic Noodles Veg', 239, { group: 'Noodles' }),
      n('Hot Garlic Noodles Chicken', 289, { group: 'Noodles' }),
      e('Egg Noodles', 239, { group: 'Noodles' }),
    ],
  },
  {
    id: 'salads',
    name: 'Salads',
    blurb: 'Four salads.',
    items: [
      v('Veg Caesar Salad', 219),
      n('Chicken Caesar Salad', 239, { checked: true }),
      u('Greek Country Style Salad', 279),
      n('Crunchy Chicken Salad', 309),
    ],
  },
  {
    id: 'starters',
    name: 'Starters & Sides',
    blurb: 'Fries, wings, prawns, and the Indo-Chinese favourites.',
    items: [
      v('French Fries', 199, { checked: true }),
      u('Peri Peri French Fries', 219),
      n('Butter Garlic Prawns', 409),
      n('Coconut Crumb Fried Prawns', 389),
      n('Maggi Fish', 359),
      u('Garlic Bread', 199),
      u('Cheese Chilli Garlic Bread', 219),
      n('Fried Chicken Wings', 299, { checked: true }),
      n('Barbeque Chicken Wings', 329, { checked: true }),
      n('Peri Peri Chicken Wings', 309, { checked: true }),
      u('Jalapeno Cheese Balls', 269),
      n('Crispy Chicken Popcorn', 269, { checked: true }),
      u('Crispy Corn', 209),
      u('Hong Kong Baby Corn', 319),
      n('Honey Chilli Chicken', 264),
      n('Hot Garlic Chicken', 299, { checked: true }),
      n('Golconda Chicken', 319),
      n('Lemon Coriander Spicy Chicken', 309),
      n('Lemon Chicken', 299),
      v('Dragon Paneer', 299),
      n('Dragon Chicken', 309),
      u('Baby Corn Manchurian', 274),
      v('Paneer 65', 239),
      n('Chicken 65', 259),
      v('Salt and Pepper Paneer', 219),
      v('Salt and Pepper Mushroom', 209, { checked: true }),
      n('Salt and Pepper Chicken', 309, { checked: true }),
      v('Chilli Paneer', 279),
    ],
  },
  {
    id: 'breakfast',
    name: 'All-Day Breakfast',
    blurb: 'Pancakes, toast and eggs, any time of day.',
    image: { src: img('breakfast-platter.webp'), w: 395, h: 484, alt: 'Breakfast platter with toast, potato wedges, sausages, scrambled egg and salad' },
    items: [
      u('Blueberry Pancake', 259),
      n('Banana Bacon Pancake', 249),
      u('Classic French Toast', 229),
      n('Loco Moco', 389),
      e('Yolk Around The Clock (2 Eggs)', 469),
    ],
  },
  {
    id: 'sandwiches',
    name: 'Sandwiches',
    blurb: 'Grilled, layered and croissant-baked.',
    image: { src: img('croissant-sandwich.webp'), w: 395, h: 484, alt: 'Croissant sandwich with fresh vegetables served with fries' },
    items: [
      n('Peri Peri Chicken Sandwich', 329),
      v('Grilled Cheese Sandwich — Veg', 265),
      n('Grilled Cheese Sandwich — Chicken', 329),
      v('Club Sandwich — Veg', 299),
      v('Peri Peri Paneer Sandwich', 329),
      n('Club Sandwich — Chicken', 349),
      v('Avocado Toast Croissant Sandwich — Veg', 429),
      e('Avocado Toast Croissant Sandwich — Egg', 439),
    ],
  },
  {
    id: 'burgers',
    name: 'Burgers',
    blurb: 'Five burgers on brioche.',
    image: { src: img('burger.webp'), w: 755, h: 780, alt: 'Crumbed chicken burger with a fried egg, fries and slaw' },
    items: [
      n('The BBQ Burger', 321),
      n('The Thunderbird', 359),
      v('The Diablo — Veg', 329),
      n('The Diablo — Chicken', 345),
      v('The Big Cheese', 329),
    ],
  },
]

/** Curated picks for the home page: every one cross-checked on a second source. */
export const featuredNames = [
  'Cacciatore Steak',
  'Chicken Stroganoff',
  'Crispy Chicken Popcorn',
  'Peri Peri Chicken Wings',
  'Salt and Pepper Mushroom',
  'Chicken Caesar Salad',
]

export const featuredItems: MenuItem[] = featuredNames.map((nm) => {
  const found = menu.flatMap((c) => c.items).find((i) => i.name === nm)
  if (!found) throw new Error(`Featured item missing: ${nm}`)
  return found
})
