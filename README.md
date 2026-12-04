# The Business Life Simulation

A 100-level browser game. Each level is one day: you read a story, learn a business idea, solve 3 challenges and reflect.
Chapters: Business Foundations, Accounting, Corporate Finance, Economics, Marketing, Sales, Operations, HR, Entrepreneurship, Analytics and Strategy.

No build step, no server, no dependencies. Plain HTML + CSS + JavaScript.

## Run on your computer
Double-click `index.html`. That's it.

## Deploy to GitHub Pages (free)
1. Create a new repository on github.com (for example `business-life-sim`), public.
2. Upload ALL files from this folder (keep the folders `css`, `js`, `docs`, `tools`, `.github`).
   - Easiest way: on the new repo page click **uploading an existing file**, drag the folder contents in, then **Commit changes**.
   - Make sure the hidden folder `.github/workflows/pages.yml` is uploaded too.
3. Go to **Settings → Pages**. Under **Build and deployment → Source**, choose **GitHub Actions**.
4. Open the **Actions** tab. Wait for "Deploy to GitHub Pages" to turn green (about 1 minute).
5. Your game is live at `https://YOUR-USERNAME.github.io/business-life-sim/`.

If you cannot upload the hidden `.github` folder: in Settings → Pages choose **Deploy from a branch → main → / (root)** instead. The game works the same.

## Files
| Path | What it does |
| --- | --- |
| `index.html` | Page shell |
| `css/style.css` | Look and feel (light and dark mode, mobile friendly) |
| `js/data.js` | All 100 levels (story, learn, 3 challenges, background id) |
| `js/art.js` | Simple-shape art: 10 backgrounds, character, expressions |
| `js/state.js` | Saving progress and XP rules |
| `js/app.js` | Screens: home, map, level flow, result |
| `tools/` | Python scripts that rebuilt `data.js` from your Word file |
| `docs/` | Architecture, UX flow and art guide |

## Changing content
Edit `js/data.js` (one object per level) or re-run the scripts in `tools/` after changing the Word file.
To change a colour or shape, edit `js/art.js`. To change XP values, edit `XP` in `js/state.js`.
