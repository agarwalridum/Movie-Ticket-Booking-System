/* movies.js – movie data + the Home / Movie Catalog page logic (index.html) */

// ---------- POSTERS ----------
// Option A (offline): put JPG files in the images/ folder named after the movie, e.g. images/dune-part-two.jpg
//                     (the full list of file names is in images/FILENAMES.txt)
// Option B (automatic): paste a free TMDB API key below and posters load from the internet by movie title.
//                       Get a key at https://www.themoviedb.org/settings/api
const TMDB_API_KEY = '';

// title | genres | language | rating | runtime | year | gradient colours (poster fallback) | synopsis
const MOVIE_ROWS = [
  ['DUNE: Part Two','Sci-Fi,Action','English',4.8,'2h 46m',2024,'#e0762b','#5a2a12','Paul Atreides joins the Fremen and sets out to avenge his family.'],
  ['Spider-Man: No Way Home','Action,Sci-Fi','English',4.6,'2h 28m',2021,'#d6303a','#1d2b5e','Peter Parker asks for help to make the world forget his identity, and the multiverse breaks open.'],
  ['Interstellar','Sci-Fi,Drama','English',4.9,'2h 49m',2014,'#7fa6c9','#1b2a3d','Explorers travel through a wormhole to find a new home for humanity.'],
  ['Inception','Sci-Fi,Action','English',4.8,'2h 28m',2010,'#3d5a80','#0f1b2d','A thief who steals secrets from dreams is given the task of planting an idea.'],
  ['The Dark Knight','Action,Drama','English',4.9,'2h 32m',2008,'#2b2d42','#0b0c14','Batman faces the Joker, a criminal mastermind who wants to plunge Gotham into chaos.'],
  ['Oppenheimer','Drama','English',4.7,'3h 00m',2023,'#e36414','#2a1a12','The story of J. Robert Oppenheimer and the creation of the atomic bomb.'],
  ['Avengers: Endgame','Action,Sci-Fi','English',4.6,'3h 01m',2019,'#6a4c93','#1a1038','The Avengers assemble once more to undo the damage caused by Thanos.'],
  ['Top Gun: Maverick','Action,Drama','English',4.6,'2h 11m',2022,'#f4a259','#1b3a5c','After thirty years, Maverick trains a new generation of elite pilots for a dangerous mission.'],
  ['The Hangover','Comedy','English',4.0,'1h 40m',2009,'#d9a441','#3b2a1a','Three groomsmen wake up after a bachelor party with no memory and a missing friend.'],
  ['Barbie','Comedy','English',4.1,'1h 54m',2023,'#ec4899','#7a1d4f','Barbie leaves Barbieland and discovers the joys and troubles of the real world.'],
  ['Joker','Drama','English',4.4,'2h 02m',2019,'#c1121f','#1b1b1b','A struggling comedian slowly turns into Gotham’s most feared criminal.'],
  ['Avatar: The Way of Water','Sci-Fi,Action','English',4.3,'3h 12m',2022,'#00a8c6','#0b2545','Jake Sully protects his family as a new threat arrives on Pandora.'],
  ['The Matrix','Sci-Fi,Action','English',4.7,'2h 16m',1999,'#2d6a4f','#07130d','A hacker learns that reality is a simulation and joins a rebellion against its controllers.'],
  ['Mad Max: Fury Road','Action','English',4.6,'2h 00m',2015,'#e85d04','#370617','Max and Furiosa race across the desert to escape a tyrant and his army.'],
  ['Gladiator','Action,Drama','English',4.7,'2h 35m',2000,'#b08968','#2b1d12','A betrayed Roman general returns as a gladiator to take revenge on the emperor.'],
  ['Superbad','Comedy','English',4.1,'1h 53m',2007,'#f77f00','#1d3557','Two high school friends try to make the most of their last days before graduation.'],
  ['3 Idiots','Comedy,Drama','Hindi',4.7,'2h 50m',2009,'#e9b44c','#2f4858','Two friends search for their long-lost companion and revisit their college days.'],
  ['Jawan','Action','Hindi',4.3,'2h 49m',2023,'#b23a48','#22223b','A man driven by a personal vendetta sets out to right the wrongs in society.'],
  ['Dangal','Drama','Hindi',4.7,'2h 41m',2016,'#d4a373','#3a2e24','A former wrestler trains his daughters to become world-class champions.'],
  ['PK','Comedy,Drama','Hindi',4.5,'2h 33m',2014,'#3a86ff','#14213d','An alien on Earth questions religious beliefs while searching for his lost remote.'],
  ['Pathaan','Action','Hindi',4.2,'2h 26m',2023,'#9d0208','#03071e','An exiled spy returns to stop a deadly attack on India.'],
  ['Animal','Action,Drama','Hindi',4.0,'3h 21m',2023,'#7f1d1d','#111111','A son’s obsessive love for his father pulls him into a violent world.'],
  ['Zindagi Na Milegi Dobara','Comedy,Drama','Hindi',4.6,'2h 35m',2011,'#2a9d8f','#264653','Three friends go on a bachelor trip across Spain and face their fears.'],
  ['Gully Boy','Drama','Hindi',4.4,'2h 33m',2019,'#ffb703','#1d1d1d','A young man from a Mumbai slum finds his voice as a rapper.'],
  ['Stree','Comedy','Hindi',4.3,'2h 07m',2018,'#6d597a','#1b1229','A small town is haunted by a spirit that abducts men during festival nights.'],
  ['Munna Bhai M.B.B.S.','Comedy,Drama','Hindi',4.5,'2h 36m',2003,'#43aa8b','#1b3a34','A gangster enrolls in medical college to fulfil his father’s dream.'],
  ['Vikram','Action','Tamil',4.5,'2h 53m',2022,'#8c2f39','#0b132b','A special agent investigates a series of murders and uncovers a dangerous drug network.'],
  ['Super Deluxe','Comedy,Drama','Tamil',4.4,'2h 56m',2019,'#3a86a8','#1d1d2f','Four interlinked stories collide over one chaotic, unforgettable day.'],
  ['Master','Action','Tamil',4.0,'2h 59m',2021,'#4361ee','#10002b','An alcoholic professor takes on a gangster who uses a juvenile home as a base.'],
  ['Kaithi','Action','Tamil',4.4,'2h 25m',2019,'#5c4033','#0d0d0d','A just-released prisoner must get through one night to meet the daughter he has never seen.'],
  ['Asuran','Drama,Action','Tamil',4.6,'2h 21m',2019,'#a44a3f','#2b2118','A farmer fights to protect his family from a powerful landlord.'],
  ['Ponniyin Selvan: I','Drama,Action','Tamil',4.2,'2h 47m',2022,'#c9a227','#4a2511','A grand tale of power, betrayal and succession in the Chola empire.'],
  ['Jai Bhim','Drama','Tamil',4.8,'2h 44m',2021,'#6b705c','#1f2420','A lawyer fights for justice for a tribal family after a custodial death.'],
  ['Soorarai Pottru','Drama','Tamil',4.7,'2h 33m',2020,'#e07a5f','#3d405b','A young man dreams of starting a low-cost airline for ordinary people.'],
  ['Leo','Action','Tamil',3.9,'2h 44m',2023,'#e63946','#1d1d1d','A quiet cafe owner’s peaceful life is threatened when his past catches up with him.']
];
const MOVIES = MOVIE_ROWS.map((r, i) => ({ id: i + 1, title: r[0], genre: r[1].split(','), lang: r[2], rating: r[3], runtime: r[4], year: r[5], c: [r[6], r[7]], synopsis: r[8] }));

const THEATRES = ['Cineplex: Phoenix Palladium', 'PVR: ICON', 'INOX: Insignia'];
const TIMES = ['10:00 AM', '1:30 PM', '5:15 PM', '8:45 PM'];
const ROWS = 'ABCDEFGHIJ'.split(''), COLS = 16;
const PRICE = 400, MAX_SEATS = 6, FEE_RATE = 0.05, TAX_RATE = 0.03;

// ---------- TMDB posters (only used when TMDB_API_KEY is set; results are cached in the browser) ----------
const posterCache = (() => { try { return JSON.parse(localStorage.getItem('cineflexPosters') || '{}'); } catch { return {}; } })();
MOVIES.forEach((m) => { if (posterCache[m.id]) m.img = posterCache[m.id]; });
async function fetchPosters() {
  if (!TMDB_API_KEY) return;
  const missing = MOVIES.filter((m) => !posterCache[m.id]);
  if (!missing.length) return;
  await Promise.all(missing.map(async (m) => {
    try {
      const r = await fetch(`https://api.themoviedb.org/3/search/movie?api_key=${TMDB_API_KEY}&query=${encodeURIComponent(m.title)}&year=${m.year}`);
      const path = ((await r.json()).results || [])[0]?.poster_path;
      if (path) { m.img = posterCache[m.id] = 'https://image.tmdb.org/t/p/w500' + path; }
    } catch { /* offline or bad key: the gradient poster stays */ }
  }));
  try { localStorage.setItem('cineflexPosters', JSON.stringify(posterCache)); } catch {}
  renderCatalog();
}

// ---------- Home / Movie Catalog (runs only on index.html) ----------
function renderCatalog() {
  const s = getState();
  const chips = (arr, key) => arr.map((v) => `<button class="chip ${s[key] === v ? 'on' : ''}" data-${key}="${v}">${v}</button>`).join('');
  $('#filters').innerHTML = `
    <div class="group"><label>Genre</label>${chips(['All','Action','Drama','Comedy','Sci-Fi'], 'genre')}</div>
    <div class="group"><label>Language</label>${chips(['All','English','Hindi','Tamil'], 'lang')}</div>
    <div class="group"><label for="fd">Date</label><input id="fd" type="date" min="${days[0].toISOString().slice(0, 10)}" value="${days[s.dateIdx].toISOString().slice(0, 10)}"></div>`;
  document.querySelectorAll('[data-genre]').forEach((b) => b.onclick = () => { setState({ genre: b.dataset.genre }); renderCatalog(); });
  document.querySelectorAll('[data-lang]').forEach((b) => b.onclick = () => { setState({ lang: b.dataset.lang }); renderCatalog(); });
  $('#fd').onchange = (e) => { const i = days.findIndex((d) => d.toISOString().slice(0, 10) === e.target.value); setState({ dateIdx: i >= 0 ? i : 0 }); };

  const list = MOVIES.filter((m) => (s.genre === 'All' || m.genre.includes(s.genre)) && (s.lang === 'All' || m.lang === s.lang) && m.title.toLowerCase().includes(s.query));
  $('#grid').innerHTML = list.length ? list.map((m) => `
    <article class="card">${poster(m)}<h3>${m.title}</h3>
      <div class="tags">${m.genre.map((g) => `<span class="tag">${g}</span>`).join('')}</div>
      <div class="stars" aria-label="${m.rating} out of 5">${stars(m.rating)}</div>
      <button class="btn" data-id="${m.id}">Book Now</button></article>`).join('')
    : '<p class="empty">No movies match these filters. Try another genre, language or search term.</p>';
  document.querySelectorAll('[data-id]').forEach((b) => b.onclick = () => {
    setState({ movieId: +b.dataset.id, theatre: null, time: null, seats: [], bookingId: null });
    location.href = 'movie-selector.html';
  });
}
function onSearch() { renderCatalog(); } // called by the search box in the header (index.html only)

if ($('#grid')) { renderHeader('Movie Catalog'); renderCatalog(); fetchPosters(); }
