/* app.js – common functions used by every page */
const $ = (s) => document.querySelector(s);

// ---------- booking state (kept in sessionStorage so it travels between pages) ----------
const STATE_KEY = 'cineflexState';
const DEFAULTS = { movieId: null, dateIdx: 0, theatre: null, time: null, seats: [], bookingId: null, genre: 'All', lang: 'All', query: '' };
function getState() { try { return { ...DEFAULTS, ...JSON.parse(sessionStorage.getItem(STATE_KEY) || '{}') }; } catch { return { ...DEFAULTS }; } }
function setState(patch) { const s = { ...getState(), ...patch }; try { sessionStorage.setItem(STATE_KEY, JSON.stringify(s)); } catch {} return s; }
// send people back to the catalog if they open a page without finishing the earlier steps
function requireState(fields) {
  const s = getState();
  if (fields.some((f) => !s[f] || (Array.isArray(s[f]) && !s[f].length))) { location.replace('index.html'); return null; }
  return s;
}
const getMovie = (s) => MOVIES.find((m) => m.id === s.movieId);

// ---------- dates & money ----------
const days = Array.from({ length: 7 }, (_, i) => { const d = new Date(); d.setDate(d.getDate() + i); return d; });
const dayName = (d) => d.toLocaleDateString('en-US', { weekday: 'short' });
const dateLabel = (i) => i === 0 ? 'Today' : days[i].toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
const money = (n) => '₹' + n;
function totals(count) {
  const t = count * PRICE, fee = Math.round(t * FEE_RATE), tax = Math.round(t * TAX_RATE);
  return { t, fee, tax, total: t + fee + tax };
}

// ---------- booked seats (remembered in localStorage so they stay booked) ----------
const showKey = (s) => [s.movieId, s.dateIdx, s.theatre, s.time].join('|');
function loadBooked() { try { return JSON.parse(localStorage.getItem('cineflexBooked') || '{}'); } catch { return {}; } }
function saveBooked(s) {
  const all = loadBooked(); all[showKey(s)] = [...(all[showKey(s)] || []), ...s.seats];
  try { localStorage.setItem('cineflexBooked', JSON.stringify(all)); } catch {}
}
function hash(str) { let h = 2166136261; for (const ch of str) { h ^= ch.charCodeAt(0); h = Math.imul(h, 16777619); } return h >>> 0; }
function bookedSeats(s) { // some seats look pre-booked (same every visit) + seats booked on this device
  const set = new Set(loadBooked()[showKey(s)] || []); let h = hash(showKey(s));
  ROWS.forEach((r) => { for (let c = 1; c <= COLS; c++) { h = Math.imul(h ^ (c * 31), 1103515245) + 12345 >>> 0; if (h % 100 < 28) set.add(r + c); } });
  return set;
}

// ---------- shared UI pieces ----------
const slug = (t) => t.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
// Poster = gradient + title underneath, real image on top. If the image file is missing, the image removes itself and the gradient shows.
// Default image path: images/<movie-title-slug>.jpg  (e.g. images/dune-part-two.jpg)
const poster = (m) => `<div class="poster" style="background:linear-gradient(160deg,${m.c[0]},${m.c[1]})"><span>${m.title.toUpperCase()}</span><img src="${m.img || 'images/' + slug(m.title) + '.jpg'}" alt="${m.title} poster" loading="lazy" onerror="this.remove()"></div>`;
const stars = (r) => '★'.repeat(Math.round(r)) + '☆'.repeat(5 - Math.round(r));
function qr(text) { // decorative QR-style pattern (not scannable). Use qrcode.js if you need a real one.
  const n = 25; let h = hash(text), out = '';
  const inFinder = (x, y) => (x < 7 && y < 7) || (x >= n - 7 && y < 7) || (x < 7 && y >= n - 7);
  const finderOn = (x, y) => { const a = x < 7 ? x : x - (n - 7), b = y < 7 ? y : y - (n - 7);
    return a === 0 || a === 6 || b === 0 || b === 6 || (a >= 2 && a <= 4 && b >= 2 && b <= 4); };
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
    h = Math.imul(h ^ (x * 7 + y * 13), 2654435761) >>> 0;
    if (inFinder(x, y) ? finderOn(x, y) : (h >> 7) & 1) out += `<rect x="${x}" y="${y}" width="1" height="1"/>`;
  }
  return `<svg class="qr" viewBox="0 0 ${n} ${n}" role="img" aria-label="QR code" shape-rendering="crispEdges">${out}</svg>`;
}
function renderHeader(title) {
  $('#header').innerHTML = `
    <header class="topbar"><a class="logo" href="index.html"><span class="logo-mark">C</span>CineFlex</a>
      <label class="search"><input id="search" type="search" placeholder="Search movies" aria-label="Search movies"></label></header>
    <div class="crumbs"><a href="index.html">Home</a> / <span>${title}</span></div>`;
  const input = $('#search'); input.value = getState().query;
  input.addEventListener('input', () => { setState({ query: input.value.trim().toLowerCase() }); if (typeof onSearch === 'function') onSearch(); });
  input.addEventListener('keydown', (e) => { if (e.key === 'Enter' && typeof onSearch !== 'function') location.href = 'index.html'; });
}
