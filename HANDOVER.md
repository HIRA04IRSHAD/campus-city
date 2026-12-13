# Campus City handover

Last updated 2026-12-13.

## What this is

A 3D city (Three.js, plain static site, no build step) of Indian engineering colleges.

- Building height = NIRF Engineering rank (log scale, red beacon on top 10).
- Lit windows = open now in IST.
- Hover shows a contact card, click opens the website, search flies to a college, district filters.
- "Add or correct" form opens a pre-filled GitHub issue labelled `submission`.

The audience is students looking for internships (IITs, NITs, startups) and job seekers looking for startups and companies.

- Repo: https://github.com/HIRA04IRSHAD/campus-city (public)
- Live: https://hira04irshad.github.io/campus-city/ (GitHub Pages, served from `main`)

## Rules from the owner

1. **Real data only.** No sample, placeholder or made-up data in anything committed. Test fixtures stay out of the repo.
2. **Free and open sources only.** No paid datasets, and no sources whose terms forbid reuse.
3. **Claude must not appear in commits.** Author commits as the repo owner (same identity as the existing commits) and add no `Co-Authored-By` line. A hook in the cloud environment asks for commits to be re-authored as Claude, and the owner overruled it.
4. **Finish the institution sector before starting startups and companies.**

## Files

| Path | What it is |
|---|---|
| `index.html`, `app.js`, `style.css` | The site. Three.js 0.170 from jsDelivr via importmap. |
| `data/institutes.json` | 734 colleges. Built by `scripts/fetch-institutes.mjs` from Wikipedia ranking infoboxes (NIRF) and Wikidata (website, location, logo). |
| `data/submissions.json` | Approved community entries, merged by name at load time. Approve by pasting the issue's JSON here. |
| `data/departments.json` | Departments and HOD emails. **Currently empty**: the scraper has not been run on real sites yet. |
| `scripts/fetch-institutes.mjs` | Rebuilds `institutes.json`. Needs Wikipedia and Wikidata access. |
| `scripts/fetch-departments.mjs` | Department / HOD email scraper (see below). |

Run the site locally with `python -m http.server 5173` in the repo folder.

## Data today

- 734 colleges: 23 IITs, 31 NITs, 37 IIITs and IISERs, 243 state/govt, 248 private, 152 type not stated.
- 593 have a website. 188 have a NIRF rank. Some known ones are missing a rank (NIT Trichy, IIT Hyderabad).
- Opening hours are a placeholder (Mon to Fri 09:00 to 17:30), marked "not verified".
- Phone and email from open data are almost empty.
- Govt/private classification follows Wikipedia and may be debatable (for example BIT Patna is listed as govt).

## Department and HOD email scraper

`node scripts/fetch-departments.mjs` (Node 18+, no dependencies). Flags: `--limit=20`, `--only=<wikidata id>`, `--refresh`, `--concurrency=6`. It saves progress as it goes and resumes.

How it works:
- Reads the home page, then pages whose link text looks like departments / academics / contact, then each department page and its HOD / faculty / contact subpages. At most 45 pages per site, one at a time per site, 600 ms apart. Follows `robots.txt`.
- A department counts only if the site links to it by a recognised name (list in `DEPARTMENTS` at the top of the script).
- An email counts as a HOD email only if the page labels it HOD / Head of Department nearby, or the address says so (`hodcse@`, `cse.hod@`). Decodes `[at]` / `[dot]` styles and Cloudflare-protected emails.
- Each email stores its source page. The card shows it as "source".

Status: tested only against a local mock site (it found departments, decoded emails, and respected robots.txt). **Never run against real college websites**, because the cloud session's network blocks them. Expect partial coverage, perhaps a third to half of the colleges: many sites render with JavaScript, use contact forms, or publish no emails. Review the output before relying on it, especially emails assigned to the wrong department.

Site side (already done): a college with departments shows "Depts: N listed, M with HOD email" on hover. Clicking pins the card with the department list, HOD name, mailto link and source link, plus the Visit website button. Colleges without departments still open their website on click.

## Blockers when this was handed over

1. **Commit `fc3d332` is not pushed.** The cloud session lost GitHub access (push got 403). Fix: reconnect GitHub at https://claude.ai/connect-github and make sure the Claude GitHub App is installed on the repo. Then push to `main`. This handover file is in a second commit on top of it.
2. **The cloud session cannot reach college websites, Wikipedia, Wikidata or the live site.** Its network is limited, and the owner declined both switching it to unrestricted and using GitHub Actions. So the scrapers must run on the owner's laptop (HIRA04), either by the owner or by Claude once that laptop is connected through Remote Control. On the last check HIRA04's folder "project 4th year" was not available to cloud sessions. Likely fixes: update the Claude desktop app, turn on Remote Control, or make sure the folder isn't inside a hidden folder.

## Open items, in rough priority

1. Push the pending commits.
2. Run `fetch-departments.mjs` on all 593 sites, review the results, commit `data/departments.json`.
3. **QS / THE / ARWU ranks (awaiting the owner's yes).** The plan is to read them from the same Wikipedia ranking infobox `fetch-institutes.mjs` already uses, not from the QS website (QS terms forbid reuse and the full data is paid). Show them on the card with the year and "per Wikipedia", and keep height on NIRF. Also proposed: a new "Universities" district for QS-ranked Indian universities not in the city yet (for example IISc, Delhi University). Only about 50 to 60 Indian institutes are QS ranked.
4. Fill missing NIRF ranks. The owner could save the official NIRF 2025 Engineering page into `data/` for parsing, since nirfindia.org blocks automated downloads.
5. Real opening hours, from institute submissions.
6. Measure frame rate on a low-end laptop and a phone.
7. After the institution sector: startups and companies (internships and jobs).
