# Campus City

**Live:** https://hira04irshad.github.io/campus-city/

A 3D city of 1,160 Indian colleges and universities, built only from real, free and open data: 734 engineering colleges from Wikipedia and Wikidata, plus 426 more institutions that appear in the official NIRF India Rankings 2025.

Districts: **IITs** (downtown), **NITs**, **IIITs & IISERs**, **State & Govt colleges**, **Private colleges**, **Universities**, **Medical & dental**, **Management**, **Pharmacy**, **Law**, **Agriculture**, and **Type not stated** (open data doesn't say whether these are government or private yet).

- **Ranking picker**: choose any of the 16 NIRF 2025 lists (Engineering, Overall, Universities, Research, Innovation, State public universities, Management, Medical, Dental, Pharmacy, Law, Architecture, Agriculture, SDG, Open universities, Skill universities) or the older Wikipedia NIRF Engineering ranks. The city re-sorts so the best ranked stand tallest in the middle of each district, and the panel lists every ranked institution in order (click one to fly to it). Tick "Show only institutions in this ranking" to hide the rest.
- **Height** = rank in the chosen list (log scale; red beacon = top of the list). Short grey towers are not ranked in that list. NIRF publishes exact ranks at the top and bands (for example 101-150) further down; a band is shown as the band and sorts at its midpoint.
- **Lit windows** = open right now (IST). Hours are typical office hours (Mon–Fri 09:00–17:30) unless an institute submits its own.
- **Hover** shows the contact card. **Click** opens the website, or, for the top 200 NIRF Engineering colleges, pins the card with each department and its head's email. On phones, tap shows the card with a "Visit website" button.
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

## Rankings (`data/rankings.json`)

Rebuild with `node scripts/build-rankings.mjs` (Node 18+, no dependencies). Add `--matches` to print which NIRF names were matched to existing buildings, and `--unmatched` to print ambiguous names and duplicates.

| Field | Source | Licence |
|---|---|---|
| NIRF 2025 ranks and bands for all 16 lists | Official tables at https://www.nirfindia.org/Rankings/2025/Ranking.html (Ministry of Education, Government of India), saved as text in `data/nirf-2025/` | Published openly by the Government of India |

NIRF names are matched to existing buildings by exact name in the same state, by a short name in the same state and city, or by the hand-checked entries in `data/nirf-2025/aliases.json`. Anything not matched gets its own building, typed by the list it appears in (a university list puts it in Universities, a medical list in Medical, and so on). Its government or private status is not stated by NIRF. A few names that may be existing buildings under another name were left as separate buildings rather than guessed (for example GITAM, Manav Rachna, Cummins College).

QS, THE and ARWU world rankings are not included: their own data is paid or forbids reuse, and no free, consistent copy was reachable.

Known gaps: only colleges with a Wikipedia article are included, so many small private colleges are missing. They can be added through the submission form. Each rank is the latest year on that institute's Wikipedia page, so years range from 2021 to 2025. A few IITs and NITs (for example NIT Trichy and IIT Hyderabad) have no rank recorded there.

## Departments and HOD emails (`data/departments.json`)

Departments and their heads for 194 of the top 201 colleges in NIRF Engineering 2025 (ranks 1 to 100 and the 101-150 and 151-200 bands), read from each college's own website on 2026-12-13: 2,133 departments, 1,124 with the head's email. Every entry links to the page it was published on, and nothing was guessed: if a page didn't name a head or give an email, the field is empty. Colleges run by schools show the head as Dean, Director, Chair, Chairperson or Program Chair, as the college's own page titles them. Colleges with missing or doubtful entries are listed in `data/departments-review.md` for checking by hand.

Entries are keyed by building id: `{"institutes": {"Q858662": {"checkedAt": "YYYY-MM-DD", "headTitle": "HOD (optional, e.g. Dean)", "departments": [{"name": "...", "url": "...", "hod": {"name": "...", "email": "...", "source": "page the name or email is published on"}}]}}}`. `name` and `email` are each optional; `email` can hold two addresses separated by a comma.

## Community submissions

The "Add or correct" form builds a JSON entry. Set `CONFIG.githubRepo` in `app.js` to `"user/repo"` to receive entries as GitHub issues, which gives you a free moderation queue. To approve a submission, paste its JSON into the array in `data/submissions.json`. Matching names update the existing building; new names add one.
