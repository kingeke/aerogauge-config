# AeroGauge website and update config

Published with GitHub Pages at <https://kingeke.github.io/aerogauge-config/>:

- `/`: the AeroGauge product page (`src/Landing.tsx`, `src/landing.css`, images in `public/img/`).
  Store links are at the top of `Landing.tsx`: set `APP_STORE_URL` once the iOS app is live.
- `/privacy/`: privacy policy (`src/Privacy.tsx`).
- `/status/`: the current update rules, for the developer (not linked from the site).
- `/config.json`: the remote "force update" rules the app reads.
- `/i18n/<code>.json`: the app's texts in every language except English
  (`public/i18n/`). Edit and push to `main` to change wording without an app
  release. Keep the keys and `{0}` placeholders as they are; English and the
  full rules are in the app repo (CLAUDE.md, "Languages").

**To change the update rules, edit [`src/config.ts`](src/config.ts) and push to `main`.**
GitHub Actions builds the site and republishes `config.json` (about a minute).

```bash
npm install
npm run dev     # http://localhost:5173/aerogauge-config/  (and /config.json)
npm run build   # dist/ including config.json
```
