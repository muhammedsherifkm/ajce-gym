# AJCE Gym machine guides

A QR-ready guide for all 57 physical stations in the AJCE gym. Each station has a unique address and a page with setup, an illustrated looping movement cue, common mistakes, and a downloadable SVG QR code.

**Live site:** https://njansanjay.github.io/ajce-gym/

The earlier 3D room version is preserved on the `3d-envronemnt` branch.

## Local development

```sh
npm install
npm run dev
```

## Production build

```sh
npm run build
```

The Vite build creates `dist/index.html` and a real `index.html` for every station path. This allows direct QR visits on GitHub Pages. `QR_LINKS.csv` lists all addresses. Regenerate it after editing the inventory:

```sh
node scripts/export-qr-links.mjs
```

## Editing guides and videos

- `src/data.js`: physical station inventory from the photo and video survey.
- `src/catalog.js`: guide families and unique slugs.
- `src/guides.js`: setup, motion, mistakes, and cues.
- `src/motion.js`: original looping SVG motion illustrations.
- `src/videoLinks.js`: optional owner-provided YouTube links, keyed by slug.

The movement loops are schematic. They are not a video of the gym's exact equipment. Stations with uncertain identities are explicitly marked for a staff check. Do not print QR stickers for those stations until their identities are confirmed. See `EQUIPMENT.md` for the inventory.
