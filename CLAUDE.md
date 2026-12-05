# syncgo-site: syncgo.app marketing and legal site
Static HTML served by the Cloudflare **Worker `syncgo-site` with static assets** (not Pages; verified 2026-12-05 from the
build log). Workers Builds runs `npx wrangler deploy` on every push to GitHub `smilk12/syncgo-site`, so **pushing =
publishing**. Config: `wrangler.jsonc` (repo root = the site; `.assetsignore` keeps CLAUDE.md, worker/ etc. private;
`worker/index.js` runs only for `/assets/video/*`). A `functions/` folder (Pages Functions) breaks the build: don't add one.
- `index.html`: a single page, Hebrew RTL + English (switch in `assets/js/site.js`), Rubik variable font (self-hosted in `assets/fonts`).
  Visual identity = the app's **Redesign C** (approved by Shmuel 2026-11-26): cream background, black pill buttons, pastel cards,
  3D objects (`assets/img/objects/`), the logo as a route. **Light only** (Shmuel 2026-12-05: no dark mode anywhere on the
  site; screenshots `screens/{he,en}/`; the `-dark` folders are unused). User guide: `guide.html` (+ `assets/css/guide.css`,
  `assets/js/guide.js`), he + en, sidebar contents; keep it in step with the app when features change.
  Tokens mirror `sync-gather/src/styles/_tokens.scss`. Inner pages share `assets/css/pages.css`. Prototype: `docs/design/site-2026-11/`.
  **Don't change the visual identity unless asked.** CSP allows no inline scripts: put JS in `assets/js/`.
  `assets/*` is cached for a day: when a JS/CSS file changes, bump its `?v=YYYYMMDD` in every page that loads it.
  Launch video: `assets/video/syncgo-{he,en}.mp4` (+ `-poster.webp`), 1920×1080, ~40 s with narration + music (the `-music` cuts), from `docs/design/video-2026-11/`;
  `site.js` swaps it with the language. When a video is re-rendered, bump its `?v=` in `index.html` and `site.js`.
  Videos must be "faststart" (moov before mdat): a new render → `ffmpeg -movflags +faststart` (or the scratch script
  used 2026-12-05). Seeking works through `worker/index.js` (answers Range requests with
  206; static assets alone answer 200). Check after a push:
  `curl -sI -H "Range: bytes=0-99" https://syncgo.app/assets/video/syncgo-he.mp4` → `206` + `content-range`.
- Needed for the stores: `privacy.html`, `terms.html`, `delete-account.html` (linked from index but missing).
  Each needs he + en versions (or a language switch), and it must match the app's actual data behavior.
- Contact: support@syncgo.app.
- Test locally by opening the file, or `python3 -m http.server`. Check mobile widths and RTL/LTR.
- Images: all site images live in `assets/img/` (served at `https://syncgo.app/assets/img/...`; browse them privately at
  github.com/smilk12/syncgo-site/tree/main/assets/img). Everything in this repo is **public** once pushed: only images
  meant for the public site go here. Never real user data, internal dashboards, or unreleased screens with real names/phones.
