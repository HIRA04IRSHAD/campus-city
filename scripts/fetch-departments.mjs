// Reads each institute's own website and builds data/departments.json:
//   - the departments the site links to (name + page URL)
//   - the Head of Department (HOD) email, only when the site itself publishes it
//     next to words like "HOD" / "Head of Department", or as an address like hodcse@...
// Nothing is guessed: every email comes with the page it was found on.
//
// Run:   node scripts/fetch-departments.mjs
// Flags: --limit=20        only process the first 20 institutes still to do
//        --only=Q858662    only these Wikidata ids (comma separated)
//        --refresh         re-check institutes that were already done
//        --concurrency=6   sites fetched in parallel (each site is fetched one page at a time)
// Progress is saved as it goes, so the run can be stopped and started again.
import { readFile, writeFile } from 'node:fs/promises';

const OUT = new URL('../data/departments.json', import.meta.url);
const IN = new URL('../data/institutes.json', import.meta.url);
const UA = 'CampusCityBot/0.1 (+https://github.com/HIRA04IRSHAD/campus-city; reads public department contact pages)';
const PAGE_TIMEOUT = 20000;
const MAX_PAGES_PER_SITE = 45;
const MAX_BYTES = 3_000_000;
const DELAY_MS = 600;

const args = Object.fromEntries(process.argv.slice(2).map((a) => {
  const [k, v] = a.replace(/^--/, '').split('=');
  return [k, v ?? true];
}));
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

// ---------- department names ----------
// Order matters: more specific names first.
export const DEPARTMENTS = [
  ['Computer Science and Engineering (AI & ML)', /artificial intelligence (and|&) machine learning|\bai ?(&|and)? ?ml\b|\baiml\b/i, ['aiml', 'csm']],
  ['Artificial Intelligence and Data Science', /artificial intelligence (and|&) data science|\bai ?(&|and)? ?ds\b|\baids\b/i, ['aids', 'aid', 'ads']],
  ['Data Science', /\bdata science/i, ['ds', 'csd']],
  ['Artificial Intelligence', /\bartificial intelligence/i, ['ai']],
  ['Computer Applications', /computer applications?|\bmca\b/i, ['mca', 'ca']],
  ['Computer Science and Engineering', /computer science|\bcse\b|computer (engg|engineering)|\bcomputer\b/i, ['cse', 'cs', 'comp', 'cse1', 'cseds']],
  ['Information Technology', /information technology|\bdept\.? of it\b|\bi\.t\.?\s+dep/i, ['it', 'infotech']],
  ['Electronics and Communication Engineering', /electronics (and|&) (tele)?communication|\bece\b|\bentc?\b|\betce\b/i, ['ece', 'ec', 'etc', 'entc', 'etce']],
  ['Electrical and Electronics Engineering', /electrical (and|&) electronics|\beee\b/i, ['eee']],
  ['Electronics and Instrumentation Engineering', /instrumentation|\beie\b/i, ['eie', 'ei', 'ice', 'inst']],
  ['Electronics Engineering', /\belectronics\b/i, ['elex', 'etrx', 'ee2']],
  ['Electrical Engineering', /\belectrical\b/i, ['ee', 'elec', 'eed']],
  ['Biomedical Engineering', /bio-?medical/i, ['bme', 'bm']],
  ['Biotechnology', /bio-?technology|bio ?sciences?|biological|\bbioengineering/i, ['bt', 'biotech', 'bio', 'bsbe']],
  ['Mechanical Engineering', /mechanical|\bmech\b/i, ['me', 'mech', 'mechanical']],
  ['Civil Engineering', /\bcivil\b/i, ['ce', 'civil', 'cv']],
  ['Chemical Engineering', /chemical engineering|\bche\b/i, ['che', 'chemical', 'ch']],
  ['Aerospace Engineering', /aerospace|aeronautic/i, ['ae', 'aero', 'ase']],
  ['Metallurgical and Materials Engineering', /metallurg|materials (science|engineering)/i, ['mme', 'meta', 'mm', 'mse']],
  ['Mining Engineering', /\bmining\b/i, ['mining', 'mn']],
  ['Production and Industrial Engineering', /production|industrial (and|&|engineering)|manufacturing/i, ['pe', 'ie', 'pie', 'ipe']],
  ['Automobile Engineering', /automobile|automotive/i, ['auto', 'au']],
  ['Agricultural Engineering', /agricultur/i, ['agri', 'ag']],
  ['Food Technology', /food (technology|engineering|science)/i, ['ft', 'food']],
  ['Textile Technology', /textile/i, ['tt', 'textile']],
  ['Petroleum Engineering', /petroleum/i, ['pe2', 'petroleum']],
  ['Ocean and Naval Engineering', /ocean|naval/i, ['oe', 'naval']],
  ['Ceramic Engineering', /ceramic/i, ['cer']],
  ['Environmental Engineering', /environment/i, ['env', 'ese']],
  ['Earth Sciences', /earth sciences?|geolog|geophysic/i, ['es', 'geo']],
  ['Architecture and Planning', /architecture|planning/i, ['arch', 'ar']],
  ['Pharmacy', /pharma/i, ['pharma', 'pharmacy']],
  ['Mathematics', /mathematic/i, ['maths', 'math', 'ma']],
  ['Physics', /\bphysics\b/i, ['phy', 'ph', 'physics']],
  ['Chemistry', /\bchemistry\b/i, ['chem', 'cy', 'chemistry']],
  ['Humanities and Social Sciences', /humanities|social sciences?|\bhss\b|english/i, ['hss', 'hs', 'hum']],
  ['Management Studies', /management|business administration|\bmba\b|school of business/i, ['mba', 'dms', 'som', 'mgmt']],
];
const ABBR = new Map();
for (const [name, , abbrs] of DEPARTMENTS) for (const a of abbrs) if (!ABBR.has(a)) ABBR.set(a, name);

export function deptFromText(text) {
  if (!text) return null;
  const t = text.replace(/\s+/g, ' ').trim();
  if (t.length > 120) return null; // long text is a paragraph, not a department name
  for (const [name, re] of DEPARTMENTS) if (re.test(t)) return name;
  return null;
}
export function deptFromEmail(email) {
  const local = email.split('@')[0].toLowerCase();
  const m = local.match(/^hod[._-]?([a-z0-9]+)$/) || local.match(/^([a-z0-9]+)[._-]?hod$/) || local.match(/^head[._-]?([a-z0-9]+)$/) || local.match(/^([a-z0-9]+)[._-]head$/);
  return m ? ABBR.get(m[1]) || null : null;
}

// ---------- HTML helpers (no dependencies) ----------
const ENT = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ', commat: '@', period: '.' };
export function decodeEntities(s) {
  return s.replace(/&(#x?[0-9a-f]+|[a-z]+);/gi, (m, e) => {
    if (e[0] === '#') {
      const n = e[1].toLowerCase() === 'x' ? parseInt(e.slice(2), 16) : parseInt(e.slice(1), 10);
      return Number.isFinite(n) ? String.fromCodePoint(n) : m;
    }
    return ENT[e.toLowerCase()] ?? m;
  });
}
// Cloudflare "email protection": <a data-cfemail="hex"> or /cdn-cgi/l/email-protection#hex
export function decodeCf(hex) {
  const key = parseInt(hex.slice(0, 2), 16);
  let out = '';
  for (let i = 2; i < hex.length; i += 2) out += String.fromCharCode(parseInt(hex.slice(i, i + 2), 16) ^ key);
  return out;
}
export function htmlToText(html) {
  let h = html
    .replace(/<(script|style|noscript|svg)\b[\s\S]*?<\/\1>/gi, ' ')
    .replace(/<!--[\s\S]*?-->/g, ' ')
    .replace(/<a\b[^>]*data-cfemail="([0-9a-f]+)"[^>]*>[\s\S]*?<\/a>/gi, (_, hex) => ' ' + decodeCf(hex) + ' ')
    .replace(/<span\b[^>]*data-cfemail="([0-9a-f]+)"[^>]*>[\s\S]*?<\/span>/gi, (_, hex) => ' ' + decodeCf(hex) + ' ')
    .replace(/href="mailto:([^"?]+)[^"]*"/gi, (_, e) => '> ' + e + ' <x ')
    .replace(/<(br|p|div|li|tr|td|th|h[1-6]|table|section|article)\b[^>]*>/gi, '\n')
    .replace(/<[^>]+>/g, ' ');
  return decodeEntities(h).replace(/[ \t\f\r]+/g, ' ').replace(/\n\s*/g, '\n');
}
// Turns "hodcse [at] nitt [dot] edu" style addresses into real ones
export function deobfuscate(text) {
  return text
    .replace(/\s*[\[\(\{<]\s*(at|AT|@)\s*[\]\)\}>]\s*/g, '@')
    .replace(/\s*[\[\(\{<]\s*(dot|DOT|\.)\s*[\]\)\}>]\s*/g, '.')
    .replace(/(\w)\s+(?:at|AT)\s+(\w+)\s+(?:dot|DOT)\s+(\w)/g, '$1@$2.$3')
    .replace(/(@[\w.-]+?)\s+(?:dot|DOT)\s+(\w)/g, '$1.$2');
}
const EMAIL_RE = /[a-z0-9][a-z0-9._%+-]{0,63}@[a-z0-9-]+(?:\.[a-z0-9-]+)*\.[a-z]{2,}/gi;
const HOD_RE = /\bH\.?\s?O\.?\s?D\b|head\s+of\s+(the\s+)?(dep|dept|department|division)|\bdepartment\s+head\b|\bhead\s*[,:\-–(]|\bchair\s*person\b|\bhead\s*$/im;
const BAD_EMAIL = /\.(png|jpe?g|gif|webp|svg|css|js)$|@(example|domain|email|sentry|wixpress)\./i;

export function extractLinks(html, baseUrl) {
  const out = [];
  const re = /<a\b([^>]*)>([\s\S]*?)<\/a>/gi;
  let m;
  while ((m = re.exec(html))) {
    const href = (m[1].match(/href\s*=\s*["']([^"']+)["']/i) || [])[1];
    if (!href || /^(mailto|tel|javascript):|^#/i.test(href)) continue;
    let url;
    try { url = new URL(decodeEntities(href.trim()), baseUrl); } catch { continue; }
    if (!/^https?:$/.test(url.protocol)) continue;
    url.hash = '';
    if (/\.(pdf|jpe?g|png|gif|zip|rar|docx?|xlsx?|pptx?|mp4|mp3)$/i.test(url.pathname)) continue;
    const title = (m[1].match(/title\s*=\s*["']([^"']+)["']/i) || [])[1] || '';
    const text = decodeEntities(m[2].replace(/<[^>]+>/g, ' ')).replace(/\s+/g, ' ').trim() || title;
    out.push({ url: url.href, text });
  }
  return out;
}

// Emails on a page that the page itself marks as a HOD's
export function findHodEmails(html) {
  const text = deobfuscate(htmlToText(html));
  const found = [];
  let m;
  EMAIL_RE.lastIndex = 0;
  while ((m = EMAIL_RE.exec(text))) {
    const email = m[0].replace(/\.$/, '').toLowerCase();
    if (BAD_EMAIL.test(email) || found.some((f) => f.email === email)) continue;
    const before = text.slice(Math.max(0, m.index - 220), m.index);
    const after = text.slice(m.index + m[0].length, m.index + m[0].length + 60);
    const local = email.split('@')[0];
    const byAddress = /(^|[._-])hod([._-]|$)|^hod|hod$|^head[._-]?[a-z]+$/.test(local);
    // the nearest line or two before the address is where a "HOD" label usually sits
    const near = before.split('\n').slice(-3).join('\n');
    const byLabel = HOD_RE.test(near) || /^\s*\)?\s*\(?\s*(HOD|Head)\b/i.test(after);
    if (!byAddress && !byLabel) continue;
    const ctx = (near + ' ' + after).replace(/\s+/g, ' ');
    const name = (near.match(/\b(?:Dr|Prof|Mr|Mrs|Ms|Shri|Smt)\.?[ ]+[A-Z][A-Za-z.]*(?:[ ]+[A-Z][A-Za-z.]*){0,4}/g) || []).pop() || null;
    found.push({ email, byAddress, byLabel, name: name ? name.trim() : null, dept: deptFromEmail(email) || deptFromText(lastLines(near)) || null, context: ctx.slice(-160) });
  }
  return found;
}
function lastLines(s) {
  // department name written just before the address, e.g. "HOD, Civil Engineering: hodcivil@..."
  const lines = s.split('\n').map((l) => l.trim()).filter(Boolean).slice(-2);
  for (const l of lines.reverse()) {
    for (const part of l.split(/[,:|–-]/)) { const d = deptFromText(part); if (d) return part; }
  }
  return null;
}

// ---------- fetching ----------
async function get(url) {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), PAGE_TIMEOUT);
  try {
    const res = await fetch(url, { headers: { 'User-Agent': UA, Accept: 'text/html,*/*;q=0.5' }, redirect: 'follow', signal: ctrl.signal });
    const type = res.headers.get('content-type') || '';
    if (!res.ok) return { error: 'HTTP ' + res.status, status: res.status };
    if (type && !/html|xml|text\/plain/i.test(type)) return { error: 'not html' };
    const buf = await res.arrayBuffer();
    if (buf.byteLength > MAX_BYTES) return { error: 'too large' };
    return { html: new TextDecoder('utf-8').decode(buf), url: res.url || url };
  } catch (e) {
    return { error: e.name === 'AbortError' ? 'timeout' : (e.cause?.code || e.message) };
  } finally {
    clearTimeout(timer);
  }
}

async function robotsFor(origin) {
  const r = await get(origin + '/robots.txt');
  const rules = [];
  if (!r.html) return rules;
  let applies = false, sawRule = false;
  for (const raw of r.html.split('\n')) {
    const line = raw.replace(/#.*/, '').trim();
    const [k, ...rest] = line.split(':');
    const v = rest.join(':').trim();
    if (/^user-agent$/i.test(k)) {
      if (sawRule) { applies = false; sawRule = false; }
      if (v === '*' || /campuscity/i.test(v)) applies = true;
    } else if (/^disallow$/i.test(k)) {
      sawRule = true;
      if (applies && v) rules.push(v);
    } else if (/^allow$/i.test(k)) sawRule = true;
  }
  return rules;
}
const allowedBy = (rules, url) => { const p = new URL(url).pathname; return !rules.some((r) => p.startsWith(r)); };

const baseDomain = (host) => {
  const h = host.replace(/^www\d?\./, '');
  const parts = h.split('.');
  // keep e.g. iitm.ac.in, nitt.edu, srmist.edu.in
  const n = /\.(ac|edu|co|org|gov|res|nic)\.in$/.test(h) ? 3 : 2;
  return parts.slice(-n).join('.');
};

const INDEX_RE = /\bdepartments?\b|\bdept\.?s?\b|academics?|\bschools?\b|\bdisciplines?\b|\bbranches\b|\bprogrammes?\b|\bcourses\b/i;
const CONTACT_RE = /contact|directory|\bhods?\b|heads? of (the )?dep|administration|who.?s who|key (people|officials)|telephone/i;
const DEPT_SUBPAGE_RE = /\bhod\b|head|faculty|people|contact|about|message|desk/i;

export async function crawl(inst) {
  const start = inst.website.replace(/\/+$/, '');
  let home = await get(start);
  if (!home.html && start.startsWith('https://')) home = await get(start.replace(/^https:/, 'http:'));
  if (!home.html && start.startsWith('http://')) home = await get(start.replace(/^http:/, 'https:'));
  if (!home.html) return { status: 'unreachable', error: home.error };

  const origin = new URL(home.url).origin;
  const root = baseDomain(new URL(home.url).hostname);
  const rules = await robotsFor(origin);
  const sameSite = (u) => { const h = new URL(u).hostname; return h === root || h.endsWith('.' + root); };

  const seen = new Set([home.url, start]);
  const depts = new Map(); // name -> { name, url, hod }
  const hods = [];
  // queue entries: { url, kind: 'index'|'contact'|'dept'|'deptsub', dept }
  const queue = [];
  const enqueue = (link, kind, dept) => {
    if (seen.has(link.url) || !sameSite(link.url) || !allowedBy(rules, link.url)) return;
    seen.add(link.url);
    queue.push({ url: link.url, kind, dept });
  };
  const consider = (links, fromKind, fromDept) => {
    for (const l of links) {
      const d = deptFromText(l.text);
      if (d && /\bdep|engg|engineering|science|technology|studies|applications|management|architecture|pharmacy|\b[A-Z]{2,5}\b/i.test(l.text)) {
        if (!depts.has(d)) depts.set(d, { name: d, url: l.url, hod: null });
        if (fromKind !== 'deptsub') enqueue(l, 'dept', d);
      } else if (fromKind === 'dept' && DEPT_SUBPAGE_RE.test(l.text + ' ' + l.url)) enqueue(l, 'deptsub', fromDept);
      else if ((fromKind === 'home' || fromKind === 'index') && INDEX_RE.test(l.text)) enqueue(l, 'index');
      else if ((fromKind === 'home' || fromKind === 'index') && CONTACT_RE.test(l.text)) enqueue(l, 'contact');
    }
  };
  const take = (html, url, dept) => {
    for (const h of findHodEmails(html)) {
      const name = h.dept || dept || null;
      hods.push({ ...h, dept: name, source: url });
    }
  };

  take(home.html, home.url, null);
  consider(extractLinks(home.html, home.url), 'home');
  let pages = 1;
  const order = { index: 0, dept: 1, contact: 2, deptsub: 3 };
  while (queue.length && pages < MAX_PAGES_PER_SITE) {
    queue.sort((a, b) => order[a.kind] - order[b.kind]);
    const item = queue.shift();
    await sleep(DELAY_MS);
    const page = await get(item.url);
    pages++;
    if (!page.html) continue;
    take(page.html, page.url, item.kind === 'dept' || item.kind === 'deptsub' ? item.dept : null);
    if (item.kind !== 'deptsub') consider(extractLinks(page.html, page.url), item.kind, item.dept);
  }

  // Attach each HOD email to its department. Prefer addresses that are clearly a HOD's (hodcse@)
  // and addresses on the institute's own domain.
  const score = (h) => (h.byAddress ? 2 : 0) + (h.byLabel ? 1 : 0) + (h.email.endsWith(root) ? 2 : 0) + (h.name ? 0.5 : 0);
  for (const h of hods.sort((a, b) => score(b) - score(a))) {
    if (!h.dept) continue;
    if (!depts.has(h.dept)) depts.set(h.dept, { name: h.dept, url: null, hod: null });
    const d = depts.get(h.dept);
    if (!d.hod) d.hod = { email: h.email, name: h.name, source: h.source };
  }
  const list = [...depts.values()].sort((a, b) => a.name.localeCompare(b.name));
  return {
    status: list.length ? 'ok' : 'no departments found',
    site: home.url,
    pagesRead: pages,
    departments: list,
  };
}

// ---------- main ----------
async function main() {
  const { institutes } = JSON.parse(await readFile(IN, 'utf8'));
  let out;
  try { out = JSON.parse(await readFile(OUT, 'utf8')); } catch { out = null; }
  if (!out || !out.institutes) out = { institutes: {} };
  out.source = 'Read from each institute\'s own website by scripts/fetch-departments.mjs. Each HOD email links to the page it was found on.';

  let todo = institutes.filter((i) => i.website);
  if (args.only) { const ids = String(args.only).split(','); todo = todo.filter((i) => ids.includes(i.id)); }
  if (!args.refresh) todo = todo.filter((i) => !out.institutes[i.id]);
  if (args.limit) todo = todo.slice(0, Number(args.limit));
  console.log(`${todo.length} institutes to check (${institutes.filter((i) => i.website).length} have a website)`);

  const save = async () => {
    out.generated = new Date().toISOString();
    const v = Object.values(out.institutes);
    out.summary = {
      checked: v.length,
      withDepartments: v.filter((x) => x.departments?.length).length,
      departments: v.reduce((s, x) => s + (x.departments?.length || 0), 0),
      withHodEmail: v.filter((x) => x.departments?.some((d) => d.hod)).length,
      hodEmails: v.reduce((s, x) => s + (x.departments?.filter((d) => d.hod).length || 0), 0),
      unreachable: v.filter((x) => x.status === 'unreachable').length,
    };
    await writeFile(OUT, JSON.stringify(out, null, 1) + '\n');
  };

  const conc = Number(args.concurrency || 6);
  let next = 0, done = 0;
  const worker = async () => {
    while (next < todo.length) {
      const inst = todo[next++];
      let r;
      try { r = await crawl(inst); } catch (e) { r = { status: 'error', error: e.message }; }
      out.institutes[inst.id] = { name: inst.name, checkedAt: new Date().toISOString().slice(0, 10), ...r };
      done++;
      const hodN = r.departments?.filter((d) => d.hod).length || 0;
      console.log(`[${done}/${todo.length}] ${inst.name}: ${r.status}${r.departments ? `, ${r.departments.length} depts, ${hodN} HOD emails` : r.error ? ' (' + r.error + ')' : ''}`);
      if (done % 10 === 0) await save();
    }
  };
  await Promise.all(Array.from({ length: conc }, worker));
  await save();
  console.log('Summary:', out.summary);
}

if (import.meta.url === `file://${process.argv[1]}` || process.argv[1]?.endsWith('fetch-departments.mjs')) main();
