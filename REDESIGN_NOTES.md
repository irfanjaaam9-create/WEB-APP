# MachineGate website redesign (December 2026)

## What changed
- New public frontend: header with mega menus, full-screen hero slider (photos + video),
  product category slider, factory-visit media carousel, scroll animations, new footer.
- Positioning rewritten: MachineGate is a China-based sourcing and export partner
  (not a factory, not "independent from factories").
- New product pages under `/equipment`:
  wood pallet machines, roll forming, hematology analyzers, biomass pellet lines,
  poultry equipment, fiber laser cutting, other industrial equipment.
  Content lives in `src/lib/catalog.ts`. Categories added in Admin → Machinery with the
  same slug are merged in; Admin → Products with `category` = slug appear on that page.
- Old `/machinery/...` URLs redirect to `/equipment/...` (see `next.config.ts`).
- Services, About, Projects, Contact and policy pages rebuilt in the same design.
- Contact form now saves every field (country, product line, budget, stage, delivery date,
  supplier, deposit/balance, attachment up to 8 MB to Cloudinary `inquiries/`).
  New fields show in Admin → Inquiries.
- Leftover oxygen-equipment template text can no longer appear on the site
  (`src/lib/public-data.ts` filters it, and model defaults were replaced).
- Public pages still render if MongoDB is unreachable (they fall back to defaults).
- Media in `public/media/` are from MachineGate factory visits; supplier branding was
  blurred or cropped out.

## Security changes
- Removed the hard-coded default admin password from `src/lib/init-admin.ts` and
  `scripts/seed-admin.js`. A first admin is only created when `ADMIN_EMAIL` and
  `ADMIN_PASSWORD` (12+ characters) are set in the environment.
- An existing admin account in the database is NOT changed. If the old default
  password was never changed, change it now in Admin → Site Settings.
- Rotate the MongoDB, Cloudinary and SESSION_SECRET values if `.env` was ever shared.

## Environment variables
MONGODB_URI, CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY, CLOUDINARY_API_SECRET,
SESSION_SECRET, NEXT_PUBLIC_SITE_URL, optional ADMIN_EMAIL / ADMIN_PASSWORD.

## Run
npm install && npm run build && npm start
