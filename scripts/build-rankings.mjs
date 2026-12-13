// Builds data/rankings.json from the official NIRF India Rankings 2025 tables saved in data/nirf-2025/.
// The tables were copied by hand from https://www.nirfindia.org/Rankings/2025/Ranking.html
// (Ministry of Education, Government of India). Run: node scripts/build-rankings.mjs
//
// File formats (one institution per line, "|" separated):
//   ranked list:  NIRF-ID|rank|name|city|state   (or NIRF-ID|rank when the same ID appears in full in another list)
//   rank band:    name|city|state               (NIRF publishes band pages without IDs)
// The NIRF ID is kept without its "IR-<discipline>-" prefix, e.g. IR-E-U-0456 is stored as U-0456,
// because that part names the same institution across the different ranking lists.
import { readFileSync, writeFileSync, existsSync } from 'node:fs';

const DIR = new URL('../data/nirf-2025/', import.meta.url);
const YEAR = 2025;
const BASE = 'https://www.nirfindia.org/Rankings/2025/';

const RANKINGS = [
  { key: 'engineering', label: 'Engineering', page: 'EngineeringRanking.html', files: [['engineering.txt'], ['engineering_b150.txt', '101-150'], ['engineering_b200.txt', '151-200'], ['engineering_b300.txt', '201-300']] },
  { key: 'overall', label: 'Overall', page: 'OverallRanking.html', files: [['overall.txt'], ['overall_b150.txt', '101-150'], ['overall_b200.txt', '151-200']] },
  { key: 'university', label: 'Universities', page: 'UniversityRanking.html', files: [['university.txt'], ['university_b150.txt', '101-150'], ['university_b200.txt', '151-200']] },
  { key: 'research', label: 'Research institutions', page: 'ResearchRanking.html', files: [['research.txt']] },
  { key: 'innovation', label: 'Innovation', page: 'InnovationRanking.html', files: [['innovation.txt'], ['innovation_b50.txt', '11-50']] },
  { key: 'statepublic', label: 'State public universities', page: 'STATEPUBLICUNIVERSITYRanking.html', files: [['statepublic.txt']] },
  { key: 'management', label: 'Management', page: 'ManagementRanking.html', files: [['management.txt']] },
  { key: 'medical', label: 'Medical', page: 'MedicalRanking.html', files: [['medical.txt']] },
  { key: 'dental', label: 'Dental', page: 'DentalRanking.html', files: [['dental.txt']] },
  { key: 'pharmacy', label: 'Pharmacy', page: 'PharmacyRanking.html', files: [['pharmacy.txt']] },
  { key: 'law', label: 'Law', page: 'LawRanking.html', files: [['law.txt']] },
  { key: 'architecture', label: 'Architecture and planning', page: 'ArchitectureRanking.html', files: [['architecture.txt']] },
  { key: 'agriculture', label: 'Agriculture and allied sectors', page: 'AgricultureRanking.html', files: [['agriculture.txt']] },
  { key: 'sdg', label: 'Sustainable development goals', page: 'SDGInstitutionsRanking.html', files: [['sdg.txt']] },
  { key: 'openuniversity', label: 'Open universities', page: 'OPENUNIVERSITYRanking.html', files: [['openuniversity.txt']] },
  { key: 'skilluniversity', label: 'Skill universities', page: 'SKILLUNIVERSITYRanking.html', files: [['skilluniversity.txt']] },
];

// The district a newly added institution goes to, by the first list it appears in.
const NEW_CATEGORY = [
  ['university', 'University'], ['statepublic', 'University'], ['openuniversity', 'University'], ['skilluniversity', 'University'],
  ['medical', 'Medical'], ['dental', 'Medical'], ['management', 'Management'], ['law', 'Law'], ['pharmacy', 'Pharmacy'],
  ['agriculture', 'Agriculture'], ['overall', 'University'],
];

// Same institution, different name in NIRF and on Wikipedia: "NIRF name" or "NIRF name|city" -> existing building's name.
const ALIASES = JSON.parse(readFileSync(new URL('aliases.json', DIR), 'utf8'));

export const norm = (s) => String(s || '').normalize('NFKD').replace(/[̀-ͯ]/g, '').toLowerCase()
  .replace(/&/g, ' and ').replace(/\([^)]*\)/g, ' ').replace(/[.,'`"’\-–:/]/g, ' ')
  .replace(/\b(the|of|at|in)\b/g, ' ').replace(/\s+/g, ' ').trim()
  .replace(/\b([a-z])((?: [a-z]\b)+)/g, (m) => m.replace(/ /g, '')); // "s r m" -> "srm"
const aliasOf = new Map(Object.entries(ALIASES).filter(([k]) => k[0] !== '_').map(([k, v]) => [k.split('|').map(norm).join('|'), v]));
const clean = (s) => String(s).replace(/`/g, "'").replace(/Universtiy/g, 'University').replace(/\s+,/g, ',').replace(/,(?=\S)/g, ', ').trim();
const sortKeyOf = (r) => r.rank ?? (([a, b]) => (a + b) / 2)(r.band.split('-').map(Number));

// ---- read every list ----
const records = [];
// names are cleaned of stray characters from the NIRF tables (backticks for apostrophes, missing spaces after commas)
for (const def of RANKINGS) for (const [file, band] of def.files) {
  for (const line of readFileSync(new URL(file, DIR), 'utf8').split('\n')) {
    if (!line.trim()) continue;
    const p = line.split('|').map((s) => s.trim());
    if (band) records.push({ list: def.key, band, name: clean(p[0]), city: p[1], state: p[2] });
    else records.push({ list: def.key, rank: +p[1], nid: p[0], name: p[2] && clean(p[2]), city: p[3], state: p[4] });
  }
}
const fullRow = new Map(records.filter((r) => r.name).map((r) => [r.nid, r]));
for (const r of records) if (!r.name) Object.assign(r, { name: fullRow.get(r.nid).name, city: fullRow.get(r.nid).city, state: fullRow.get(r.nid).state });

// ---- group the records into institutions ----
const clusters = [];
const byNid = new Map(), byName = new Map();
const nameKey = (r) => norm(r.name) + '|' + norm(r.state);
// band pages sometimes add the city to a name ("Kerala Agricultural University, Thrissur")
const placeKey = (r) => norm(r.name.split(',')[0]) + '|' + norm(r.state) + '|' + norm(r.city);
const byPlace = new Map();
for (const r of records.filter((x) => x.nid).concat(records.filter((x) => !x.nid))) {
  let c = (r.nid && byNid.get(r.nid)) || byName.get(nameKey(r)) || (!r.nid && byPlace.get(placeKey(r)));
  // two campuses can share a name within a state (JNTU Kakinada and JNTU Anantapur): band rows also need the same city
  if (c && !r.nid && norm(c.city) !== norm(r.city)) {
    if (process.argv.includes('--unmatched')) console.log('city differs:', r.name, r.city, 'vs', c.name, c.city);
    c = byPlace.get(placeKey(r)) && norm(byPlace.get(placeKey(r)).city) === norm(r.city) ? byPlace.get(placeKey(r)) : null;
  }
  if (!c) { c = { nids: new Set(), names: new Set(), records: [], city: r.city, state: r.state, name: r.name }; clusters.push(c); }
  c.records.push(r); c.names.add(r.name);
  if (r.nid) { c.nids.add(r.nid); byNid.set(r.nid, c); }
  byName.set(nameKey(r), c);
  byPlace.set(placeKey(r), c);
}

// ---- match institutions to the existing city ----
const inst = JSON.parse(readFileSync(new URL('../data/institutes.json', import.meta.url), 'utf8')).institutes;
const byExactName = new Map(inst.map((o) => [o.name, o]));
const full = new Map(), short = new Map();
const add = (m, k, o) => (m.get(k) || m.set(k, []).get(k)).push(o);
for (const o of inst) { add(full, norm(o.name), o); add(short, norm(o.name.split(',')[0]), o); }
// Wikipedia state fields vary ("J&K", "Union Territory of Puducherry", "Bihar 823001"); read the state name out of them
const STATES = [...new Set(records.map((r) => norm(r.state)))];
const stateOf = (s) => { const n = norm(s).replace(/\bj and k\b/, 'jammu and kashmir').replace(/\borissa\b/, 'odisha'); return STATES.find((x) => n.includes(x)) || null; };
const sameState = (o, c) => { const s = stateOf(o.state); return !s || s === norm(c.state); };
const samePlace = (o, c) => {
  const here = norm([o.city, o.location, o.name].join(' ')), city = norm(c.city);
  return city && here.includes(city);
};
const ranks = {}, added = [], used = new Map();
let matched = 0;
for (const c of clusters) {
  // exact name (or a listed alias) in the same state; a name that only matches before its comma
  // ("Amity University" vs "Amity University, Noida") must also be in the same city
  let cands = new Set();
  for (const n of c.names) {
    const a = aliasOf.get(norm(n) + '|' + norm(c.city)) || aliasOf.get(norm(n));
    if (a) { if (!byExactName.has(a)) throw new Error('alias target missing: ' + a); cands.add(byExactName.get(a)); continue; }
    for (const o of full.get(norm(n)) || []) if (sameState(o, c)) cands.add(o);
    for (const k of new Set([norm(n), norm(n.split(',')[0])]))
      for (const o of (short.get(k) || []).concat(full.get(k) || [])) if (sameState(o, c) && samePlace(o, c)) cands.add(o);
  }
  cands = [...cands];
  let id;
  // NIRF sometimes gives one institution different IDs in different lists; those land on the same building
  if (cands.length === 1) {
    id = cands[0].id; if (!used.has(id)) matched++; used.set(id, c);
    if (process.argv.includes('--matches') && [...c.names].some((n) => norm(n) !== norm(cands[0].name))) console.log('MATCH', cands[0].name, '<=', [...c.names].join(' / '), '|', c.city);
  } else if (cands.length > 1 && process.argv.includes('--unmatched')) console.log('AMBIGUOUS', c.name, cands.map((o) => o.name).join(' / '));
  if (!id) {
    id = c.nids.size ? 'nirf-' + [...c.nids][0] : 'nirf-' + norm(c.name + ' ' + c.state).replace(/ /g, '-');
    const lists = new Set(c.records.map((r) => r.list));
    const category = (NEW_CATEGORY.find(([k]) => lists.has(k)) || [null, 'Other'])[1];
    added.push({ id, name: c.name, category, city: c.city, state: c.state, nirfIds: [...c.nids].sort(), source: 'NIRF India Rankings ' + YEAR });
  }
  ranks[id] ||= {};
  for (const r of c.records) {
    if (ranks[id]?.[r.list] && process.argv.includes('--unmatched')) console.log('two entries in', r.list, 'for', id, r.name, r.rank || r.band);
    const prev = ranks[id][r.list];
    const val = r.rank ? { rank: r.rank } : { band: r.band };
    if (!prev || sortKeyOf(val) < sortKeyOf(prev)) ranks[id][r.list] = val;
  }
}

const out = {
  generated: new Date().toISOString(),
  source: `NIRF India Rankings ${YEAR}, National Institutional Ranking Framework, Ministry of Education, Government of India (${BASE}Ranking.html)`,
  year: YEAR,
  rankings: RANKINGS.map(({ key, label, page }) => ({ key, label: `NIRF ${label} ${YEAR}`, url: BASE + page,
    count: Object.values(ranks).filter((x) => x[key]).length })),
  ranks,
  added,
};
writeFileSync(new URL('../data/rankings.json', import.meta.url), JSON.stringify(out, null, 1) + '\n');
console.log(`${clusters.length} ranked institutions, ${matched} matched to existing buildings, ${added.length} added`);
if (process.argv.includes('--unmatched')) for (const a of added) console.log([a.category, a.name, a.city, a.state, [...new Set(clusters.find((c) => c.name === a.name).records.map((r) => r.list))].join(',')].join(' | '));
