# HALKAR AI DEVELOPERS

**Empowering Innovation Through Technology**

Official organization website and admin operations console for **HALKAR AI DEVELOPERS** — a technology, artificial intelligence, software development, innovation, and digital solutions organization based in Hargeisa, Somaliland.

## Pages & Features

- **Home** — Hero showcase with animated subtle tech backdrop, featured services bento grid, organization preview, expertise breakdown, featured projects, team preview, community CTA, and responsive footer.
- **About Us** — Story, mission, vision, core values, strategic objectives, and approach to innovation.
- **Services** — All 10 official services with interactive detail dialogs and direct inquiry links.
- **Projects** — Portfolio with category filter tabs (`AI & Machine Learning`, `Web Development`, `Mobile Applications`, `UI/UX Design`), live search, impact metrics, and Live Demo / GitHub links.
- **Our Team** — Editable directory grouped by department with bios, skills, LinkedIn, and GitHub links.
- **Our Community** — Collaboration pillars, upcoming workshops/hackathons/cohorts, and a working Join Our Community application form.
- **Blog & News** — Category filters, search, and individual article pages.
- **Contact** — Validated contact form saving straight to the backend inbox, direct contact details, social links, and an interactive Google Maps view for Hargeisa, Somaliland.
- **Admin Dashboard (`/admin`)** — Protected management console with first-run admin setup/claim flow, statistics cards, Recharts analytics, activity log, real image uploads, and full CRUD for projects, services, team members, blog posts, contact messages, community applications, and organization settings.

## Tech Stack

- **Frontend:** React 19, TypeScript, Vite, Tailwind CSS v4, Framer Motion, Lucide React, Recharts, `@vis.gl/react-google-maps`
- **Backend:** Node.js, Express 5, TypeScript (`tsx` in development, bundled ESM via `esbuild` in production), Zod validation, Multer image uploads, Helmet security headers
- **Persistence:** Atomic server-side JSON store (`data/store.json`) and uploaded media storage (`data/uploads/`). (Note: In ephemeral cloud sandboxes, container restarts reset local disk storage; external PostgreSQL/Cloudinary/SMTP placeholders are documented in `.env.example` for self-hosted deployments.)
- **Authentication:** Salted `scrypt` password hashing, `timingSafeEqual` verification, and in-memory server-verified Bearer session tokens.

## Getting Started

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Configure environment variables**
   Copy `.env.example` to `.env` and fill in any optional keys:
   - `VITE_GOOGLE_MAPS_API_KEY` — Restricted browser key for the Contact page map.
   - `ADMIN_EMAIL` / `ADMIN_PASSWORD` — Optional override for admin login. When unset, visit `/admin` to complete the one-time first-run admin setup form.
   - `VITE_GA_MEASUREMENT_ID` — Optional Google Analytics 4 ID.

3. **Run in development**
   ```bash
   npm run dev
   ```
   Opens on `http://localhost:3000`.

4. **Type-check & build for production**
   ```bash
   npm run lint
   npm run build
   npm start
   ```

## SEO & Indexing

- Dynamic `<title>`, meta description, Open Graph, and Twitter Card tags per route.
- Schema.org `Organization` JSON-LD embedded in `index.html`.
- Dynamic `/sitemap.xml` and `/robots.txt` served directly from Express.

## Notes on Google Maps Integration

- Uses `@vis.gl/react-google-maps` with `Places API (New)` text search and `AdvancedMarker`.
- Set HTTP referrer and API restrictions on your Google Maps API key in Google Cloud Console before public deployment.
