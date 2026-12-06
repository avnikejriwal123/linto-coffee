# Linto Coffe Website — Requirements Document

**Version:** 1.0 · **Date:** 6 December 2026
**Related:** `business-research.md`, `owner-interview.md`, `owner-confirmation.md`, `wireframes/`

---

## 1. Business overview

Linto Coffe is a café at 84, Dollars Colony, Sarakki IV Phase, JP Nagar, Bengaluru **[V]**, serving coffee, Continental and Chinese food, all-day breakfast, sandwiches, burgers and sides **[V]**. It is present on Instagram, Facebook, WhatsApp, Linktree, Zomato and Swiggy but has no website. The owner has given permission for this project to use the café's name and logo **[O]**. All other business facts are public-source or unverified; see the evidence tags in `business-research.md`.

## 2. Website purpose

An independent, café-owned website that consolidates the café's digital presence: it shows the room and food, presents the menu clearly, helps people find the café, lets them request a table, and hands delivery orders to Zomato and Swiggy.

It is **not** an ordering system, a booking engine, or a replacement for the delivery platforms.

## 3. Objectives

| # | Objective | How the website meets it |
|---|---|---|
| O1 | Professional digital presence | Custom brand design built from the café's own interior and logo |
| O2 | Showcase ambience | Large interior photography; dedicated gallery |
| O3 | Make food and drink easy to discover | Featured categories, curated dishes, full menu page |
| O4 | Organised menu | Category navigation, price lists, diet markers where verified |
| O5 | More enquiries and visits | Persistent "Reserve a table" action; visit section |
| O6 | Table reservation requests | Validated form → pre-filled WhatsApp message |
| O7 | Route to ordering platforms | Zomato and Swiggy buttons (external links) |
| O8 | Easy to find | Address, Google Maps directions, embedded map link |
| O9 | Excellent on mobile | Mobile-first layout, tested at 360 px width |

## 4. Target audience (proposed — not verified demographics)

Young professionals · students · friends · couples · families · breakfast and casual-dining customers · nearby people searching for a café.

Design consequence: phone-first browsing, fast image loading, large tap targets, and a reservation route that uses WhatsApp, which the audience already uses.

## 5. Features

| Feature | Description | Priority |
|---|---|---|
| Responsive navigation | Logo, five links, "Reserve a table" button; collapsible on mobile | Must |
| Hero | Authentic counter photograph, logo, headline, two CTAs | Must |
| Brand introduction | Short copy; no invented history | Must |
| Featured categories | Six categories with authentic photographs | Must |
| Ambience band | Interior photography | Must |
| Curated menu | Selected items with verified prices | Must |
| Full menu page | Tabbed categories, price lists, diet markers, checked-on date | Must |
| Gallery page | Editorial grid and keyboard-accessible lightbox | Must |
| Reservation form | Name, phone, date, time, guests, message; validation; WhatsApp redirect | Must |
| Ordering links | Zomato, Swiggy | Must |
| Events and corporate enquiry | WhatsApp enquiry button; no invented packages | Should |
| Contact and visit | Address, directions, map, WhatsApp, Instagram, Facebook | Must |
| Footer | Logo, links, socials, ordering, copyright | Must |
| SEO basics | Titles, descriptions, Open Graph, structured data (name, address, geo only) | Should |

## 6. Design direction

**Concept.** "Warm light, terracotta and cream": the website should feel like walking into the room. The interior photographs (perforated terracotta counter, rattan lamps, bamboo ceiling, amber shelf lighting) set the palette and the mood. The café's own promotional artwork sets the voice: a soft, italic serif in chestnut brown on cream.

**Colour palette** (brief's palette, with one addition sampled from the logo):

| Name | Hex | Use |
|---|---|---|
| Deep Terracotta | `#A94732` | Primary accent, buttons, links |
| Burnt Clay | `#7C3328` | Hover state, footer |
| Logo Chestnut | `#642C10` | Headline text, matching the logo script (**added**) |
| Coffee Brown | `#42271F` | Body text, dark sections |
| Warm Cream | `#F6F0E5` | Page background |
| Muted Sand | `#DCCDB8` | Dividers, quiet panels |
| Charcoal | `#282421` | Footer base, high-contrast text |
| Soft White | `#FFFCF7` | Raised surfaces |

Used with restraint: cream and chestnut for most surfaces; terracotta only for action; no gradients; no card shadows.

**Typography** (two families, self-hosted):
- **Fraunces** (soft, expressive serif; italic for emphasis) for headlines, the closest freely licensed match to the café's soft italic artwork lettering.
- **DM Sans** for navigation, body, menu items and prices. Prices use tabular figures.

**Principles.** Large authentic photography; generous whitespace; hairline rules instead of boxes; flat, square-edged layout (the perforated brick pattern is the only motif); motion limited to a gentle reveal and image hover, disabled for `prefers-reduced-motion`.

**Avoided.** Generic card grids, decorative icons, floating shapes, badges, stock or generated imagery, black-and-white coffee-shop styling.

## 7. Technology stack

| Layer | Choice | Reason |
|---|---|---|
| Markup | HTML5, one file per page (`index`, `story`, `menu`, `gallery`, `contact`, `404`) | Multi-page, crawlable, no build step |
| Styling | One CSS3 file (`site/css/styles.css`) using custom properties, grid and `aspect-ratio` | Design tokens in one place |
| Behaviour | Vanilla JavaScript in `site/js/` (`main.js`, `gallery.js`, `reservation.js`) | No frameworks or libraries |
| Fonts | Fraunces and DM Sans, self-hosted woff2 in `site/assets/fonts/` | No external font requests |
| Images | Crops of the supplied photographs as WebP in `site/assets/images/` | Authentic photography only |
| Backend | None | WhatsApp redirect is sufficient |
| Hosting | Netlify Drop / Netlify (publish `site`) or GitHub Pages (workflow uploads `site`) | Relative paths work on both |

An earlier React/Vite version is kept in `archive/react-version/` and in git history. It is not used.

## 8. Page structure

```
/            Home      Hero · Intro · Categories · Ambience · Featured dishes · Gallery strip · Visit & reserve
/story       Our Story Brand intro · coffee · food · ambience · what to expect
/menu        Menu      Category tabs · item lists · Order Online
/gallery     Gallery   Filterable editorial grid · lightbox
/contact     Contact   Address · map · channels · reservation form · events enquiry
```

Shared: Navbar, Footer, floating-free layout, 404 page.

## 9. Functional requirements

| ID | Requirement | Acceptance test |
|---|---|---|
| F1 | Navigation links route to the correct pages and highlight the active one | Each link loads its page; active state visible |
| F2 | Mobile menu opens and closes with button, link tap, Escape and route change | Works at 360 px; focus returns to button |
| F3 | Menu tabs switch category without page reload; selection is shareable via URL hash | Click each tab; list changes; reload keeps tab |
| F4 | Reservation form requires name, phone (valid 10-digit Indian mobile or +91), date (today or later), time, guests (1 to 20) | Invalid input shows inline error and blocks submit |
| F5 | On valid submit, open `https://wa.me/919686643411?text=…` with an encoded message that includes every field | Message text matches inputs; newlines preserved |
| F6 | The page states that the reservation is a request and is not confirmed until the café replies | Text visible next to the submit button and in the WhatsApp message |
| F7 | Order Online opens Zomato and Swiggy in a new tab with `rel="noopener"` | Links match the Linktree |
| F8 | Directions opens Google Maps with the café's coordinates | Opens destination pin |
| F9 | Gallery lightbox opens on click or Enter, navigates with arrows, closes with Escape, traps focus | Keyboard-only test |
| F10 | Events enquiry opens WhatsApp with a prefilled event message | Opens wa.me with text |
| F11 | No unverified information is shown (hours, phone numbers, spend, history, awards, reviews) | Content audit against `business-research.md` |
| F12 | Every button and link has a working destination | Automated link check |

## 10. Non-functional requirements

- **Responsive:** 360 px to 1920 px, no horizontal overflow.
- **Accessibility:** semantic landmarks, one `h1` per page, alt text, labelled form fields, visible focus, WCAG AA contrast for text, reduced-motion support, skip link.
- **Performance:** WebP images, lazy loading below the fold, explicit image dimensions to prevent layout shift, no third-party scripts.
- **Privacy:** no analytics or cookies; the form sends nothing to any server (it opens WhatsApp).
- **Deployability:** static `dist/` output with SPA fallback config for Netlify and GitHub Pages.
- **Maintainability:** menu, gallery and business details live in `src/data/` so the owner or a developer can update them without touching components.

## 11. Assumptions and constraints

1. Content marked **[U]** in the research is excluded or flagged.
2. The reservation and events routes depend on the WhatsApp number from the Linktree remaining current.
3. Menu prices are a dated snapshot of the Zomato listing and must be refreshed.
4. Photography is limited to the supplied reference PDF. Public Instagram images were not republished.
5. The site has not been reviewed by the owner; it must not be described as owner-approved until they do.
