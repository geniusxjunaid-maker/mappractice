# MAPpractice

CBSE Class 10 Social Science **map practice** web tool.

- Choose **subject → chapter**, practise, see your **result**, leave.
- **No login, no history, no tracking.** Nothing is written to localStorage, sessionStorage, cookies or any server. Closing or refreshing the tab clears everything.
- Fully static site (React + Vite + Tailwind). No backend needed.

## Practice modes
| Mode | What happens |
|---|---|
| Locate | You get a name ("Mark Salal Dam"), tap the India map to place a marker. |
| Identify | A place is marked on the map, you choose its name from 4 options. |
| Mixed | Random mix of both. |

Political Science has multiple-choice questions (the CBSE syllabus has no map work in that subject).

Scoring for map questions: the marker must fall inside the accepted zone around the true place
(`POINT_RADIUS` in `src/lib/practice.ts`). Crop/state questions accept any valid state zone.

## Run locally
```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # static output in dist/
```

## Deploy
- **Cloudflare Pages** (live): connected to this repo, build command `npm run build`, output `dist`. Every push to `main` redeploys automatically. No backend or database is needed.
- Netlify also works (`netlify.toml` is included).

## Data
- `src/data/mapData.ts` – map items with pixel coordinates on the 896x1200 outline map.
- `src/data/quizData.ts` – Political Science MCQs.
- `tools/items.json` – the source list with real latitude/longitude. `tools/calib.py` projects lat/lon onto
  the (hand-drawn style) outline map using control points + spline, and renders overlays so you can check every point.
  After editing `items.json` run `python3 tools/calib.py` and regenerate `mapData.ts`.
- `tools/contrast.py` – WCAG AA contrast check for the colour tokens in `src/index.css`.

Map items follow the CBSE Class 10 prescribed list. Positions are approximate on the outline map; verify against your school's latest list.
