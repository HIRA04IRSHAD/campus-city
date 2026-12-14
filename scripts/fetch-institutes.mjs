// Builds data/institutes.json from free, openly licensed sources:
//   - Every ranking (NIRF, QS, THE, ARWU, Outlook, India Today…) from Wikipedia's "Infobox India university ranking"
//     (Wikipedia text is CC BY-SA; the ranks are published by their ranking bodies and cited on Wikipedia)
//   - All universities in India from Wikidata and Wikipedia's university categories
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

// Every ranking system the Wikipedia infobox can carry: code -> label.
// Codes are the infobox parameter names without the year suffix (e.g. QS_W_2025).
export const RANKINGS = {
  NIRF_O: 'NIRF Overall', NIRF_U: 'NIRF Universities', NIRF_C: 'NIRF Colleges', NIRF_R: 'NIRF Research',
  NIRF_E: 'NIRF Engineering', NIRF_B: 'NIRF Management', NIRF_M: 'NIRF Medical', NIRF_L: 'NIRF Law',
  NIRF_P: 'NIRF Pharmacy', NIRF_A: 'NIRF Architecture', NIRF_D: 'NIRF Dental',
  QS_W: 'QS World', QS_A: 'QS Asia', QS_INDIA: 'QS India', THE_W: 'THE World', THES_A: 'THE Asia', THES_E: 'THE Emerging Economies',
  ARWU_W: 'ARWU (Shanghai) World', QS_B: 'QS Global MBA', QS_B_A: 'QS MBA Asia', QS_EMBA_W: 'QS Executive MBA', QS_EMBA: 'QS Executive MBA Asia',
  FT_MBA: 'Financial Times MBA', FT_MiM: 'Financial Times Masters in Management', ECO_W: 'The Economist MBA',
  OUTLOOK_U: 'Outlook Universities', OUTLOOK_E_P_U: 'Outlook Emerging Universities',
  OUTLOOK_E: 'Outlook Engineering', OUTLOOK_E_G: 'Outlook Engineering (Govt)', OUTLOOK_E_P: 'Outlook Engineering (Private)',
  OUTLOOK_M_G: 'Outlook Medical (Govt)', OUTLOOK_M_P: 'Outlook Medical (Private)', OUTLOOK_M_E: 'Outlook Medical',
  OUTLOOK_L_G: 'Outlook Law (Govt)', OUTLOOK_L_P: 'Outlook Law (Private)',
  OUTLOOK_B_G: 'Outlook Management (Govt)', OUTLOOK_B_P: 'Outlook Management (Private)',
  IT_E: 'India Today Engineering', IT_M: 'India Today Medical', IT_L: 'India Today Law', BT: 'Business Today Management',
};

// Parse one infobox value: "7" -> 7, "=145" -> 145, "801–1000" -> band, "1201+" -> open band
function parseRank(value) {
  const raw = value.replace(/<!--[\s\S]*?-->/g, '').replace(/<ref[\s\S]*$/, '').replace(/\{\{[^}]*\}\}/g, '')
    .replace(/'{2,}/g, '').replace(/[#=\s]/g, '').replace(/^T/, '');
  if (!raw) return null;
  let m;
  if ((m = raw.match(/^(\d+)$/))) return { rank: +m[1], band: null, sortKey: +m[1] };
  if ((m = raw.match(/^(\d+)[–—-](\d+)$/)) && +m[2] >= +m[1]) return { rank: null, band: `${m[1]}–${m[2]}`, sortKey: (+m[1] + +m[2]) / 2 };
  if ((m = raw.match(/^(\d+)\+$/))) return { rank: null, band: `${m[1]}+`, sortKey: +m[1] * 1.1 };
  return null;
}

// Latest-year entry of every ranking in the page's ranking infobox
function allRanks(text) {
  const at = text.indexOf('Infobox India university ranking');
  if (at < 0) return {};
  // the infobox ends at its matching closing braces
  let depth = 0, end = text.length;
  for (let i = text.lastIndexOf('{{', at); i < text.length - 1; i++) {
    if (text[i] === '{' && text[i + 1] === '{') { depth++; i++; } else if (text[i] === '}' && text[i + 1] === '}') { depth--; i++; if (!depth) { end = i; break; } }
  }
  const box = text.slice(at, end);
  const out = {};
  for (const m of box.matchAll(/\|\s*([A-Za-z_]+?)_(\d{4})\s*=\s*([^\n|]*)/g)) {
    const [, code, y, val] = m;
    if (!RANKINGS[code]) continue;
    const r = parseRank(val);
    if (r && (!out[code] || +y > out[code].year)) out[code] = { ...r, year: +y };
  }
  for (const r of Object.values(out)) { if (r.rank === null) delete r.rank; if (r.band === null) delete r.band; }
  return out;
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

async function sparql(query) {
  for (let attempt = 0; attempt < 5; attempt++) {
    const res = await fetch('https://query.wikidata.org/sparql?' + new URLSearchParams({ query, format: 'json' }), {
      headers: { 'User-Agent': UA, Accept: 'application/sparql-results+json' },
    });
    const body = await res.text();
    try { return JSON.parse(body).results.bindings; } catch { console.log('SPARQL retry', res.status); await sleep(3000 * (attempt + 1)); }
  }
  throw new Error('Wikidata query service unavailable');
}
const articleTitle = (b) => decodeURIComponent(b.article.value.split('/wiki/')[1]).replace(/_/g, ' ');

// Institutes of National Importance (Wikidata Q47531586) with their English Wikipedia article
async function nationalImportance() {
  const rows = await sparql(`SELECT ?item ?article WHERE { ?item wdt:P31 wd:Q47531586 .
    ?article schema:about ?item ; schema:isPartOf <https://en.wikipedia.org/> . }`);
  return rows.map(articleTitle);
}

// Every university in India on Wikidata (any subclass of "university") that has an English Wikipedia article
// and has not been dissolved
async function wikidataUniversities() {
  const rows = await sparql(`SELECT DISTINCT ?item ?article WHERE {
    ?item wdt:P31/wdt:P279* wd:Q3918 ; wdt:P17 wd:Q668 .
    FILTER NOT EXISTS { ?item wdt:P576 ?end }
    ?article schema:about ?item ; schema:isPartOf <https://en.wikipedia.org/> . }`);
  return rows.map(articleTitle);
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

// Wikipedia's university category trees. Returns title -> type hint (central/state/deemed/private or null)
async function universityCategoryPages() {
  const roots = [
    ['Category:Central universities in India', 'central'], ['Category:State universities in India', 'state'],
    ['Category:Deemed universities in India', 'deemed'], ['Category:Private universities in India', 'private'],
    ['Category:Universities in India by state or union territory', null],
  ];
  const pages = new Map();
  for (const [root, hint] of roots) {
    const seenCats = new Set();
    let frontier = [[root, 0]];
    while (frontier.length) {
      const next = [];
      for (const [cat, depth] of frontier) {
        if (seenCats.has(cat) || /alumni|people|faculty|staff|students|academics|campus|buildings|libraries|museums|hospitals|sports|festivals|images|templates|stubs|affiliated|colleges|schools|departments|chancellors|publications|journals/i.test(cat)) continue;
        seenCats.add(cat);
        let cont = {};
        do {
          const d = await getJSON(WP, { action: 'query', list: 'categorymembers', cmtitle: cat, cmlimit: '500', cmtype: 'page|subcat', ...cont });
          for (const m of d.query.categorymembers) {
            if (m.ns === 14 && depth < 2) next.push([m.title, depth + 1]);
            if (m.ns === 0 && !/^Lists? of/i.test(m.title) && (!pages.has(m.title) || (hint && !pages.get(m.title)))) pages.set(m.title, hint);
          }
          cont = d.continue || null;
        } while (cont);
        await sleep(150);
      }
      frontier = next;
    }
  }
  return pages;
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

// University type from Wikidata "instance of" labels and the infobox type field
function universityType(hint, typeLabels, box) {
  if (hint) return hint;
  const l = typeLabels.join(' | ').toLowerCase();
  if (/central university/.test(l)) return 'central';
  if (/deemed/.test(l)) return 'deemed';
  if (/private university/.test(l)) return 'private';
  if (/state university|state agricultural university|public university|state technical university|state open university/.test(l)) return 'state';
  const t = (infoboxField(box, 'type') || '').toLowerCase();
  if (/central/.test(t)) return 'central';
  if (/deemed/.test(t)) return 'deemed';
  if (/private|self[- ]?financ/.test(t)) return 'private';
  if (/state|public|government|govt/.test(t)) return 'state';
  return null;
}
const UNIVERSITY_NAME = /Universit|Vishwa ?vidyala|Viswa ?vidyala|Vishwavidyalay|Vidyapeeth|Vidyapith|Vidyapeetham|Vishwavidyapeetham/i;

const rankTitles = await rankingPages();
console.log('Articles with ranking infobox:', rankTitles.length);
const iniTitles = await nationalImportance();
console.log('Institutes of National Importance with a Wikipedia article:', iniTitles.length);
const wdUnivTitles = await wikidataUniversities();
console.log('Universities in India on Wikidata with a Wikipedia article:', wdUnivTitles.length);
const univCat = await universityCategoryPages();
console.log('Articles in university categories:', univCat.size);
const collegeTitles = await engineeringCollegePages();
console.log('Articles in engineering-college categories:', collegeTitles.length);

const collegeSet = new Set(collegeTitles), iniSet = new Set(iniTitles), wdUnivSet = new Set(wdUnivTitles);
const pages = await pageContents([...new Set([...rankTitles, ...iniTitles, ...wdUnivTitles, ...univCat.keys(), ...collegeTitles])]);
// redirects resolve to the target title; keep the category hint under the resolved title too
const seen = new Set();
const candidates = pages
  .map((p) => ({ ...p, ranks: allRanks(p.text) }))
  .filter((p) => p.qid && !seen.has(p.qid) && seen.add(p.qid));
const ents = await wikidata(candidates.map((p) => p.qid));

const kept = candidates.filter((p) => {
  const e = ents[p.qid] || {};
  if (Object.keys(p.ranks).length || iniSet.has(p.title) || wdUnivSet.has(p.title)) return true;
  if (claim(e, 'P576').length) return false; // dissolved
  if (/\bcampus\b|^Department of|^School of|^Faculty of|^Centre for|^Center for/i.test(p.title)) return false;
  if (collegeSet.has(p.title)) return isInstitution(e, p.title);
  // from university categories: must look like a university, not a college or a person
  return isInstitution(e, p.title) && UNIVERSITY_NAME.test(p.title + ' ' + (e.labels?.en?.value || ''));
});
console.log('Dropped (not an institution, dissolved, campus or department):', candidates.length - kept.length);

const typeIds = kept.flatMap((p) => claim(ents[p.qid], 'P31').map((v) => v.id));
const placeIds = kept.flatMap((p) => claim(ents[p.qid], 'P131').map((v) => v.id).slice(0, 1));
const names = await labels([...typeIds, ...placeIds]);

const clean = (o) => Object.fromEntries(Object.entries(o).filter(([, v]) => v !== null && v !== undefined && v !== ''));
const institutes = kept.map((p) => {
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
  const typeLabels = claim(e, 'P31').map((v) => names[v.id] || '');
  const isUniv = UNIVERSITY_NAME.test(name + ' ' + p.title) || univCat.has(p.title) || /universit/i.test(typeLabels.join(' '));
  const isEng = collegeSet.has(p.title) || !!p.ranks.NIRF_E;
  let cat, own;
  if (central !== 'Other') { cat = central; own = 'Central Govt'; }
  else if (isUniv) {
    const t = universityType(univCat.get(p.title), typeLabels, box);
    cat = { central: 'CentralU', state: 'StateU', deemed: 'DeemedU', private: 'PrivateU' }[t] || 'OtherU';
    own = t === 'central' ? 'Central Govt' : t === 'state' ? 'Govt' : t === 'private' ? 'Private' : ownership(box, e, name);
  } else if (iniSet.has(p.title)) { cat = 'INI'; own = 'Central Govt'; }
  else if (isEng) { own = ownership(box, e, name); cat = own === 'Private' ? 'Private' : own === 'Govt' ? 'Govt' : 'Other'; }
  else { cat = 'Institute'; own = ownership(box, e, name); }
  const best = Math.min(...Object.entries(p.ranks).filter(([k]) => k.startsWith('NIRF')).map(([, r]) => r.sortKey), 9999);
  return {
    ...clean({
      id: p.qid,
      name,
      category: cat,
      ownership: own,
      location: names[placeId] || null,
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
    }),
    ranks: p.ranks,
    _best: best,
  };
}).sort((a, b) => a._best - b._best || a.name.localeCompare(b.name));
for (const i of institutes) delete i._best;

await mkdir(new URL('../data/', import.meta.url), { recursive: true });
const used = Object.keys(RANKINGS).filter((k) => institutes.some((i) => i.ranks[k]));
const out = {
  generated: new Date().toISOString(),
  sources: [
    'Rankings (NIRF by the Ministry of Education, Govt. of India; QS; Times Higher Education; ARWU; Outlook; India Today; Business Today; Financial Times; The Economist), as recorded with citations in English Wikipedia "Infobox India university ranking" (CC BY-SA 4.0)',
    'Wikidata (CC0): list of universities in India and Institutes of National Importance, location, official website, public phone/email, student count, founding year, logo',
    'English Wikipedia university and "Engineering colleges in India" category trees and university infoboxes (CC BY-SA 4.0): college list, university type, government/private type, address',
  ],
  rankings: Object.fromEntries(used.map((k) => [k, RANKINGS[k]])),
  institutes,
};
await writeFile(new URL('../data/institutes.json', import.meta.url), JSON.stringify(out, null, 1));
const stats = (k) => institutes.filter((i) => i[k]).length;
console.log(`Wrote ${institutes.length} institutes | website ${stats('website')} | coords ${stats('lat')} | phone ${stats('phone')} | email ${stats('email')}`);
console.log('By category:', Object.entries(institutes.reduce((m, i) => ((m[i.category] = (m[i.category] || 0) + 1), m), {})));
console.log('With any rank:', institutes.filter((i) => Object.keys(i.ranks).length).length);
console.log('Per ranking:', used.map((k) => `${k}=${institutes.filter((i) => i.ranks[k]).length}`).join(' '));
