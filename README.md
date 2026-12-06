# Linto Coffe: website

A photo-led, multi-page website for Linto Coffe, 84, Dollars Colony, Sarakki IV Phase, JP Nagar, Bengaluru. Student project; not yet reviewed by the owner (see `docs/owner-confirmation.md`).

**Stack:** HTML5, CSS3 and vanilla JavaScript only. No frameworks, no build step.

```
site/
  index.html story.html menu.html gallery.html contact.html 404.html
  css/styles.css
  js/main.js gallery.js reservation.js
  assets/images  assets/fonts
docs/        research, owner interview, requirements, wireframes, screenshots
reference/   supplied PDF and logo
archive/     the earlier React version (not used)
```

## Run locally
```bash
node serve.mjs   # or double-click "Open Linto Site.command"
```
Open http://localhost:4180/

## Deploy
- **Netlify Drop:** drag the `site` folder onto https://app.netlify.com/drop (needs your own Netlify account).
- **Netlify from GitHub:** `netlify.toml` already sets `publish = "site"`.
- **GitHub Pages:** push to `main`, then in Settings → Pages choose "GitHub Actions". `.github/workflows/pages.yml` uploads `site/`.

All paths are relative, so the site works at a domain root or under `/repo-name/`.

## Content rules
Only verified facts are shown (see `docs/business-research.md`). Menu prices are a dated snapshot from Zomato (6 Dec 2026). Opening hours, phone numbers other than the Linktree WhatsApp, ratings and history are deliberately left out until the owner confirms them. Reservations are WhatsApp *requests*; nothing is confirmed until the café replies.

## Photography
All photographs come from the supplied PDF. Missing: mains, rice and noodles, salads, pasta, pizza, desserts, more drinks, and people or exterior shots. Ask the owner for these.
