# Campus City

**Live:** https://hira04irshad.github.io/campus-city/

A 3D city of 734 Indian engineering colleges, built only from real, free and open data.

Districts: **IITs** (downtown), **NITs**, **IIITs & IISERs**, **State & Govt colleges**, **Private colleges**, and **Type not stated** (open data doesn't say whether these are government or private yet).

- **Height** = NIRF Engineering rank (log scale; red beacon = top 10). Short grey towers have no rank in open data yet.
- **Lit windows** = open right now (IST). Hours are typical office hours (Mon–Fri 09:00–17:30) unless an institute submits its own.
- **Hover** shows the contact card. **Click** opens the website, or, for colleges with department data, pins the card with each department and its HOD email. On phones, tap shows the card with a "Visit website" button.
- **Search** flies to an institute. **Filters** toggle districts or show only what's open.

## Run locally

```
python -m http.server 5173
```
Then open http://localhost:5173.

## Data (`data/institutes.json`)

Rebuild with `node scripts/fetch-institutes.mjs` (Node 18+, no dependencies).

| Field | Source | Licence |
|---|---|---|
| NIRF Engineering / Overall rank and year | English Wikipedia, `Infobox India university ranking` | CC BY-SA 4.0 |
| Website, location, coordinates, logo, phone/email (rare) | Wikidata | CC0 |
| City / state / address | Wikipedia university infobox | CC BY-SA 4.0 |
| List of all IITs, NITs, IIITs, IISERs | Wikidata "Institute of National Importance" (Q47531586) | CC0 |
| State govt and private colleges | Wikipedia "Engineering colleges in India by state / by city" category trees | CC BY-SA 4.0 |
| Government vs private | Infobox `type` field, then Wikidata type (public/private university…), then name (e.g. "Government Engineering College") | CC BY-SA / CC0 |

Known gaps: only colleges with a Wikipedia article are included, so many small private colleges are missing. They can be added through the submission form. Each rank is the latest year on that institute's Wikipedia page, so years range from 2021 to 2025. A few IITs and NITs (for example NIT Trichy and IIT Hyderabad) have no rank recorded there.

## Departments and HOD emails (`data/departments.json`)

Built by `node scripts/fetch-departments.mjs` (Node 18+, no dependencies). It reads each college's own website: the home page, its departments / academics / contact pages, and each department's HOD or faculty page (at most 45 pages per site, one page at a time, and it follows `robots.txt`).

- A department is listed only if the site links to it by name.
- A HOD email is kept only if the site prints it next to "HOD" / "Head of Department", or the address itself says so (for example `hodcse@...`). Hidden forms like `hod [at] college [dot] ac [dot] in` and Cloudflare-protected addresses are decoded.
- Every email keeps the URL of the page it was found on, shown as "source" on the card.

Progress is saved as it runs, so it can be stopped and started again. Useful flags: `--limit=20`, `--only=Q858662` (Wikidata id), `--refresh`, `--concurrency=6`. Sites that only load content with JavaScript, use contact forms, or don't publish emails will have few or no results.

## Community submissions

The "Add or correct" form builds a JSON entry. Set `CONFIG.githubRepo` in `app.js` to `"user/repo"` to receive entries as GitHub issues, which gives you a free moderation queue. To approve a submission, paste its JSON into the array in `data/submissions.json`. Matching names update the existing building; new names add one.
