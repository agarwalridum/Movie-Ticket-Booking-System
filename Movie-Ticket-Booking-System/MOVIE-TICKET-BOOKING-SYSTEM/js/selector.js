/* selector.js – Movie & Showtime Selector logic (movie-selector.html) */
function renderSelector() {
  const s = getState(), m = getMovie(s);
  $('#app').innerHTML = `<div class="split">
    <div class="info">${poster(m)}</div>
    <div>
      <h2>${m.title}</h2>
      <div class="info"><p><span class="gold">Runtime:</span> ${m.runtime}</p><p><span class="gold">Genre:</span> ${m.genre.join(', ')}</p>
        <p><span class="gold">Rating:</span> ${m.rating}/5</p><p class="muted">${m.synopsis}</p></div>
      <h2 style="margin-top:28px">Movie &amp; Showtime Selector</h2>
      <div class="dates">${days.map((d, i) => `<button class="date ${i === s.dateIdx ? 'on' : ''}" data-d="${i}">${i === 0 ? 'Today' : dayName(d)}<br>${d.getDate()}</button>`).join('')}</div>
      ${THEATRES.map((t, ti) => `<div class="theatre"><div class="theatre-head"><span>${t}</span><button class="btn" data-seats="${ti}">Select Seats</button></div>
        <div class="times">${TIMES.map((tm, k) => `<button class="time ${(ti + k + s.dateIdx) % 3 === 0 ? 'free' : ''} ${s.theatre === t && s.time === tm ? 'on' : ''}" data-t="${ti}" data-tm="${tm}">${tm}</button>`).join('')}</div></div>`).join('')}
      <p class="muted" style="margin-top:8px"><span style="color:var(--green)">Green</span> = plenty of seats, <span class="gold">gold</span> = filling fast</p>
    </div></div>`;

  document.querySelectorAll('[data-d]').forEach((b) => b.onclick = () => { setState({ dateIdx: +b.dataset.d, theatre: null, time: null }); renderSelector(); });
  const toSeats = (theatre, time) => { setState({ theatre, time, seats: [] }); location.href = 'seat-map.html'; };
  document.querySelectorAll('.time').forEach((b) => b.onclick = () => toSeats(THEATRES[b.dataset.t], b.dataset.tm));
  document.querySelectorAll('[data-seats]').forEach((b) => b.onclick = () => {
    const t = THEATRES[b.dataset.seats]; toSeats(t, s.theatre === t && s.time ? s.time : TIMES[2]); });
}
if (requireState(['movieId'])) { renderHeader('Movie Catalog'); renderSelector(); }
