# Gensun Battery Website

A responsive React + Vite product catalogue with individual battery detail routes, model-specific WhatsApp enquiries, direct calls and Google Maps location.

## Run locally

1. Install Node.js (LTS).
2. Extract this ZIP.
3. Open a terminal in this project folder.
4. Run:

```bash
npm install
npm run dev
```

5. Open the local URL printed by Vite.

## Production test

```bash
npm run build
npm run preview
```

The production files are generated in `dist/`.

## Deploy to Vercel

1. Push this project folder to a GitHub repository.
2. In Vercel, choose **Add New → Project** and import the repository.
3. Framework preset: **Vite** (usually detected automatically).
4. Build command: `npm run build`
5. Output directory: `dist`
6. Deploy.

`vercel.json` includes a rewrite so direct visits to individual product URLs work on Vercel.

## Change product photos later

The included files are labeled SVG placeholders so the site works immediately. Replace the image files in `public/images/batteries/` with your real product photographs. You can keep the exact filenames (including `.jpg.svg`) or update the matching `image` path in `src/data.js` to your chosen `.jpg`/`.webp` filename. Current placeholder files:

- `model-65.jpg.svg`
- `model-80.jpg.svg`
- `model-88.jpg.svg`
- `model-100.jpg.svg`
- `model-135.jpg.svg`
- `model-150.jpg.svg`
- `model-180.jpg.svg`

Use actual Gensun battery photographs. Recommended: landscape or square image, well-lit, plain background, product fully visible. JPG or WebP is suitable. If using another extension, update the matching `image` path in `src/data.js`.

The homepage banner uses `public/images/hero-battery.svg`. Replace it with a real banner later by changing the `heroImage` value in `src/data.js`.

The extracted logo from the supplied price-list image is `public/images/gensun-logo.jpg`. For a sharper result, replace it with the original transparent PNG/SVG logo if available.

## Change business details, prices and WhatsApp

Edit `src/data.js`. Product prices, warranty, phone numbers, address, Maps link and WhatsApp message template are centralized there.

Current WhatsApp behaviour: every product detail page offers WhatsApp enquiries to both listed numbers. Each message includes the selected model, listed price and a request for price confirmation and vehicle-fitment guidance.

## Important product information note

Only model, listed price and 36-month warranty were supplied in the price list. Battery Ah capacity, dimensions and vehicle compatibility have intentionally not been invented. Add those details to `src/data.js` only after confirming them.

## Brand colours

Brand palette: white `#FFFFFF` and Gensun red `#F01E2C`. Call buttons are blue and WhatsApp buttons are green as requested.
