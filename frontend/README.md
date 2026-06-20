# YES Properties — Frontend (Demo Build)

A React (Vite) + Tailwind CSS frontend for a multi-role real estate platform, built against the YES Properties project brief. Runs entirely on mock data stored in `localStorage` — no backend required to preview.

## Run it

```bash
npm install
npm run dev
```

Open `http://localhost:5173`.

## Demo accounts

| Role | Email | Password |
|---|---|---|
| Admin | admin@yesproperties.com | Admin@123 |
| Agent | agent@yesproperties.com | Agent@123 |
| Customer | client@yesproperties.com | Client@123 |

Or register a new account from `/register` — new accounts get the `CUSTOMER` role automatically.

## What's built

**Public site**
- Home (editorial hero, categories, featured listings, testimonials)
- Property listings with filters (category, status, city, price, beds, baths) and sorting
- Property detail (gallery, spec strip, mortgage calculator, Leaflet map, agent card, inquiry + inspection scheduling)
- Property comparison (add up to 3 from any card, compare side-by-side)
- About, Investments, Blog (list + detail), Contact

**Customer account area**
- Profile, Favorites, My Inquiries, My Inspections

**Agent dashboard**
- Overview, My Listings (create/edit), Inquiries, Inspections — all scoped to the logged-in agent

**Admin dashboard**
- Overview, Properties (full CRUD), Users (read-only list), Inquiries, Inspections, Analytics (charts via Recharts)

## Architecture notes

- **Mock API layer** (`src/api/mockApi.js`) mirrors real REST endpoint shapes (`{ data, pagination }`), so swapping in a real backend later means rewriting this one file, not every page.
- **Persistence**: favorites, inquiries, inspections, registered users, and any admin/agent edits to properties are saved to `localStorage`, so state survives a page refresh during a demo.
- **Maps**: uses Leaflet + OpenStreetMap tiles (no API key required) rather than Google Maps, to keep the demo zero-config. Swapping to Google Maps later is a contained change in `PropertyMap.jsx`.
- **Design system**: warm stone/terracotta/sage palette, Fraunces (display) + Inter (body) + JetBrains Mono (data/specs) — see `tailwind.config.js` and `src/index.css`. The recurring "spec strip" (mono-font beds/baths/size bar) is the signature visual element tying listings, detail pages, and comparisons together.

## Known limitations (demo scope)

- No real backend — this is a frontend-only build with mock data, intended for review/pitch purposes
- Admin "Users" page is read-only (no suspend/edit actions wired up)
- Profile editing is display-only in the Account page
- Image uploads aren't implemented; properties use stock Unsplash imagery
