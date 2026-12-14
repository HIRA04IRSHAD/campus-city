# Campus City handover

Last updated 2026-12-14.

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
10. **All NIRF rankings and a picker (2026-12-13).** The owner asked for all rankings, a selector for which ranking to sort by, and as many universities as possible. All 16 NIRF 2025 lists were copied from nirfindia.org (read through a browser, since it blocks automated downloads) into `data/nirf-2025/`. `scripts/build-rankings.mjs` matches them to existing buildings and writes `data/rankings.json`; 210 matched and 426 institutions were added as new buildings in new districts (after the merge with the larger Wikipedia list on 2026-12-14: 413 matched and 223 added). QS, THE and ARWU were not added because no free, consistent copy was reachable.
11. **Departments and HOD emails, top 300 (2026-12-13 and 14).** The owner changed the earlier rule and asked for departments and HOD emails taken from colleges' official websites, starting with the top 50 of NIRF Engineering 2025, then the next 50, then the 50 colleges in the 101-150 band, then the 51 in the 151-200 band, then the 99 in the 201-300 band. The pages were read one by one with web fetch tools and the cloud browser (no scraper script in the repo). 287 of the 300 colleges gave data: 3,037 departments, 1,407 with a head's email, each with a source link. The owner asked for a separate list of colleges with missing or doubtful data to fix by hand at the end, kept up to date with every batch: `data/departments-review.md`.
12. **Departments for the NIRF Overall 2025 top 100 (2026-12-14).** After the merge with the Wikipedia rankings, NIRF Overall 2025 became the default ranking. The owner asked for departments for its top 100: 44 of them had none: 42 not in the Engineering list (universities, AIIMS and other medical institutes, IISc, the IISERs, agricultural universities), plus Anna University and ICT Mumbai. They were read the same way, from official sites only. 41 of the 42 gave data: 1,774 departments, 543 with a head's email. Homi Bhabha National Institute (site did not answer) and ICT Mumbai (refused every fetch) gave nothing. Anna University's ranks now sit on the NIRF building `nirf-U-0439`, so its existing departments are stored under both of its buildings. Every one of them with a gap is on the review list, headed "Overall N".
13. **Departments for the NIRF Overall 2025 101-200 bands (2026-12-14).** Next on the list: the colleges in the NIRF Overall 2025 101-150 and 151-200 bands that had no departments yet. There were 53 (28 and 25), mostly universities, medical colleges and AIIMS, and agricultural universities; Banasthali Vidyapith, which gave nothing in the Engineering batch, was tried again. They were read the same way, from official sites only. 48 gave data: 1,375 departments, 513 with a head's email. Banasthali Vidyapith, Bangalore University, AIIMS Bhopal and Sawai Man Singh Medical College (sites did not answer) and Acharya Nagarjuna University (old address suspended, new one refused the browser) gave nothing; Gujarat University and KLE Academy gave one department each with no head. Several big universities were only partly covered (one constituent college, or a sample of department pages), and some heads come from dated lists; each such case is noted on the review list, headed "Overall 101-150" or "Overall 151-200". Eight of these colleges have two buildings (a NIRF one that carries the ranks and a Wikipedia one): their departments are stored under both, and the review list says which to merge.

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
| `data/institutes.json` | 2,248 universities and colleges. Built by `scripts/fetch-institutes.mjs` from Wikipedia ranking infoboxes (NIRF) and Wikidata (website, location, logo). |
| `data/submissions.json` | Approved community entries, merged by name at load time. Approve by pasting the issue's JSON here. |
| `data/departments.json` | Departments and head (HOD) names and emails for 376 colleges: 287 of the 300 colleges in NIRF Engineering 2025 (ranks 1 to 100 and the 101-150, 151-200 and 201-300 bands), 41 of the 42 other colleges in the NIRF Overall 2025 top 100 and 48 of the 53 colleges in its 101-150 and 151-200 bands that had none, read from each college's own site on 2026-12-13 and 14 (each college's date is in `checkedAt`), with a source link per entry (format in README). |
| `data/departments-review.md` | Colleges with missing or doubtful department data, to fix by hand. **Keep it up to date with every new batch** (owner's request); the owner will fill it in at the end. |
| `scripts/fetch-institutes.mjs` | Rebuilds `institutes.json`. Needs Wikipedia and Wikidata access. |
| `data/nirf-2025/` | The 16 official NIRF 2025 lists as text, plus `aliases.json` (hand-checked NIRF name to building name). |
| `scripts/build-rankings.mjs` | Rebuilds `data/rankings.json` from `data/nirf-2025/`. No network needed. |
| `data/rankings.json` | NIRF 2025 ranks per building, plus the 223 ranked institutions that were not in `institutes.json`. |

Run the site locally with `python -m http.server 5173` in the repo folder.

## Data today

- 2,471 buildings: 2,248 universities and colleges from Wikipedia and Wikidata plus 223 from NIRF 2025 (48 universities, 38 medical and dental, 26 management, 39 pharmacy, 3 law, 1 agriculture, 68 other, mostly engineering colleges).
- 636 buildings have at least one NIRF 2025 rank. The 223 NIRF-only buildings have no website, coordinates or govt/private type yet.
- 1,850 of the Wikipedia and Wikidata buildings have a website. 188 have a Wikipedia NIRF rank. Some known ones are missing a rank (NIT Trichy, IIT Hyderabad).
- Opening hours are a placeholder (Mon to Fri 09:00 to 17:30), marked "not verified".
- Phone and email from open data are almost empty.
- Govt/private classification follows Wikipedia and may be debatable (for example BIT Patna is listed as govt).

## Departments and HOD emails

The owner first had a scraper removed ("do not add a scraper back"). On 2026-12-13 the owner changed this and asked for departments and HOD emails taken from colleges' official websites, in batches of 50 by NIRF Engineering 2025 rank. That is now allowed. The pages were read with web fetch tools and the cloud browser and checked word for word; no scraper script is kept in the repo.

What `data/departments.json` holds now (read 2026-12-13 and 14): all 300 NIRF Engineering 2025 colleges (287 with data), the 42 other colleges in the NIRF Overall 2025 top 100 (41 with data) and the 53 colleges in its 101-150 and 151-200 bands that had none (48 with data). 376 colleges, 6,186 departments, 2,463 with a head's email (colleges stored under two buildings counted once), each with the page it was published on.
- Only what the official page states. Fields are left empty rather than guessed. Emails written as `x[at]y[dot]in` or as a handle plus a stated domain were written out in full. Where a page gives a head two addresses (a role mailbox and a personal one), both are kept, comma-separated.
- Some colleges are organised into schools with Deans or Chairs (VIT, SASTRA, KIIT, LPU, Manipal Institute of Technology, Chitkara: Dean; IIT Mandi: Chair; AMU and JNU: Chairperson; IISc, IISER Pune and IISER Kolkata: Chair; Madurai Kamaraj and Mysore University: Chairperson; TISS: Dean; Indian Statistical Institute: Professor-in-charge; Maharishi Markandeshwar Mullana: Dean / Director; NIMS University: Principal / Director). AIIMS Patna's site gives a mailbox for each department but names no heads; those mailboxes are kept as the head's email with no name, as for Mumbai University. KLE Academy's one head name was left out (the page says that head took charge in 2014). Those entries carry `headTitle` and the card shows that word instead of HOD. IIIT Hyderabad has research centres, which are listed instead.
- Deliberately left out: Amrita ECE's general department address, BITS Pilani Mechanical's email (it does not belong to the named head), Kalasalingam's head names (only in a 2022 document), AIIMS New Delhi's head names (only in a list dated 2015). Mumbai University's contact list gives each head's mailbox without a name; those mailboxes are kept as the head's email with no name.

**`data/departments-review.md`** lists every college with missing data (no site readable: ICT Mumbai, Banasthali, Homi Bhabha National Institute, Bangalore University, AIIMS Bhopal, Acharya Nagarjuna University, Sawai Man Singh Medical College), gaps (departments without a head email) or doubts (heads that differ between pages, dated sources, odd email domains, gmail addresses, emails hidden by Cloudflare). The owner asked for this list and will fix the entries by hand at the end. **When adding the next batch, add its colleges to this list too.** Fetch tools share a budget of about 400 pages an hour, so a batch of 50 needs about an hour, and JavaScript-only sites need the cloud browser.

Site side: a college with entries shows "Depts: N listed, M with HOD email" on hover. Clicking pins the card with the department list, the head's name and mailto link where published, and the source link, plus the Visit website button. Colleges without departments still open their website on click. NIRF-only buildings (`nirf-...` ids) can carry departments too.

## Blockers

1. **The cloud session's shell cannot reach Wikipedia, Wikidata, college websites or the live site.** (College websites can be read with the session's web fetch tools and its cloud browser, which is how the department data was read.) Its network is limited, and the owner declined both switching it to unrestricted and using GitHub Actions. So `fetch-institutes.mjs` must run on the owner's laptop (HIRA04), either by the owner or by Claude once that laptop is connected through Remote Control. On the last check HIRA04's folder "project 4th year" was not available to cloud sessions. Likely fixes: update the Claude desktop app, turn on Remote Control, or make sure the folder isn't inside a hidden folder.

## Open items, in rough priority

1. Departments and HOD emails for colleges outside the NIRF Engineering list and NIRF Overall 2025 ranks 1 to 200 (same method; next could be the NIRF Universities 2025 list beyond those, or filling the partly covered universities in the Overall 101-200 bands), adding to `data/departments-review.md` each time. The owner fills the review list at the end.
2. **QS / THE / ARWU ranks.** Not added. Wikipedia infoboxes carry them only per institute, with mixed years, and Wikipedia was not reachable from the cloud session in bulk. If a free, consistent list is found, add it as another entry in `rankings.json` and it will appear in the picker.
3. Add websites, coordinates and govt/private type for the 223 NIRF-only buildings, and check the few possible duplicates noted in the README.
4. Real opening hours, from institute submissions.
5. Measure frame rate on a low-end laptop and a phone.
6. After the institution sector: startups and companies (internships and jobs).
