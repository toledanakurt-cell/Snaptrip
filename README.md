# SnapTrip

A responsive, front-end camera rental and quotation prototype for SnapTrip. The app is built with semantic HTML, CSS and native JavaScript modules, with no framework or build step.

## Run locally

From this folder, start the included static server:

```powershell
node server.mjs
```

Then open [http://localhost:4173](http://localhost:4173). Stop the server with `Ctrl+C`.

The page uses Google Fonts and photography hosted by Unsplash, so those visual assets need an internet connection. The quote, contact and tracking interfaces are demonstration-only and do not send or store data. Pricing, availability, deposits, identity checks, courier arrangements and booking confirmation require manual confirmation.

## Main files

- `index.html` — semantic site structure and accessible form controls
- `styles.css` — SnapTrip design system, responsive layouts and reduced-motion support
- `src/data.js` — brand values, four official bundles, rental presets and FAQ copy
- `src/app.js` — catalog rendering, bundle details, booking summary, form validation and demo interactions
- `server.mjs` — tiny local static server for previewing the site
