# Tulasi Healthcare app page for goravgupta.com (v2, goravgupta.com style)

The v2 launch page for the Tulasi Healthcare mobile app, restyled to sit inside [goravgupta.com](https://goravgupta.com) as one of its own pages. It is a copy: the public `v2_launch` repo and its Vercel project are unchanged.

## Design

Real app screens and motion, in the Dr. Gorav Gupta site's own system:

- **Type:** [Geist](https://vercel.com/font) for everything, with the hero title in [Source Serif 4](https://github.com/adobe-fonts/source-serif) at 500, as on the site. Both are SIL Open Font License, self-hosted and subset in `fonts/`.
- **Colour:** a pale sky page, white rounded cards with hairline borders, royal blue `#0a5bc4` pill buttons, navy `#13243a` text and a deep navy `#0b1b33` footer with gold column heads.
- **Header and footer:** the site's navy announcement bar, floating white pill header (Services, Resources, Interactive tests, The app, About, Contact, Book Consultation) and footer columns. Every header and footer link points to goravgupta.com, so the page works standalone and drops straight into the site.
- **Phone widths:** a menu sheet under the pill and a fixed bottom bar with Book consultation and Get the app.

Sections (16 Dec 2026 review): hero, consultations (three steps and a call to the care team), caregivers with SOS (orbit animation with a highlight anchored to the permission rows), check-ins (mood, journal, sleep, breathe), learning library and assessments, FAQ, a compact download block and footer. The decorative 3D hands and the separate SOS and privacy sections were removed. `review/compare.html` is a review-only board and is kept out of deployment by `.vercelignore`.

Every screen and recording comes from the app itself, captured from a complete demo account. Nothing is mocked up, and the copy makes no medical claims beyond the app's own words. The only phone number is the care-team call link in Consultations, which must be confirmed before release.

## Stack

- Static HTML, CSS and a small vanilla script (`js/main.js`): the menu, reveal on scroll, and recordings that play only while on screen.
- Pause and resume: a button in Check-ins stops every loop and recording on the page. The breathing square takes its timing from the recording, so the two always show the same step.
- Booking moves with scroll: the Consultations section holds in place while the page scrolls, and each stretch of scrolling moves Discover, Connect, Choose and Confirm. On phones the header and bottom bar step aside while it holds. With reduced motion the tabs switch moments in place instead.
- Recordings ship as H.264 MP4 with a VP9 WebM fallback and WebP posters.

## Accessibility and fallbacks

- With `prefers-reduced-motion`, nothing moves: no reveals, and recordings stay on their poster frame.
- Without JavaScript, all content shows in the same layout.
- Semantic landmarks, one `h1`, real lists, keyboard-reachable navigation and FAQ, visible focus, and `aria-hidden` on decoration.
- No horizontal scrolling at 360, 390, 768, 1280, 1440 or 1920 pixels wide.

## Run locally

```sh
python3 -m http.server 8080
```

Then open http://localhost:8080.

## Deploy

Import this repository into Vercel as a new project. Framework preset: **Other**. No build command, output directory is the repository root. `vercel.json` sets security headers (including a strict Content-Security-Policy) and long caching for media and fonts.

The production URL, https://version2ofversion2.vercel.app/, is set in `index.html`, `robots.txt` and `sitemap.xml`.

## Store links

The App Store and Google Play URLs are not public yet. Add them to `STORE_LINKS` at the top of `js/main.js`; until then the badges point to the download section.

## Cache

After changing anything in `css/` or `js/`, run `python3 tools/stamp.py` before committing. It gives each stylesheet and script link a new `?v=` value, so phones load the new files at once instead of mixing a new page with an older cached stylesheet.
