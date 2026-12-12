// Builds data/institutes.json from free, openly licensed sources:
//   - NIRF Engineering ranks, read from Wikipedia's "Infobox India university ranking"
//     (Wikipedia text is CC BY-SA; the ranks themselves are published by NIRF, Govt. of India)
//   - Location, website, logo, student count, public phone/email from Wikidata (CC0)
// Run: node scripts/fetch-institutes.mjs
import { writeFile, mkdir } from 'node:fs/promises';

const UA = 'CityOfOrgs/0.1 (open-data visualisation; https://www.wikidata.org)';
const WP = 'https://en.wikipedia.org/w/api.php';
const WD = 'https://www.wikidata.org/w/api.php';
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function getJSON(base, params) {
  const url = base + '?' + new URLSearchParams({ format: 'json', formatversion: '2', ...params });
  for (let attempt = 0; attempt < 4; attempt++) {
    const res = await fetch(url, { headers: { 'User-Agent': UA } });
    if (res.ok) return res.json();
    await sleep(1500 * (attempt + 1));
  }
  throw new Error('Request failed: ' + url);
}
const chunks = (arr, n) => Array.from({ length: Math.ceil(arr.length / n) }, (_, i) => arr.slice(i * n, i * n + n));

// 1. Every Wikipedia article that carries the India university ranking infobox
async function rankingPages() {
  const titles = [];
  let cont = {};
  do {
    const d = await getJSON(WP, { action: 'query', list: 'embeddedin', eititle: 'Template:Infobox India university ranking', einamespace: '0', eilimit: '500', ...cont });
    titles.push(...d.query.embeddedin.map((p) => p.title));
    cont = d.continue || null;
  } while (cont);
  return titles;
}

// 2. Wikitext + Wikidata id for each article
async function pageContents(titles) {
  const out = [];
  for (const batch of chunks(titles, 50)) {
    const d = await getJSON(WP, { action: 'query', prop: 'revisions|pageprops', rvprop: 'content', rvslots: 'main', ppprop: 'wikibase_item', titles: batch.join('|') });
    for (const p of d.query.pages) {
      if (!p.revisions) continue;
      out.push({ title: p.title, qid: p.pageprops?.wikibase_item, text: p.revisions[0].slots.main.content });
    }
    await sleep(300);
  }
  return out;
}

// Latest-year rank for a NIRF category code (E = Engineering, O = Overall)
function latestRank(text, code) {
  const box = text.slice(text.indexOf('Infobox India university ranking'));
  const re = new RegExp(`\\|\\s*NIRF_${code}_(\\d{4})\\s*=\\s*([^\\n|}]*)`, 'g');
  let best = null;
  for (const m of box.matchAll(re)) {
    const year = +m[1];
    const raw = m[2].replace(/<!--.*?-->/g, '').replace(/<ref[\s\S]*$/, '').trim();
    if (!raw) continue;
    // "1" -> 1 ; "101-150" -> band
    const band = raw.match(/^(\d+)\s*[–-]\s*(\d+)$/);
    const num = raw.match(/^(\d+)$/);
    if (!band && !num) continue;
    const rank = num ? +num[1] : null;
    const lo = band ? +band[1] : rank;
    const hi = band ? +band[2] : rank;
    if (!best || year > best.year) best = { year, rank, band: band ? `${lo}–${hi}` : null, sortKey: (lo + hi) / 2 };
  }
  return best;
}

// 3. Wikidata facts
const claim = (e, p) => e.claims?.[p]?.filter((c) => c.rank !== 'deprecated').map((c) => c.mainsnak.datavalue?.value).filter(Boolean) || [];
async function wikidata(qids) {
  const ents = {};
  for (const batch of chunks(qids, 50)) {
    const d = await getJSON(WD, { action: 'wbgetentities', ids: batch.join('|'), props: 'claims|labels', languages: 'en' });
    Object.assign(ents, d.entities);
    await sleep(300);
  }
  return ents;
}
async function labels(qids) {
  const out = {};
  for (const batch of chunks([...new Set(qids)], 50)) {
    const d = await getJSON(WD, { action: 'wbgetentities', ids: batch.join('|'), props: 'labels', languages: 'en' });
    for (const [id, e] of Object.entries(d.entities)) out[id] = e.labels?.en?.value;
    await sleep(300);
  }
  return out;
}

// Institutes of National Importance (Wikidata Q47531586) with their English Wikipedia article
async function nationalImportance() {
  const q = `SELECT ?item ?article WHERE { ?item wdt:P31 wd:Q47531586 .
    ?article schema:about ?item ; schema:isPartOf <https://en.wikipedia.org/> . }`;
  let d;
  for (let attempt = 0; attempt < 5 && !d; attempt++) {
    const res = await fetch('https://query.wikidata.org/sparql?' + new URLSearchParams({ query: q, format: 'json' }), {
      headers: { 'User-Agent': UA, Accept: 'application/sparql-results+json' },
    });
    const body = await res.text();
    try { d = JSON.parse(body); } catch { console.log('SPARQL retry', res.status); await sleep(3000 * (attempt + 1)); }
  }
  if (!d) throw new Error('Wikidata query service unavailable');
  return d.results.bindings.map((b) => decodeURIComponent(b.article.value.split('/wiki/')[1]).replace(/_/g, ' '));
}

// Plain text of an infobox field such as city/state/address
function infoboxField(text, field) {
  const m = text.match(new RegExp(`\\|\\s*${field}\\s*=\\s*([^\\n]*)`));
  if (!m) return null;
  let v = m[1]
    .replace(/<ref[\s\S]*?(<\/ref>|\/>)/g, '')
    .replace(/<!--.*?-->/g, '')
    .replace(/\{\{[^}]*\}\}/g, '')
    .replace(/\[\[(?:[^|\]]*\|)?([^\]]*)\]\]/g, '$1')
    .replace(/<br\s*\/?>/g, ', ')
    .replace(/<[^>]+>/g, '')
    .replace(/'{2,}/g, '')
    .trim();
  if (v.startsWith('|')) return null;
  return v || null;
}

// All articles under Wikipedia's "Engineering colleges in India by state / by city" category trees
async function engineeringCollegePages() {
  const roots = ['Category:Engineering colleges in India by state or union territory', 'Category:Engineering colleges in India by city', 'Category:Private engineering colleges in India'];
  const seenCats = new Set(), pages = new Set();
  let frontier = roots.map((c) => [c, 0]);
  while (frontier.length) {
    const next = [];
    for (const [cat, depth] of frontier) {
      if (seenCats.has(cat) || /Nepal|Bangladesh|Pakistan|Sri Lanka|alumni|people|faculty/i.test(cat)) continue;
      seenCats.add(cat);
      let cont = {};
      do {
        const d = await getJSON(WP, { action: 'query', list: 'categorymembers', cmtitle: cat, cmlimit: '500', cmtype: 'page|subcat', ...cont });
        for (const m of d.query.categorymembers) {
          if (m.ns === 14 && depth < 3) next.push([m.title, depth + 1]);
          if (m.ns === 0 && !/^List of/i.test(m.title)) pages.add(m.title);
        }
        cont = d.continue || null;
      } while (cont);
      await sleep(150);
    }
    frontier = next;
  }
  return [...pages];
}

// The main university/college infobox (not the rankings one)
function mainInfobox(text) {
  const m = text.match(/\{\{\s*Infobox (?!India university ranking|university ranking)[^|\n]*/i);
  if (!m) return '';
  return text.slice(m.index, m.index + 6000);
}

// Government vs private, from the infobox "type" field, then Wikidata, then the name
const PRIVATE_Q = new Set(['Q902104', 'Q23002054', 'Q2385804', 'Q131389368', 'Q7246190']);
const PUBLIC_Q = new Set(['Q875538', 'Q23002042', 'Q1455932', 'Q7603893', 'Q3351682']);
// Wikidata types that mean "this is an educational institution"
const EDU_Q = new Set(['Q1663017', 'Q189004', 'Q4671277', 'Q3918', 'Q38723', 'Q47531586', 'Q131389368', 'Q7603893', 'Q1143635', 'Q3914',
  'Q3351682', 'Q7246190', 'Q11057861', 'Q2680291', 'Q31855', 'Q1371037', 'Q902104', 'Q875538', 'Q23002054', 'Q2385804', 'Q1455932', 'Q23002042', 'Q15936437']);
// people, festivals, events, departments, buildings, libraries… that sit in college categories
const NOT_EDU_Q = new Set(['Q5', 'Q15275719', 'Q132241', 'Q76418219', 'Q43229', 'Q2467461', 'Q212805', 'Q5192915', 'Q76415672', 'Q811979', 'Q1248784', 'Q4830453', 'Q847017']);
function isInstitution(entity, title) {
  const p31 = claim(entity, 'P31').map((v) => v.id);
  if (p31.some((q) => NOT_EDU_Q.has(q))) return false;
  if (p31.some((q) => EDU_Q.has(q))) return true;
  return /College|Institute|University|School|Academy|Polytechnic|Vidyapeeth|Vidyalaya/i.test(title) && !/Racing|Airport|Festival|Fest\b|Society|Department of/i.test(title);
}
function ownership(box, entity, name) {
  const t = (infoboxField(box, 'type') || '').toLowerCase();
  if (/private|self[- ]?financ|unaided/.test(t)) return 'Private';
  if (/public|government|govt|state|aided|central|autonomous government/.test(t)) return 'Govt';
  const p31 = claim(entity, 'P31').map((v) => v.id);
  if (p31.some((q) => PRIVATE_Q.has(q))) return 'Private';
  if (p31.some((q) => PUBLIC_Q.has(q))) return 'Govt';
  if (/\bGovernment\b|\bGovt\.?\b|\bState\b|University College of Engineering|Technological University|Technical University/i.test(name)) return 'Govt';
  if (/deemed/.test(t)) return 'Private';
  return null;
}

function category(name) {
  if (/Indian Institutes? of Science Education and Research|^IISER/i.test(name)) return 'IISER';
  if (/Indian Institute of Technology|^IIT\b/i.test(name)) return 'IIT';
  if (/National Institute of Technology|^NIT\b/i.test(name)) return 'NIT';
  if (/Indian Institute of Information Technology|^IIIT\b|International Institute of Information Technology/i.test(name)) return 'IIIT';
  return 'Other';
}

const rankTitles = await rankingPages();
console.log('Articles with ranking infobox:', rankTitles.length);
const iniTitles = await nationalImportance();
console.log('Institutes of National Importance with a Wikipedia article:', iniTitles.length);
const collegeTitles = await engineeringCollegePages();
console.log('Articles in engineering-college categories:', collegeTitles.length);
const collegeSet = new Set(collegeTitles);
const pages = await pageContents([...new Set([...rankTitles, ...iniTitles, ...collegeTitles])]);
const seen = new Set();
const candidates = pages
  .map((p) => ({ ...p, eng: latestRank(p.text, 'E'), overall: latestRank(p.text, 'O') }))
  // keep every ranked engineering institute, every IIT / NIT / IIIT / IISER, and every engineering-college article
  .filter((p) => p.qid && (p.eng || collegeSet.has(p.title) || (iniTitles.includes(p.title) && category(p.title) !== 'Other')))
  .filter((p) => !seen.has(p.qid) && seen.add(p.qid));
const ents = await wikidata(candidates.map((p) => p.qid));
const ranked = candidates.filter((p) => p.eng || iniTitles.includes(p.title) || isInstitution(ents[p.qid] || {}, p.title));
console.log('Dropped (not an institution):', candidates.length - ranked.length);
console.log('Kept:', ranked.length, '| with NIRF Engineering rank:', ranked.filter((p) => p.eng).length);

const placeIds = ranked.flatMap((p) => claim(ents[p.qid], 'P131').map((v) => v.id).slice(0, 1));
const placeNames = await labels(placeIds);

const institutes = ranked.map((p) => {
  const e = ents[p.qid] || {};
  const coord = claim(e, 'P625')[0];
  const site = claim(e, 'P856')[0] || null;
  const students = claim(e, 'P2196').map((v) => +v.amount).filter(Number.isFinite)[0] || null;
  const inception = claim(e, 'P571')[0]?.time?.slice(1, 5) || null;
  const logo = claim(e, 'P154')[0] || null;
  const placeId = claim(e, 'P131')[0]?.id;
  const name = e.labels?.en?.value || p.title;
  const box = mainInfobox(p.text) || p.text;
  const central = category(name + ' ' + p.title);
  const own = central !== 'Other' ? 'Central Govt' : ownership(box, e, name);
  return {
    id: p.qid,
    name,
    category: central !== 'Other' ? central : own === 'Private' ? 'Private' : own === 'Govt' ? 'Govt' : 'Other',
    ownership: own,
    nirfEngineering: p.eng ? { rank: p.eng.rank, band: p.eng.band, year: p.eng.year, sortKey: p.eng.sortKey } : null,
    nirfOverall: p.overall ? { rank: p.overall.rank, band: p.overall.band, year: p.overall.year } : null,
    location: placeNames[placeId] || null,
    city: infoboxField(box, 'city'),
    state: infoboxField(box, 'state'),
    address: infoboxField(box, 'address'),
    lat: coord?.latitude ?? null,
    lon: coord?.longitude ?? null,
    website: site,
    phone: claim(e, 'P1329')[0] || null,
    email: (claim(e, 'P968')[0] || '').replace(/^mailto:/, '') || null,
    students,
    founded: inception ? +inception : null,
    logo: logo ? 'https://commons.wikimedia.org/wiki/Special:FilePath/' + encodeURIComponent(logo) + '?width=128' : null,
    wikipedia: 'https://en.wikipedia.org/wiki/' + encodeURIComponent(p.title.replace(/ /g, '_')),
    wikidata: 'https://www.wikidata.org/wiki/' + p.qid,
  };
}).sort((a, b) => (a.nirfEngineering?.sortKey ?? 9999) - (b.nirfEngineering?.sortKey ?? 9999));

await mkdir(new URL('../data/', import.meta.url), { recursive: true });
const out = {
  generated: new Date().toISOString(),
  sources: [
    'NIRF Engineering rankings (Ministry of Education, Govt. of India), as recorded in English Wikipedia "Infobox India university ranking" (CC BY-SA 4.0)',
    'Wikidata (CC0): location, official website, public phone/email, student count, founding year, logo',
    'English Wikipedia "Engineering colleges in India" category tree and university infoboxes (CC BY-SA 4.0): college list, government/private type, address',
  ],
  institutes,
};
await writeFile(new URL('../data/institutes.json', import.meta.url), JSON.stringify(out, null, 2));
const stats = (k) => institutes.filter((i) => i[k]).length;
console.log(`Wrote ${institutes.length} institutes | website ${stats('website')} | coords ${stats('lat')} | phone ${stats('phone')} | email ${stats('email')} | students ${stats('students')}`);
console.log('By category:', Object.entries(institutes.reduce((m, i) => ((m[i.category] = (m[i.category] || 0) + 1), m), {})));
console.log('Without rank:', institutes.filter((i) => !i.nirfEngineering).length);
console.log('Rank years:', Object.entries(institutes.reduce((m, i) => ((m[i.nirfEngineering?.year] = (m[i.nirfEngineering?.year] || 0) + 1), m), {})));
