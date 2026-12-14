# Tulasi Healthcare app page for goravgupta.com (v2, goravgupta.com style)

The v2 launch page for the Tulasi Healthcare mobile app, restyled to sit inside [goravgupta.com](https://goravgupta.com) as one of its own pages. It is a copy: the public `v2_launch` repo and its Vercel project are unchanged.

## Design

The same content, real app screens, motion and 3D hands as v2, in the Dr. Gorav Gupta site's own system:

- **Type:** [Geist](https://vercel.com/font) for everything, with the hero title in [Source Serif 4](https://github.com/adobe-fonts/source-serif) at 500, as on the site. Both are SIL Open Font License, self-hosted and subset in `fonts/`.
- **Colour:** a pale sky page, white rounded cards with hairline borders, royal blue `#0a5bc4` pill buttons, navy `#13243a` text and a deep navy `#0b1b33` footer with gold column heads.
- **Header and footer:** the site's navy announcement bar, floating white pill header (Services, Resources, Interactive tests, The app, About, Contact, Book Consultation) and footer columns. Every header and footer link points to goravgupta.com, so the page works standalone and drops straight into the site.
- **Phone widths:** a menu sheet under the pill and a fixed bottom bar with Book consultation and Get the app.
- **The logo's hands in 3D:** retuned from indigo to the site's royal blue.

Sections: hero, everyday care (check in, journal, sleep, breathe), consultations, learn and assess, caregivers and SOS, privacy and security, download, FAQ and footer.

Every screen and recording comes from the app itself (test accounts and sample data). Nothing is mocked up, and the copy makes no medical claims beyond the app's own words. The page carries no phone numbers, addresses or messaging links from the site.

## Stack

- Static HTML, CSS and a small vanilla script (`js/main.js`): the menu, reveal on scroll, and recordings that play only while on screen.
- The 3D hands (`js/hands.js`) are drawn with [three.js](https://threejs.org) (MIT), bundled down to the parts used. The source is in `tools/hands/`; rebuild with `npm i --no-save three@0.187.0 esbuild && node tools/hands/build.mjs`. The hands lower their resolution on slow devices and draw only on change where there is no GPU or with reduced motion. Without WebGL a flat drawing of the hands shows instead.
- Recordings ship as H.264 MP4 with a VP9 WebM fallback and WebP posters.

## Accessibility and fallbacks

- With `prefers-reduced-motion`, nothing moves: no reveals, recordings stay on their poster frame, and the hands rest still.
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

The production URL, https://tulasi-app-launch-v2-gg.vercel.app/, is set in `index.html`, `robots.txt` and `sitemap.xml`.

## Store links

The App Store and Google Play URLs are not public yet. Add them to `STORE_LINKS` at the top of `js/main.js`; until then the badges point to the download section.

## Cache

After changing anything in `css/` or `js/`, run `python3 tools/stamp.py` before committing. It gives each stylesheet and script link a new `?v=` value, so phones load the new files at once instead of mixing a new page with an older cached stylesheet.
