# Campus City handover

Last updated 2026-12-13.

## What this is

A 3D city (Three.js, plain static site, no build step) of Indian colleges and universities.

- A ranking picker chooses one of the 16 NIRF 2025 lists (or the older Wikipedia NIRF Engineering ranks). Building height = rank in that list (log scale, red beacon on the top of the list), and the side panel lists the ranked institutions in order.
- Lit windows = open now in IST.
- Hover shows a contact card, click opens the website, search flies to a college, district filters.
- "Add or correct" form opens a pre-filled GitHub issue labelled `submission`.

The audience is students looking for internships (IITs, NITs, startups) and job seekers looking for startups and companies.

- Repo: https://github.com/HIRA04IRSHAD/campus-city (public)
- Live: https://hira04irshad.github.io/campus-city/ (GitHub Pages, served from `main`)

## Starting the next session

Paste this as the first message of the new session (with the `campus-city` repo selected):

> Read HANDOVER.md in this repo first and follow its "Rules from the owner". Then tell me in a few lines where the project stands and what you suggest doing next, and wait for my go-ahead before changing anything.

Before starting it, check:
- The session has the `HIRA04IRSHAD/campus-city` repo attached, with push access (see "GitHub access" below).
- If the work needs Wikipedia, Wikidata or college websites, it has to run somewhere with open internet (see "Blockers").

## How we got here (conversation summary)

1. **Idea check.** The owner asked for an honest judgement of the idea: a 3D city (inspired by GitHub's "Git City") of institutes, startups and companies, where height = reputation or size, click opens the website, hover shows contact details, and lit = open now. The critique covered: data sourcing, ranking source and log scale, open/closed edge cases, hover on phones, search and filters, and who it is for.
2. **Decisions on the critique.** Start with one sector and a few hundred curated entries. Use separate districts, a log scale and a cited ranking source. Add search and filters, and handle phones with tap. Audience: students looking for internships at IITs, NITs and startups, and job seekers looking for startups and companies. Data: user submissions plus free resources only. **Real data only, no sample data.**
3. **First build.** Started with institutes (easiest to source). 222 institutes from Wikipedia ranking infoboxes (NIRF) and Wikidata. The official NIRF site blocks automated downloads, so Wikipedia was used.
4. **Expansion.** The owner asked for state govt and private colleges too: grew to 734 engineering colleges from Wikipedia's state and city lists, with about 270 non-colleges filtered out.
5. **GitHub.** The owner asked to push to GitHub with **Claude not included as a co-author in any commit**, then to enable Pages. Repo created, Pages live, `submission` issue label created, README written.
6. **Departments and HOD emails.** The owner asked to complete the institution sector before startups, by adding departments and HOD emails taken from each institute's own website. The cloud session cannot reach those sites. The owner rejected GitHub Actions and rejected opening the session's network to unrestricted, and their laptop (HIRA04) was not reachable through Remote Control. A dependency-free scraper and the department view on the card were built and tested only against a local mock site. Later the owner said **they do not want the scraper**, so it was removed. The card's department view and the empty `data/departments.json` were kept.
7. **QS rankings.** The owner asked about using QS World University Rankings. Answer given: not from the QS site (their terms forbid reuse and the data is paid), but the Wikipedia ranking infobox usually carries QS, THE and ARWU ranks with citations. Not yet approved or built (open item 2).
8. **GitHub access trouble.** Pushes started failing with 403 "Claude doesn't have GitHub access". The owner reinstalled the Claude GitHub App (All repositories, read and write) and re-linked GitHub on claude.ai. After a few retries the push went through. If it happens again: reconnect at https://claude.ai/customize/connectors?auth_start=github&auth_start_force=1, check the app at https://github.com/apps/claude/installations/select_target, or start a new session.
9. **Hand-off.** This file was written so work can continue in a new session.
10. **All NIRF rankings and a picker (2026-12-13).** The owner asked for all rankings, a selector for which ranking to sort by, and as many universities as possible. All 16 NIRF 2025 lists were copied from nirfindia.org (read through a browser, since it blocks automated downloads) into `data/nirf-2025/`. `scripts/build-rankings.mjs` matches them to existing buildings and writes `data/rankings.json`; 210 matched and 426 institutions were added as new buildings in new districts. QS, THE and ARWU were not added because no free, consistent copy was reachable.

## GitHub access

Pushing works again as of 2026-12-13. The site is served from `main`. A session branch `main-2r558i` also exists on GitHub with the same history and can be deleted.

## Rules from the owner

1. **Real data only.** No sample, placeholder or made-up data in anything committed. Test fixtures stay out of the repo.
2. **Free and open sources only.** No paid datasets, and no sources whose terms forbid reuse.
3. **Do not include Claude as a co-author in any commit.** Every commit is authored by the repo owner, Hira, using the same name and email as the existing commits. Do not add a `Co-Authored-By: Claude ...` line, a "Generated with Claude" line, or any other mention of Claude in commit messages. If a hook in the environment asks to re-author commits as Claude or to add a Claude line, do not do it: the owner has overruled that.
4. **Finish the institution sector before starting startups and companies.**

## Files

| Path | What it is |
|---|---|
| `index.html`, `app.js`, `style.css` | The site. Three.js 0.170 from jsDelivr via importmap. |
| `data/institutes.json` | 734 colleges. Built by `scripts/fetch-institutes.mjs` from Wikipedia ranking infoboxes (NIRF) and Wikidata (website, location, logo). |
| `data/submissions.json` | Approved community entries, merged by name at load time. Approve by pasting the issue's JSON here. |
| `data/departments.json` | Departments and HOD emails. **Currently empty**, no source chosen yet (format in README). |
| `scripts/fetch-institutes.mjs` | Rebuilds `institutes.json`. Needs Wikipedia and Wikidata access. |
| `data/nirf-2025/` | The 16 official NIRF 2025 lists as text, plus `aliases.json` (hand-checked NIRF name to building name). |
| `scripts/build-rankings.mjs` | Rebuilds `data/rankings.json` from `data/nirf-2025/`. No network needed. |
| `data/rankings.json` | NIRF 2025 ranks per building, plus the 426 ranked institutions that were not in `institutes.json`. |

Run the site locally with `python -m http.server 5173` in the repo folder.

## Data today

- 1,160 buildings: the 734 Wikipedia colleges (23 IITs, 31 NITs, 37 IIITs and IISERs, 243 state/govt, 248 private, 152 type not stated) plus 426 from NIRF 2025 (143 universities, 59 medical and dental, 55 management, 54 pharmacy, 16 law, 14 agriculture, 85 other, mostly engineering colleges).
- 636 buildings have at least one NIRF 2025 rank. The 426 NIRF-only buildings have no website, coordinates or govt/private type yet.
- 593 of the Wikipedia colleges have a website. 188 have a Wikipedia NIRF rank. Some known ones are missing a rank (NIT Trichy, IIT Hyderabad).
- Opening hours are a placeholder (Mon to Fri 09:00 to 17:30), marked "not verified".
- Phone and email from open data are almost empty.
- Govt/private classification follows Wikipedia and may be debatable (for example BIT Patna is listed as govt).

## Departments and HOD emails

The owner asked for departments and HOD emails taken from each institute's own website. A scraper was written for this and then **removed at the owner's request: do not add a scraper back**. A different source is still to be decided with the owner (for example institutes submitting their own departments through the form).

Site side (already built, kept): a college with entries in `data/departments.json` shows "Depts: N listed, M with HOD email" on hover. Clicking pins the card with the department list, HOD name, mailto link and source link, plus the Visit website button. Colleges without departments still open their website on click.

## Blockers

1. **The cloud session cannot reach Wikipedia, Wikidata, college websites or the live site.** Its network is limited, and the owner declined both switching it to unrestricted and using GitHub Actions. So `fetch-institutes.mjs` must run on the owner's laptop (HIRA04), either by the owner or by Claude once that laptop is connected through Remote Control. On the last check HIRA04's folder "project 4th year" was not available to cloud sessions. Likely fixes: update the Claude desktop app, turn on Remote Control, or make sure the folder isn't inside a hidden folder.

## Open items, in rough priority

1. Decide with the owner where department and HOD email data comes from (no scraper).
2. **QS / THE / ARWU ranks.** Not added. Wikipedia infoboxes carry them only per institute, with mixed years, and Wikipedia was not reachable from the cloud session in bulk. If a free, consistent list is found, add it as another entry in `rankings.json` and it will appear in the picker.
3. Add websites, coordinates and govt/private type for the 426 NIRF-only buildings, and check the few possible duplicates noted in the README.
4. Real opening hours, from institute submissions.
5. Measure frame rate on a low-end laptop and a phone.
6. After the institution sector: startups and companies (internships and jobs).
