# Arihant Taxi Service — landing page

React 19 + Vite + Tailwind v4. Pre-rendered to static HTML at build time (full SEO, Lighthouse 100).

## Run
```bash
npm install
cp .env.example .env      # paste your Apps Script URL
npm run dev               # local dev (downloads the photos first)
npm run build             # → dist/ (upload this folder to any host)
```

## Photos
`npm run build` first runs `npm run images`, which downloads the free Wikimedia Commons photos listed in
`src/config.js` (PHOTOS) and saves optimised WebP files to `public/images/`. Files already there are kept,
so to use your own fleet photo just drop in e.g. `public/images/innova-800.webp` + `innova-480.webp` (3:2).
- Force Urbania has no free photo: add `urbania-800.webp` + `urbania-480.webp` and set `photo: 'urbania'`
  on the Urbania entry in `FLEET`. Until then the card shows a drawing.
- Photo credits are shown in the footer (required by the CC BY / BY-SA licences) and saved to `public/images/CREDITS.md`.

## Connect the form to Google Sheets
1. Create a Google Sheet → Extensions → Apps Script.
2. Paste `google-apps-script/Code.gs`, save.
3. Deploy → New deployment → type **Web app** → Execute as **Me** → Who has access **Anyone** → Deploy, allow access.
4. Copy the `/exec` URL into `.env` as `VITE_SHEET_URL`, then `npm run build`.
   Leads land in a **Leads** tab. Without a URL, the form falls back to opening WhatsApp with the details.
   After editing the script, use Deploy → Manage deployments → Edit → New version (the URL stays the same).

## Edit content
Everything (phone, email, city, routes, fleet, FAQs) is in `src/config.js`.
Title/meta tags are in `index.html`. Add a 1200×630 `public/og.png` for social sharing.

## Hosting
Any static host: Netlify, Vercel, Cloudflare Pages, Hostinger (upload `dist/`).
