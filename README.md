# Dapur Pondok
Static web app, no build step, no server, no API keys.

Host: upload this folder to any HTTPS static host (Netlify Drop, GitHub Pages, Cloudflare Pages).
iPhone: open the link in Safari, then Share > Add to Home Screen. Do this before saving recipes.

- data.js: ingredient prices and recipes (add a line to add a dish)
- app.js: planner, shopping list, photos (Wikipedia article images, fetched on the phone)
- Saved data stays in the phone's browser storage; it does not sync between phones.
- After changing files, bump the cache name in sw.js if old versions stick around offline.
