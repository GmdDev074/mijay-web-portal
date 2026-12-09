# OurFootwear

Women's footwear online store (frontend-only) for Pakistan. Built with React, Vite, TypeScript, Tailwind CSS, Zustand, and React Router.

**Tagline:** Every Step, Yours.

## Setup

```bash
npm install
npm run dev
```

Open http://localhost:5173

```bash
npm run build
npm run preview
```

## Deploy to Netlify

1. Push this repo to GitHub (or drag the project into Netlify).
2. Build command: `npm run build`
3. Publish directory: `dist`
4. `netlify.toml` already sets SPA redirects (`/* → /index.html`).

Or CLI:

```bash
npm run build
npx netlify deploy --prod --dir=dist
```

## Admin

- URL: `/admin`
- Open **Admin** from the site footer (or go to `/admin`).
- Username / password are set in `src/config.ts` (`ADMIN_USERNAME` / `ADMIN_PASSWORD`, defaults `admin` / `ChangeMe123`) — **change these before going live**.
- Session lasts for the browser tab session (Logout clears it).
- Edits save as a **local draft** (IndexedDB). They preview only in your browser.
- **Export site content** downloads a ZIP with `content.json` + `images/`.
- Unzip into `public/` (overwrite `content.json` and merge `images/`), commit, and redeploy so all visitors see the change.
- **Import** loads a previously exported ZIP as a draft.
- **Reset to published** discards the draft.
- If newer published content is deployed (higher `settings.contentVersion`), old drafts are discarded automatically.

## Content

- Seed data: `public/content.json`
- Images: `public/images/` (SVG placeholders — replace with your photos anytime)
- Placeholder WhatsApp / email / social links are in settings — update in Admin → Settings

## Sensible defaults (unspecified choices)

- Payment method: Cash on Delivery only via WhatsApp order message
- Guest checkout only (no accounts)
- Reels accept MP4 when you upload real videos; seed uses image posters
- Sample reviews are marked “Sample” and can be deleted in Admin
- Product grid: 2 / 3 / 4 columns (mobile / tablet / desktop)
- Free delivery threshold: Rs. 6,000; delivery fee: Rs. 250

## Stack

React 19 · Vite · TypeScript · Tailwind CSS 4 · React Router · Zustand · React Hook Form + Zod · Lucide · Framer Motion · Embla · JSZip
