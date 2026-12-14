import * as THREE from 'three';
import { MapControls } from 'three/addons/controls/MapControls.js';
import { CSS2DRenderer, CSS2DObject } from 'three/addons/renderers/CSS2DRenderer.js';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';

// ---------- config ----------
const CONFIG = {
  // Set to "your-github-user/your-repo" to receive submissions as GitHub issues (free moderation queue).
  githubRepo: 'HIRA04IRSHAD/campus-city',
  // Used when an organisation has not submitted its own hours. Shown as "typical", never as verified.
  defaultHours: { days: [1, 2, 3, 4, 5], open: '09:00', close: '17:30', tz: 'Asia/Kolkata', verified: false },
};

const DISTRICTS = [
  { key: 'IIT', name: 'IITs', color: '#ff8a5c', center: true },
  { key: 'NIT', name: 'NITs', color: '#5cc8ff' },
  { key: 'IIIT', name: 'IIITs & IISERs', color: '#b68cff', members: ['IIIT', 'IISER'] },
  { key: 'INI', name: 'Other national institutes', color: '#ff6fb5' },
  { key: 'CentralU', name: 'Central universities', color: '#4fe3d0' },
  { key: 'StateU', name: 'State universities', color: '#a6e35d' },
  { key: 'DeemedU', name: 'Deemed universities', color: '#e7a6ff' },
  { key: 'PrivateU', name: 'Private universities', color: '#ffb347' },
  // 'University': NIRF-only universities from data/rankings.json, whose type NIRF does not state
  { key: 'OtherU', name: 'Universities, type not stated', color: '#c3c9d9', members: ['OtherU', 'University'] },
  { key: 'Govt', name: 'Govt engineering colleges', color: '#7ee0a1' },
  { key: 'Private', name: 'Private engineering colleges', color: '#ffd166' },
  { key: 'Other', name: 'Engineering colleges, type not stated', color: '#9aa3b8' },
  // districts for institutions that are only in an official NIRF 2025 list (data/rankings.json "added")
  { key: 'Medical', name: 'Medical & dental', color: '#ff6b9d' },
  { key: 'Management', name: 'Management', color: '#c3e86b' },
  { key: 'Pharmacy', name: 'Pharmacy', color: '#7aa2ff' },
  { key: 'Law', name: 'Law', color: '#d9a066' },
  { key: 'Agriculture', name: 'Agriculture', color: '#8fbf5a' },
  { key: 'Institute', name: 'Other colleges & institutes', color: '#8fa8ff' },
];
const districtOf = (cat) => DISTRICTS.find((d) => (d.members || [d.key]).includes(cat)) || DISTRICTS.find((d) => d.key === 'Other');
const TYPE_LABEL = {
  IIT: 'IIT · Central Govt', NIT: 'NIT · Central Govt', IIIT: 'IIIT', IISER: 'IISER · Central Govt', INI: 'Institute of National Importance',
  CentralU: 'Central university', StateU: 'State university', DeemedU: 'Deemed university', PrivateU: 'Private university', OtherU: 'University (type not stated)',
  University: 'University (type not stated)', Medical: 'Medical or dental college', Management: 'Management institute', Pharmacy: 'Pharmacy college', Law: 'Law school', Agriculture: 'Agriculture institute',
  Govt: 'Government engineering college', Private: 'Private engineering college', Other: 'Engineering college (govt/private not stated)', Institute: 'College / institute',
};

const CELL = 11;
const $ = (id) => document.getElementById(id);
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const safeUrl = (u) => { try { const x = new URL(u); return /^https?:$/.test(x.protocol) ? x.href : null; } catch { return null; } };

// ---------- data ----------
const [base, subs, deptData, rankData] = await Promise.all([
  fetch('data/institutes.json').then((r) => r.json()),
  fetch('data/submissions.json').then((r) => (r.ok ? r.json() : [])).catch(() => []),
  fetch('data/departments.json').then((r) => (r.ok ? r.json() : null)).catch(() => null),
  fetch('data/rankings.json').then((r) => (r.ok ? r.json() : null)).catch(() => null),
]);
// Institutions that appear in an official NIRF list but were not in the Wikidata list get their own buildings
if (rankData) base.institutes.push(...rankData.added.map((a) => ({ ...a })));
for (const o of base.institutes) {
  const d = deptData?.institutes?.[o.id];
  if (d?.departments?.length) { o.depts = d.departments; o.deptsChecked = d.checkedAt; o.headTitle = d.headTitle || 'HOD'; }
}
const orgs = mergeSubmissions(base.institutes, subs);
for (const o of orgs) o.ranks ||= {};

// ---------- rankings ----------
// Two sources share one model, o.ranks[key] = { rank | band, year, sortKey }:
// - the official NIRF 2025 lists (data/rankings.json), keys NIRF25_<list>. NIRF publishes exact ranks at the
//   top and bands (e.g. 101-150) below; a band sorts at its midpoint and is always shown as the band.
// - each institute's Wikipedia ranking box (data/institutes.json "rankings"): NIRF, QS, THE, ARWU and
//   Indian magazines, the latest year on that page, so years differ between institutes.
const bandMid = (b) => { const [a, z] = String(b).split('-').map(Number); return z ? (a + z) / 2 : a; };
const RANKINGS = {}, RANK_URL = {};
for (const r of rankData?.rankings || []) { RANKINGS['NIRF25_' + r.key] = r.label; RANK_URL['NIRF25_' + r.key] = r.url; }
Object.assign(RANKINGS, base.rankings || { NIRF_E: 'NIRF Engineering' });
if (rankData) {
  for (const o of orgs) {
    for (const [k, r] of Object.entries(rankData.ranks[o.id] || {})) {
      o.ranks['NIRF25_' + k] = { ...r, year: rankData.year, sortKey: r.rank ?? bandMid(r.band) };
    }
  }
}
const rankCount = Object.fromEntries(Object.keys(RANKINGS).map((k) => [k, orgs.filter((o) => o.ranks[k]).length]));
const maxKey = Object.fromEntries(Object.keys(RANKINGS).map((k) => [k, Math.max(1, ...orgs.map((o) => o.ranks[k]?.sortKey || 0))]));
let rankBy = new URLSearchParams(location.search).get('rank');
if (!rankCount[rankBy]) rankBy = ['NIRF25_overall', 'NIRF_O'].find((k) => rankCount[k]) || Object.keys(RANKINGS).find((k) => rankCount[k]);
$('count').textContent = orgs.length;
$('sources').innerHTML = base.sources.map((s) => `<li>${esc(s)}</li>`).join('')
  + (rankData ? `<li>${esc(rankData.source)}: ${rankData.rankings.length} ranking lists</li>` : '')
  + '<li>Approved community submissions</li>';

function mergeSubmissions(list, submissions) {
  const byName = new Map(list.map((o) => [o.name.toLowerCase(), o]));
  for (const s of submissions) {
    if (s.type && s.type !== 'Institute') continue; // companies/startups get their own districts later
    const subCat = s.ownership === 'Private' ? 'Private' : s.ownership === 'Govt' ? 'Govt' : null;
    const rank = s.rank ? { NIRF_E: { rank: +s.rank, year: s.year || null, sortKey: +s.rank } } : null;
    const target = byName.get(String(s.name).toLowerCase());
    const patch = {
      website: s.website, city: s.city, state: s.state, email: s.email, phone: s.phone,
      hours: s.hours ? { ...s.hours, tz: 'Asia/Kolkata', verified: true } : undefined,
      hiring: s.hiring,
      // only engineering-college districts are decided by govt/private; universities keep their type
      category: target && !['Govt', 'Private', 'Other'].includes(target.category) ? undefined : subCat,
    };
    Object.keys(patch).forEach((k) => patch[k] == null || patch[k] === '' ? delete patch[k] : 0);
    if (target) { Object.assign(target, patch); if (rank) target.ranks = { ...target.ranks, ...rank }; }
    else list.push({ id: 'sub-' + list.length, name: s.name, category: subCat || 'Other', ranks: rank || {}, ...patch, community: true });
  }
  return list;
}

// ---------- opening hours ----------
const toMin = (t) => { const [h, m] = t.split(':').map(Number); return h * 60 + m; };
let timeOverride = null; // { day, minutes } when the user scrubs time
function nowIST() {
  if (timeOverride) return timeOverride;
  const parts = new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Kolkata', weekday: 'short', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).formatToParts(new Date());
  const get = (t) => parts.find((p) => p.type === t).value;
  const day = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(get('weekday'));
  return { day, minutes: +get('hour') * 60 + +get('minute') };
}
const hoursOf = (o) => o.hours || CONFIG.defaultHours;
function isOpen(o, t = nowIST()) {
  const h = hoursOf(o);
  return h.days.includes(t.day) && t.minutes >= toMin(h.open) && t.minutes < toMin(h.close);
}
const DAY = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
function hoursText(o) {
  const h = hoursOf(o);
  const d = h.days.join() === '1,2,3,4,5' ? 'Mon–Fri' : h.days.join() === '1,2,3,4,5,6' ? 'Mon–Sat' : h.days.length === 7 ? 'Every day' : h.days.map((x) => DAY[x]).join(', ');
  return `${d} ${h.open}–${h.close} IST` + (h.verified ? '' : ' (typical office hours, not verified)');
}

// ---------- scene ----------
const container = $('scene');
const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
renderer.setSize(innerWidth, innerHeight);
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.5;
container.appendChild(renderer.domElement);

const labelRenderer = new CSS2DRenderer();
labelRenderer.setSize(innerWidth, innerHeight);
Object.assign(labelRenderer.domElement.style, { position: 'absolute', top: '0', pointerEvents: 'none' });
container.appendChild(labelRenderer.domElement);

const scene = new THREE.Scene();
scene.background = new THREE.Color('#070a14');
scene.fog = new THREE.FogExp2('#070a14', 0.0011);

const camera = new THREE.PerspectiveCamera(50, innerWidth / innerHeight, 1, 12000);
camera.position.set(140, 210, 300);
const controls = new MapControls(camera, renderer.domElement);
controls.enableDamping = true;
controls.maxPolarAngle = 1.38;
controls.minDistance = 30;
controls.maxDistance = 4000;

scene.add(new THREE.HemisphereLight('#7f92c9', '#1a1f30', 1.6));
const moon = new THREE.DirectionalLight('#9fb3ff', 0.9);
moon.position.set(-200, 300, 120);
scene.add(moon);
const fill = new THREE.DirectionalLight('#6f7fb0', 0.8);
fill.position.set(250, 120, 300);
scene.add(fill);

const composer = new EffectComposer(renderer);
composer.addPass(new RenderPass(scene, camera));
const bloom = new UnrealBloomPass(new THREE.Vector2(innerWidth, innerHeight), 0.7, 0.4, 0.42);
composer.addPass(bloom);
composer.addPass(new OutputPass());

const ground = new THREE.Mesh(new THREE.PlaneGeometry(16000, 16000), new THREE.MeshStandardMaterial({ color: '#0a0e1a', roughness: 1 }));
ground.rotation.x = -Math.PI / 2;
scene.add(ground);

// ---------- textures ----------
function windowTexture(lit) {
  const c = document.createElement('canvas');
  c.width = 64; c.height = 64;
  const g = c.getContext('2d');
  g.fillStyle = lit ? '#000' : '#6b7aa3';
  g.fillRect(0, 0, 64, 64);
  for (let y = 4; y < 64; y += 16) for (let x = 4; x < 64; x += 16) {
    const on = Math.random() > 0.18;
    g.fillStyle = lit ? (on ? (Math.random() > 0.8 ? '#ffe2a6' : '#f0b04a') : '#000') : '#2a3350';
    g.fillRect(x, y, 8, 10);
  }
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.colorSpace = THREE.SRGBColorSpace;
  t.magFilter = THREE.NearestFilter;
  return t;
}
const facadeTex = windowTexture(false);
const glowTex = windowTexture(true);

// Shared materials (one per look, not one per building) keep thousands of buildings fast
const matCache = new Map();
function sideMat(ranked, lit, dim) {
  const k = `s${+ranked}${+lit}${+dim}`;
  if (!matCache.has(k)) matCache.set(k, new THREE.MeshStandardMaterial({
    map: facadeTex, emissiveMap: glowTex, emissive: '#ffffff', emissiveIntensity: lit ? 1.15 : 0,
    color: ranked ? '#d4dbf2' : '#8a93ad', roughness: 0.8, metalness: 0.1,
    transparent: dim, opacity: dim ? 0.12 : 1, depthWrite: !dim,
  }));
  return matCache.get(k);
}
function roofMat(color, dim) {
  const k = `r${color}${+dim}`;
  if (!matCache.has(k)) matCache.set(k, new THREE.MeshStandardMaterial({ color, emissive: color, emissiveIntensity: 0.35, transparent: dim, opacity: dim ? 0.12 : 1, depthWrite: !dim }));
  return matCache.get(k);
}
// Box whose side UVs repeat with its size, so one window texture tiles correctly on every building
function buildingGeometry(w, h) {
  const geo = new THREE.BoxGeometry(w, h, w);
  const uv = geo.attributes.uv;
  for (let i = 0; i < uv.count; i++) {
    const face = Math.floor(i / 4); // 0..5 ; 2 = top, 3 = bottom
    if (face === 2 || face === 3) continue;
    uv.setXY(i, uv.getX(i) * (w / 4), uv.getY(i) * (h / 4));
  }
  // regroup: 4 walls as one draw call, roof as another, drop the hidden bottom face
  const idx = geo.index.array;
  const face = (f) => Array.from(idx.slice(f * 6, f * 6 + 6));
  geo.setIndex([...face(0), ...face(1), ...face(4), ...face(5), ...face(2)]);
  geo.clearGroups();
  geo.addGroup(0, 24, 0);
  geo.addGroup(24, 6, 1);
  geo.translate(0, h / 2, 0);
  return geo;
}

// ---------- layout ----------
function spiralCells(n) {
  const R = Math.ceil(Math.sqrt(n) / 2) + 2;
  const cells = [];
  for (let x = -R; x <= R; x++) for (let z = -R; z <= R; z++) cells.push([x, z]);
  cells.sort((a, b) => a[0] ** 2 + a[1] ** 2 - (b[0] ** 2 + b[1] ** 2) || Math.atan2(a[1], a[0]) - Math.atan2(b[1], b[0]));
  return cells.slice(0, n);
}
// Height from the selected ranking, on a log scale fitted to that ranking's length (rank 1 = tallest)
const rankOf = (o, k = rankBy) => o.ranks?.[k] || null;
function heightOf(o) {
  const k = rankOf(o)?.sortKey;
  if (!k) return 5; // not in this ranking
  const span = Math.log(Math.max(20, maxKey[rankBy] * 1.15));
  return 8 + 82 * Math.pow(Math.max(0, 1 - Math.log(k) / span), 1.4);
}
// Wider towers and red beacons for the top of the list, scaled to the list's length so a
// 10-entry list does not light up entirely and a 300-entry list still has a clear top
const topLimits = () => {
  const n = rankCount[rankBy] || 300;
  return { wide: Math.max(3, Math.min(25, Math.round(n / 4))), beacon: Math.max(1, Math.min(10, Math.round(n / 10))) };
};
// A band is always shown as the band NIRF publishes, never as a guessed rank
const fmtRank = (r) => (r ? (r.rank != null ? `#${r.rank}` : `band ${r.band}`) + (r.year ? ` (${r.year})` : '') : '');

const buildings = [];
const groups = new Map(DISTRICTS.map((d) => [d.key, []]));
orgs.forEach((o, i) => { o.order = i; groups.get(districtOf(o.category).key).push(o); });
// Best ranked in the chosen list first (district centres); unranked keep the data's order (best NIRF first)
const byRank = (a, b) => (rankOf(a)?.sortKey ?? 9999) - (rankOf(b)?.sortKey ?? 9999) || a.order - b.order;

const placed = DISTRICTS.filter((d) => groups.get(d.key).length).map((d) => {
  const list = groups.get(d.key);
  const cells = spiralCells(list.length);
  const radius = (Math.max(1, ...cells.map(([x, z]) => Math.max(Math.abs(x), Math.abs(z)))) + 1) * CELL;
  return { d, list, cells, radius };
});
// downtown in the middle, other districts in a ring, pushed outward until they don't overlap
const ring = placed.filter((p) => !p.d.center);
placed[0].cx = placed[0].cz = 0;
ring.forEach((p, i) => {
  const angle = -0.4 + (i / ring.length) * Math.PI * 2;
  let dist = placed[0].radius + p.radius + 40;
  const overlaps = () => placed.some((q) => q !== p && q.cx !== undefined &&
    Math.abs(q.cx - p.cx) < q.radius + p.radius + 30 && Math.abs(q.cz - p.cz) < q.radius + p.radius + 30);
  do { p.cx = Math.cos(angle) * dist; p.cz = Math.sin(angle) * dist; dist += 6; } while (overlaps());
});

const roadMat = new THREE.MeshStandardMaterial({ color: '#141a2b', roughness: 1 });
for (const p of placed) {
  // district pad
  const pad = new THREE.Mesh(new THREE.PlaneGeometry(p.radius * 2 + 8, p.radius * 2 + 8), new THREE.MeshStandardMaterial({ color: '#0f1424', roughness: 1 }));
  pad.rotation.x = -Math.PI / 2;
  pad.position.set(p.cx, 0.05, p.cz);
  scene.add(pad);
  const edge = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(p.radius * 2 + 8, 0.1, p.radius * 2 + 8)), new THREE.LineBasicMaterial({ color: p.d.color, transparent: true, opacity: 0.35 }));
  edge.position.set(p.cx, 0.1, p.cz);
  scene.add(edge);
  // avenue to downtown
  if (!p.d.center) {
    const len = Math.hypot(p.cx, p.cz);
    const road = new THREE.Mesh(new THREE.PlaneGeometry(10, len), roadMat);
    road.rotation.x = -Math.PI / 2;
    road.rotation.z = -Math.atan2(p.cx, p.cz);
    road.position.set(p.cx / 2, 0.02, p.cz / 2);
    scene.add(road);
  }
  // label
  const el = document.createElement('div');
  el.className = 'district-label';
  el.textContent = `${p.d.name} · ${p.list.length}`;
  el.style.color = p.d.color;
  const label = new CSS2DObject(el);
  label.position.set(p.cx, 2, p.cz + p.radius + 9);
  scene.add(label);

  for (const o of p.list) {
    const mesh = new THREE.Mesh(new THREE.BufferGeometry(), []);
    mesh.userData = { org: o, district: p.d.key, color: p.d.color, h: 0, w: 0, dim: false, p };
    scene.add(mesh);
    buildings.push(mesh);
  }
}
const beaconGeo = new THREE.SphereGeometry(0.7, 8, 8), beaconMat = new THREE.MeshBasicMaterial({ color: '#ff4d4d' });
const meshOf = new Map(buildings.map((b) => [b.userData.org, b]));
// For the selected ranking: sort every district (best ranked in the middle), then size each building
// (log height, wider towers and a red beacon at the top of the list). Geometry is only rebuilt when it changes.
function layoutByRanking() {
  const lim = topLimits();
  for (const p of placed) {
    p.list.sort(byRank);
    p.list.forEach((o, i) => {
      const b = meshOf.get(o), r = rankOf(o);
      const [gx, gz] = p.cells[i];
      b.position.set(p.cx + gx * CELL, 0, p.cz + gz * CELL);
      const h = heightOf(o), w = r && r.sortKey <= lim.wide ? 8 : 6.5;
      b.userData.ranked = !!r;
      if (h !== b.userData.h || w !== b.userData.w) {
        b.geometry.dispose();
        b.geometry = buildingGeometry(w, h);
        Object.assign(b.userData, { h, w });
      }
      const top = !!r && r.sortKey <= lim.beacon;
      if (top && !b.userData.beacon) { b.userData.beacon = new THREE.Mesh(beaconGeo, beaconMat); b.add(b.userData.beacon); }
      if (!top && b.userData.beacon) { b.remove(b.userData.beacon); b.userData.beacon = null; }
      if (b.userData.beacon) b.userData.beacon.position.y = h + 1.2;
    });
  }
}
layoutByRanking();
// frame the whole city, nudged right so the side panel doesn't cover it
{
  const box = new THREE.Box3();
  for (const b of buildings) box.expandByPoint(b.position);
  const c = box.getCenter(new THREE.Vector3());
  const size = box.getSize(new THREE.Vector3()).length();
  scene.fog.density = Math.min(0.0011, 0.75 / size); // keep the far districts visible as the city grows
  const shift = innerWidth > 720 ? -size * 0.12 : 0;
  controls.target.set(c.x + shift, 0, c.z);
  camera.position.set(c.x + shift + size * 0.25, size * 0.55, c.z + size * 0.75);
}

// ---------- state & filters ----------
const activeDistricts = new Set(DISTRICTS.map((d) => d.key));
let openOnly = false, rankedOnly = false;

function applyState() {
  const t = nowIST();
  let open = 0, shown = 0;
  for (const b of buildings) {
    const { org, district, color, ranked } = b.userData;
    const isOn = isOpen(org, t);
    b.userData.open = isOn;
    b.visible = activeDistricts.has(district) && (!rankedOnly || !!rankOf(org));
    if (!b.visible) continue;
    shown++;
    if (isOn) open++;
    const dim = openOnly && !isOn;
    b.userData.dim = dim;
    const side = sideMat(ranked, isOn, dim), roof = roofMat(color, dim);
    b.material = [side, roof];
  }
  const t2 = nowIST();
  $('clock').textContent = `${DAY[t2.day]} ${String(Math.floor(t2.minutes / 60)).padStart(2, '0')}:${String(t2.minutes % 60).padStart(2, '0')} IST`;
  $('openCount').textContent = `${open} of ${shown} lit (open) right now`;
}

$('filters').innerHTML = DISTRICTS.map((d) => `<button class="chip" aria-pressed="true" data-key="${d.key}"><i style="background:${d.color}"></i>${esc(d.name)}</button>`).join('');
$('filters').addEventListener('click', (e) => {
  const b = e.target.closest('.chip');
  if (!b) return;
  const on = b.getAttribute('aria-pressed') !== 'true';
  b.setAttribute('aria-pressed', on);
  on ? activeDistricts.add(b.dataset.key) : activeDistricts.delete(b.dataset.key);
  applyState();
});
$('openOnly').addEventListener('change', (e) => { openOnly = e.target.checked; applyState(); });

// ---------- ranking selector ----------
const RANK_GROUPS = [
  ['NIRF 2025, official lists (Ministry of Education)', (k) => k.startsWith('NIRF25_')],
  ['NIRF, latest on Wikipedia (years differ)', (k) => k.startsWith('NIRF')],
  ['International', (k) => /^(QS_W|QS_A|THE_W|THES_A|THES_E|ARWU_W)$/.test(k)],
  ['India (other)', (k) => /^(QS_INDIA|OUTLOOK|IT_|BT)/.test(k)],
  ['Business schools, international', () => true],
];
const groupOf = (k) => RANK_GROUPS.findIndex(([, test]) => test(k));
$('rankBy').innerHTML = RANK_GROUPS.map(([label], gi) => {
  const opts = Object.keys(RANKINGS).filter((k) => rankCount[k] && groupOf(k) === gi);
  return opts.length ? `<optgroup label="${esc(label)}">${opts.map((k) => `<option value="${k}">${esc(RANKINGS[k])} (${rankCount[k]})</option>`).join('')}</optgroup>` : '';
}).join('');
$('rankBy').value = rankBy;
$('rankBy').addEventListener('change', (e) => setRanking(e.target.value));
$('rankedOnly').addEventListener('change', (e) => { rankedOnly = e.target.checked; applyState(); });
$('rankList').addEventListener('click', (e) => { const li = e.target.closest('li'); if (li) choose(buildings[+li.dataset.b]); });
$('rankList').addEventListener('keydown', (e) => { const li = e.target.closest('li'); if (li && e.key === 'Enter') choose(buildings[+li.dataset.b]); });

function setRanking(k) {
  rankBy = k;
  const url = new URL(location.href);
  url.searchParams.set('rank', k);
  history.replaceState(null, '', url);
  $('rankName').textContent = RANKINGS[k] + ' rank';
  hideCard(); // buildings move to their new places, so a pinned card would point at the wrong spot
  layoutByRanking();
  applyState();
  // the list: every institute in this ranking, best first
  const ranked = buildings.map((b, i) => [b, i]).filter(([b]) => rankOf(b.userData.org))
    .sort(([a], [b]) => byRank(a.userData.org, b.userData.org));
  $('rankSummary').textContent = `${RANKINGS[k]}: ${ranked.length} ranked`;
  $('rankList').innerHTML = ranked.map(([b, i]) => {
    const o = b.userData.org, r = rankOf(o);
    return `<li tabindex="0" data-b="${i}"><b>${esc(r.rank != null ? '#' + r.rank : r.band)}</b><span>${esc(o.name)}<small>${esc([o.city || o.location, r.year].filter(Boolean).join(' · '))}</small></span></li>`;
  }).join('');
  const src = safeUrl(RANK_URL[k]);
  $('rankSource').innerHTML = src
    ? `Official list: <a href="${esc(src)}" target="_blank" rel="noopener">${esc(RANKINGS[k])}</a>. Lower ranks are shown as the band NIRF publishes.`
    : 'From each institute\'s Wikipedia ranking box: the latest year on that page, so years differ between institutes.';
}

const live = $('live'), daySel = $('day'), hour = $('hour');
function syncTime() {
  if (live.checked) { timeOverride = null; const t = nowIST(); daySel.value = t.day; hour.value = Math.floor(t.minutes / 30) / 2; }
  else timeOverride = { day: +daySel.value, minutes: Math.round(+hour.value * 60) };
  daySel.disabled = hour.disabled = live.checked;
  applyState();
}
live.addEventListener('change', syncTime);
daySel.addEventListener('change', syncTime);
hour.addEventListener('input', syncTime);
syncTime();
setInterval(() => live.checked && applyState(), 30_000);

$('collapse').addEventListener('click', () => $('side').classList.toggle('collapsed'));
if (matchMedia('(max-width: 720px)').matches) $('side').classList.add('collapsed');

// ---------- card ----------
const card = $('card');
function rankText(o) {
  const r = rankOf(o);
  return r ? `${RANKINGS[rankBy]} ${fmtRank(r)}` : `Not in ${RANKINGS[rankBy]}`;
}
// every ranking this institute appears in; the selected one first and highlighted
function ranksHTML(o) {
  const keys = Object.keys(RANKINGS).filter((k) => o.ranks[k]).sort((a, b) => (b === rankBy) - (a === rankBy));
  const sel = o.ranks[rankBy] ? '' : `<div class="sel"><span>${esc(RANKINGS[rankBy])}</span><span>not ranked</span></div>`;
  return `<div class="ranks">${sel}${keys.map((k) => `<div class="${k === rankBy ? 'sel' : ''}"><span>${esc(RANKINGS[k])}</span><span>${esc(fmtRank(o.ranks[k]))}</span></div>`).join('')}</div>`;
}
function ranksEl(o) { const t = document.createElement('div'); t.innerHTML = ranksHTML(o); return t.firstElementChild; }
const NIRF_URL = 'https://www.nirfindia.org/Rankings/2025/Ranking.html';
function cardHTML(o, pinned) {
  const site = safeUrl(o.website);
  const place = [o.address, o.city || o.location, o.state].filter(Boolean).join(', ');
  // link the official list being viewed if this institute is in it, else the first official list it is in
  const nirf25 = o.ranks[rankBy] && rankBy.startsWith('NIRF25_') ? rankBy : Object.keys(o.ranks).find((k) => k.startsWith('NIRF25_'));
  const rows = [
    place ? ['Address', esc(place)] : null,
    o.phone ? ['Phone', `<a href="tel:${esc(o.phone)}">${esc(o.phone)}</a>`] : null,
    o.email ? ['Email', `<a href="mailto:${esc(o.email)}">${esc(o.email)}</a>`] : null,
    site ? ['Website', `<a href="${esc(site)}" target="_blank" rel="noopener">${esc(new URL(site).hostname.replace(/^www\./, ''))}</a>`] : null,
    ['Hours', esc(hoursText(o))],
    o.hiring ? ['Hiring', 'Offering internships / jobs'] : null,
    o.depts ? ['Depts', esc(`${o.depts.length} listed, ${o.depts.filter((d) => d.hod?.email).length} with ${o.headTitle} email`)] : null,
  ].filter(Boolean);
  const open = isOpen(o);
  return `
    ${pinned ? '<button class="close" aria-label="Close">×</button>' : ''}
    <div class="head">
      ${o.logo ? `<img src="${esc(o.logo)}" alt="" loading="lazy" onerror="this.remove()">` : ''}
      <div>
        <h3>${esc(o.name)}</h3>
        <span class="tag">${esc(TYPE_LABEL[o.category] || o.category)}</span>
        <span class="status ${open ? 'open' : 'closed'}">${open ? 'Open now' : 'Closed now'}</span>
      </div>
    </div>
    ${ranksHTML(o)}
    <dl>${rows.map(([k, v]) => `<dt>${k}</dt><dd>${v}</dd>`).join('')}</dl>
    ${pinned && o.depts ? deptsHTML(o) : ''}
    ${!o.phone && !o.email ? '<div class="hint">No public phone or email in open data yet. Institutes can add theirs via “Add or correct”.</div>' : ''}
    ${pinned && site ? `<a class="visit" href="${esc(site)}" target="_blank" rel="noopener">Visit website ↗</a>` : ''}
    ${!pinned && o.depts ? `<div class="hint">Click the building to see departments and ${esc(o.headTitle)} emails</div>` : ''}
    ${!pinned && !o.depts && site ? '<div class="hint">Click the building to open its website</div>' : ''}
    ${nirf25 ? `<div class="hint">NIRF 2025 ranks: <a href="${esc(safeUrl(RANK_URL[nirf25]) || NIRF_URL)}" target="_blank" rel="noopener">NIRF India Rankings ${rankData.year}</a>, Ministry of Education</div>` : ''}
    ${o.wikipedia ? `<div class="hint">Other ranks and facts per <a href="${esc(o.wikipedia)}" target="_blank" rel="noopener">Wikipedia</a> and <a href="${esc(o.wikidata)}" target="_blank" rel="noopener">Wikidata</a></div>` : ''}`;
}
function deptsHTML(o) {
  const items = o.depts.map((d) => {
    const url = safeUrl(d.url);
    const src = d.hod && safeUrl(d.hod.source);
    const name = url ? `<a href="${esc(url)}" target="_blank" rel="noopener">${esc(d.name)}</a>` : esc(d.name);
    // Some pages publish two addresses for a head (a role mailbox and a personal one), stored comma-separated
    const email = d.hod?.email ? ': ' + d.hod.email.split(/,\s*/).map((e) => `<a href="mailto:${esc(e)}">${esc(e)}</a>`).join(', ') : '';
    const hod = d.hod && (d.hod.name || d.hod.email)
      ? `<div class="hod">${esc(o.headTitle)}${d.hod.name ? ' ' + esc(d.hod.name) : ''}${email}${src ? ` <a class="src" href="${esc(src)}" target="_blank" rel="noopener" title="Page this was found on">source</a>` : ''}</div>`
      : '';
    return `<li>${name}${hod}</li>`;
  }).join('');
  return `<div class="depts"><h4>Departments</h4><ul>${items}</ul></div>
    <div class="hint">Read from the institute's own website${o.deptsChecked ? ' on ' + esc(o.deptsChecked) : ''}. Check the source page before writing.</div>`;
}
let pinnedOrg = null;
function showCard(o, x, y, pinned = false) {
  card.innerHTML = cardHTML(o, pinned);
  card.classList.toggle('pinned', pinned);
  card.hidden = false;
  const r = card.getBoundingClientRect();
  card.style.left = Math.min(x + 16, innerWidth - r.width - 10) + 'px';
  card.style.top = Math.min(y + 16, innerHeight - r.height - 10) + 'px';
  if (pinned) card.querySelector('.close').onclick = hideCard;
}
function hideCard() { card.hidden = true; pinnedOrg = null; setHighlight(null); }

// ---------- picking ----------
const raycaster = new THREE.Raycaster();
const ndc = new THREE.Vector2();
const highlight = new THREE.LineSegments(new THREE.BufferGeometry(), new THREE.LineBasicMaterial({ color: '#ffc861' }));
highlight.visible = false;
scene.add(highlight);
let hovered = null, highlightMesh = null;
function setHighlight(mesh) {
  highlightMesh = mesh;
  if (!mesh) { highlight.visible = false; return; }
  highlight.geometry.dispose();
  highlight.geometry = new THREE.EdgesGeometry(mesh.geometry);
  highlight.position.copy(mesh.position);
  highlight.visible = true;
}
function pick(e) {
  const r = renderer.domElement.getBoundingClientRect();
  ndc.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
  raycaster.setFromCamera(ndc, camera);
  const hit = raycaster.intersectObjects(buildings.filter((b) => b.visible && !b.userData.dim), false)[0];
  return hit?.object || null;
}
renderer.domElement.addEventListener('pointermove', (e) => {
  if (e.pointerType !== 'mouse' || pinnedOrg) return;
  const m = pick(e);
  if (m !== hovered) { hovered = m; setHighlight(m); renderer.domElement.style.cursor = m ? 'pointer' : ''; }
  if (m) showCard(m.userData.org, e.clientX, e.clientY);
  else card.hidden = true;
});
let down = null;
renderer.domElement.addEventListener('pointerdown', (e) => { down = { x: e.clientX, y: e.clientY }; });
renderer.domElement.addEventListener('pointerup', (e) => {
  if (!down || Math.hypot(e.clientX - down.x, e.clientY - down.y) > 6) return;
  const m = pick(e);
  if (!m) { if (pinnedOrg) hideCard(); return; }
  const o = m.userData.org;
  if (e.pointerType === 'mouse') {
    const site = safeUrl(o.website);
    if (site && !o.depts) window.open(site, '_blank', 'noopener');
    else { pinnedOrg = o; setHighlight(m); showCard(o, e.clientX, e.clientY, true); }
  } else {
    // touch: no hover, so first tap shows the card with a "Visit website" button
    pinnedOrg = o; setHighlight(m); showCard(o, e.clientX, e.clientY, true);
  }
});

// ---------- search & fly-to ----------
const input = $('search'), results = $('results');
let matches = [], sel = 0;
function renderResults() {
  results.hidden = !matches.length;
  results.innerHTML = matches.map((m, i) => `<li role="option" aria-selected="${i === sel}" data-i="${i}">${esc(m.userData.org.name)}<small>${esc(rankText(m.userData.org))} · ${esc(m.userData.org.city || m.userData.org.location || '')}</small></li>`).join('');
}
input.addEventListener('input', () => {
  const q = input.value.trim().toLowerCase();
  sel = 0;
  matches = q.length < 2 ? [] : buildings.filter((b) => {
    const o = b.userData.org;
    return [o.name, o.city, o.state, o.location, o.category].some((v) => v && String(v).toLowerCase().includes(q));
  }).slice(0, 10);
  renderResults();
});
input.addEventListener('keydown', (e) => {
  if (!matches.length) return;
  if (e.key === 'ArrowDown') { sel = (sel + 1) % matches.length; renderResults(); e.preventDefault(); }
  if (e.key === 'ArrowUp') { sel = (sel - 1 + matches.length) % matches.length; renderResults(); e.preventDefault(); }
  if (e.key === 'Enter') choose(matches[sel]);
  if (e.key === 'Escape') { matches = []; renderResults(); }
});
results.addEventListener('click', (e) => { const li = e.target.closest('li'); if (li) choose(matches[+li.dataset.i]); });

let flight = null;
function choose(mesh) {
  matches = []; renderResults(); input.blur();
  const o = mesh.userData.org;
  const key = mesh.userData.district;
  if (!activeDistricts.has(key)) { activeDistricts.add(key); $('filters').querySelector(`[data-key="${key}"]`).setAttribute('aria-pressed', 'true'); applyState(); }
  if (rankedOnly && !rankOf(o)) { rankedOnly = false; $('rankedOnly').checked = false; applyState(); }
  const target = mesh.position.clone().setY(mesh.userData.h / 2);
  const offset = new THREE.Vector3(45, 40 + mesh.userData.h * 0.6, 55);
  flight = { t: 0, fromT: controls.target.clone(), toT: target, fromC: camera.position.clone(), toC: target.clone().add(offset), mesh };
  pinnedOrg = o;
  setHighlight(mesh);
  card.hidden = true;
}

// ---------- submissions ----------
const dialog = $('addDialog'), form = $('addForm'), result = $('submitResult');
$('addBtn').addEventListener('click', () => { result.hidden = true; form.reset(); dialog.showModal(); });
$('cancelAdd').addEventListener('click', () => dialog.close());
form.addEventListener('submit', (e) => {
  e.preventDefault();
  const f = Object.fromEntries(new FormData(form));
  const entry = {
    type: f.type, ownership: f.ownership, name: f.name.trim(), website: safeUrl(f.website),
    city: f.city || undefined, state: f.state || undefined, email: f.email || undefined, phone: f.phone || undefined,
    hours: { days: f.days.split(',').map(Number), open: f.open, close: f.close },
    employees: f.employees ? +f.employees : undefined, rank: f.rank ? +f.rank : undefined,
    source: safeUrl(f.source) || undefined, hiring: !!f.hiring, submitted: new Date().toISOString().slice(0, 10),
  };
  if (!entry.website) { result.hidden = false; result.textContent = 'Please enter a valid http(s) website.'; return; }
  const json = JSON.stringify(entry, null, 2);
  result.hidden = false;
  if (CONFIG.githubRepo) {
    const url = `https://github.com/${CONFIG.githubRepo}/issues/new?` + new URLSearchParams({
      title: `[Submission] ${entry.name}`, labels: 'submission', body: 'Please review and add to data/submissions.json\n\n```json\n' + json + '\n```',
    });
    window.open(url, '_blank', 'noopener');
    result.textContent = 'A GitHub issue opened in a new tab. Submit it there and a maintainer will review it.';
  } else {
    result.innerHTML = 'Online submissions are not switched on yet. Copy this entry and send it to the maintainer:<textarea readonly></textarea>';
    result.querySelector('textarea').value = json;
  }
});

setRanking(rankBy);

// ---------- loop ----------
addEventListener('resize', () => {
  camera.aspect = innerWidth / innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(innerWidth, innerHeight);
  composer.setSize(innerWidth, innerHeight);
  labelRenderer.setSize(innerWidth, innerHeight);
});
const clock = new THREE.Clock();
renderer.setAnimationLoop(() => {
  const dt = clock.getDelta();
  const time = clock.elapsedTime;
  if (flight) {
    flight.t = Math.min(1, flight.t + dt / 1.2);
    const k = 1 - Math.pow(1 - flight.t, 3);
    controls.target.lerpVectors(flight.fromT, flight.toT, k);
    camera.position.lerpVectors(flight.fromC, flight.toC, k);
    if (flight.t === 1) {
      const v = flight.mesh.position.clone().setY(flight.mesh.userData.h).project(camera);
      showCard(flight.mesh.userData.org, (v.x + 1) / 2 * innerWidth, (1 - v.y) / 2 * innerHeight, true);
      flight = null;
    }
  }
  for (const b of buildings) if (b.userData.beacon) b.userData.beacon.visible = Math.sin(time * 3 + b.position.x) > 0;
  controls.update();
  composer.render();
  labelRenderer.render(scene, camera);
});
$('loading').remove();
