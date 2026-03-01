ZDMF (Zion Deaf Ministry Fellowship) Church – Website
=====================================================

Modern, responsive Next.js website for ZDMF Church with sections and pages for About, Locations, Upcoming Worship, Gallery, Videos, Give, and Contact. Built with the App Router, TypeScript, and Tailwind CSS.

Quick Start (macOS)
-------------------

```bash
npm install
npm run dev
```

Then open http://localhost:3000

Project Structure
-----------------

- app/: App Router pages and routes
	- page.tsx: One-page landing with all sections (hero, about, locations, worship, gallery, videos, give, contact)
	- about/, locations/, worship/, gallery/, videos/, give/, contact/: Dedicated pages
- components/: UI components for each section, header, footer, cards
- content/: Edit site content (church info, locations, events, media)

Edit Content
------------

- Church details: src/content/church.ts
- Locations: src/content/locations.ts
- Upcoming services: src/content/events.ts
- Gallery & videos: src/content/media.ts

Notes
-----

- Contact form uses a mailto: link (no backend). Replace contact@zdmf.example in `ContactForm.tsx`.
- Gallery uses Unsplash images. You can replace with your own; update `next.config.ts` to allow domains.
- Give links are placeholders. Replace with your real PayPal URL and bank/UPI details.

Scripts
-------

- `npm run dev`: Start dev server
- `npm run build`: Production build
- `npm start`: Run production build
