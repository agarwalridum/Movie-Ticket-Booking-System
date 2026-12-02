/* seats.js – Interactive Seat Map logic (seat-map.html) */
const st = requireState(['movieId', 'theatre', 'time']);

function renderSeats() {
  const m = getMovie(st), booked = bookedSeats(st), chosen = new Set(getState().seats);
  $('#app').innerHTML = `
    <div class="screen">SCREEN</div>
    <div class="legend"><span><i style="background:var(--seat)"></i>Available</span><span><i style="background:var(--booked)"></i>Booked</span><span><i style="background:var(--gold)"></i>Your Selected Seats</span></div>
    <div class="map">${ROWS.map((r) => `<div class="row"><b>${r}</b>${Array.from({ length: COLS }, (_, i) => { const id = r + (i + 1);
      return `<button class="seat ${booked.has(id) ? 'booked' : ''} ${chosen.has(id) ? 'sel' : ''}" data-s="${id}" aria-label="Seat ${id}" ${booked.has(id) ? 'disabled' : ''}></button>`; }).join('')}</div>`).join('')}</div>
    <div class="bar" id="bar"></div>`;

  const updateBar = () => { const seats = getState().seats, { t } = totals(seats.length);
    $('#bar').innerHTML = `<div>${m.title}<small>${st.theatre}</small></div><div>${dateLabel(st.dateIdx)}<small>${st.time}</small></div>
      <div><small>Seats</small>${seats.join(', ') || '–'}</div><div><small>${seats.length} Tickets</small>${money(t)}</div>
      <button class="btn" id="go" ${seats.length ? '' : 'disabled'}>Proceed to Checkout</button>`;
    $('#go').onclick = () => { location.href = 'checkout.html'; }; };

  document.querySelectorAll('.seat:not(.booked)').forEach((b) => b.onclick = () => {
    const seats = [...getState().seats], id = b.dataset.s, i = seats.indexOf(id);
    if (i >= 0) seats.splice(i, 1);
    else if (seats.length >= MAX_SEATS) return alert(`You can book up to ${MAX_SEATS} seats at a time.`);
    else seats.push(id);
    setState({ seats }); b.classList.toggle('sel'); updateBar(); });
  updateBar();
}
if (st) { renderHeader('Interactive Seat Map'); renderSeats(); }
