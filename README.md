# Campus City

**Live:** https://hira04irshad.github.io/campus-city/

A 3D city of 2,471 Indian colleges and universities, built only from real, free and open data: 2,248 universities and colleges from Wikipedia and Wikidata, plus 223 more institutions that appear in the official NIRF India Rankings 2025.

Districts: **IITs** (downtown), **NITs**, **IIITs & IISERs**, **State & Govt colleges**, **Private colleges**, **Universities**, **Medical & dental**, **Management**, **Pharmacy**, **Law**, **Agriculture**, and **Type not stated** (open data doesn't say whether these are government or private yet).

- **Rank by** picks the ranking that sets building height and the order of each district: the 16 official NIRF 2025 lists (Engineering, Overall, Universities, Research, Innovation, State public universities, Management, Medical, Dental, Pharmacy, Law, Architecture, Agriculture, SDG, Open universities, Skill universities), and from Wikipedia the latest NIRF ranks, QS World / Asia, THE World / Asia, ARWU and Indian magazine rankings. The city re-sorts so the best ranked stand tallest in the middle of each district.
- **Height** = rank in the chosen list (log scale; the top of the list is wider and carries a red beacon, scaled to the list's length). Short grey towers are not in the selected ranking. NIRF publishes exact ranks at the top and bands (for example 101-150) further down; a band is shown as the band and sorts at its midpoint.
- **Ranked list** under the selector shows every institute in that ranking, best first. Click one to fly to it. "Show only institutes in this ranking" hides the rest. The choice is kept in the URL (`?rank=QS_W`, `?rank=NIRF25_engineering`), so a view can be shared.
- The card lists every ranking the institute appears in, with the year, and highlights the selected one.
- **Lit windows** = open right now (IST). Hours are typical office hours (Mon–Fri 09:00–17:30) unless an institute submits its own.
- **Hover** shows the contact card. **Click** opens the website, or, for the colleges with department data (NIRF Engineering 2025 and NIRF Overall 2025 ranks 1 to 200), pins the card with each department and its head's email. On phones, tap shows the card with a "Visit website" button.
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
| Every rank and its year (NIRF, QS, THE, ARWU, Outlook, India Today, Business Today, FT, The Economist) | English Wikipedia, `Infobox India university ranking`, which cites each ranking body | CC BY-SA 4.0 |
| List of universities in India | Wikidata (any subclass of "university", country India, not dissolved) and Wikipedia's central / state / deemed / private university categories | CC0 / CC BY-SA 4.0 |
| University type (central, state, deemed, private) | Wikipedia university category, then Wikidata type, then the infobox `type` field | CC BY-SA / CC0 |
| Website, location, coordinates, logo, phone/email (rare) | Wikidata | CC0 |
| City / state / address | Wikipedia university infobox | CC BY-SA 4.0 |
| Institutes of National Importance (IITs, NITs, IIITs, IISERs, IIMs, AIIMS…) | Wikidata "Institute of National Importance" (Q47531586) | CC0 |
| State govt and private colleges | Wikipedia "Engineering colleges in India by state / by city" category trees | CC BY-SA 4.0 |
| Government vs private | Infobox `type` field, then Wikidata type (public/private university…), then name (e.g. "Government Engineering College") | CC BY-SA / CC0 |

## Rankings (`data/rankings.json`)

Rebuild with `node scripts/build-rankings.mjs` (Node 18+, no dependencies). Add `--matches` to print which NIRF names were matched to existing buildings, and `--unmatched` to print ambiguous names and duplicates.

| Field | Source | Licence |
|---|---|---|
| NIRF 2025 ranks and bands for all 16 lists | Official tables at https://www.nirfindia.org/Rankings/2025/Ranking.html (Ministry of Education, Government of India), saved as text in `data/nirf-2025/` | Published openly by the Government of India |

NIRF names are matched to existing buildings by exact name in the same state, by a short name in the same state and city, or by the hand-checked entries in `data/nirf-2025/aliases.json`. Anything not matched gets its own building, typed by the list it appears in (a university list puts it in Universities, a medical list in Medical, and so on). Its government or private status is not stated by NIRF. A few names that may be existing buildings under another name were left as separate buildings rather than guessed (for example Manav Rachna and Cummins College).

QS, THE and ARWU ranks are read from Wikipedia, not from the ranking bodies' own sites, whose terms forbid reuse. Known gaps: only institutes with an English Wikipedia article are included, so many small private colleges are missing. They can be added through the submission form. Each rank is the latest year on that institute's Wikipedia page, so years differ between institutes. A few IITs and NITs (for example NIT Trichy and IIT Hyderabad) have no rank recorded there.

## Departments and HOD emails (`data/departments.json`)

Departments and their heads for 376 colleges, read from each college's own website on 2026-12-13 and 14: 287 of the 300 colleges in NIRF Engineering 2025, 41 of the 42 colleges in the NIRF Overall 2025 top 100 that are not in the Engineering list, and 48 of the 53 colleges in the NIRF Overall 2025 101-150 and 151-200 bands that had none. In all 6,186 departments, 2,463 with the head's email. Every entry links to the page it was published on, and nothing was guessed: if a page didn't name a head or give an email, the field is empty. Colleges run by schools show the head as Dean, Director, Chair, Chairperson, Program Chair or Professor-in-charge, as the college's own page titles them. Colleges with missing or doubtful entries are listed in `data/departments-review.md` for checking by hand.

Entries are keyed by building id: `{"institutes": {"Q858662": {"checkedAt": "YYYY-MM-DD", "headTitle": "HOD (optional, e.g. Dean)", "departments": [{"name": "...", "url": "...", "hod": {"name": "...", "email": "...", "source": "page the name or email is published on"}}]}}}`. `name` and `email` are each optional; `email` can hold two addresses separated by a comma.

## Community submissions

The "Add or correct" form builds a JSON entry. Set `CONFIG.githubRepo` in `app.js` to `"user/repo"` to receive entries as GitHub issues, which gives you a free moderation queue. To approve a submission, paste its JSON into the array in `data/submissions.json`. Matching names update the existing building; new names add one.
