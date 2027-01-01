# Dapur Pondok
Static web app, no build step, no server, no API keys.

Host: upload this folder to any HTTPS static host (Netlify Drop, GitHub Pages, Cloudflare Pages).
iPhone: open the link in Safari, then Share > Add to Home Screen. Do this before saving recipes.

- data.js: ingredient prices and recipes (add a line to add a dish)
- app.js: planner, shopping list, new recipes via Gemini API (each user pastes their own key; never commit a key)
- art.js: dish drawings
- Saved data stays in the phone's browser storage; it does not sync between phones.
- After changing files, bump the cache name in sw.js if old versions stick around offline.
