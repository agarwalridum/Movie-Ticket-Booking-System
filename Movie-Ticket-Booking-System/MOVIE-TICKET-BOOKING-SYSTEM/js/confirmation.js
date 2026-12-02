/* confirmation.js – Ticket generation (confirmation.html) */
const st = requireState(['movieId', 'theatre', 'time', 'seats', 'bookingId']);

if (st) {
  renderHeader('Ticket Confirmation Pass');
  const m = getMovie(st), dateText = st.dateIdx === 0 ? 'Today, ' + days[0].toLocaleDateString('en-US', { month: 'short', day: 'numeric' }) : dateLabel(st.dateIdx);
  $('#app').innerHTML = `<div class="confirm"><i>✓</i>Booking Confirmed!</div>
    <section class="ticket"><div class="ticket-body">${poster(m)}
      <div><p class="gold">Booking ID: ${st.bookingId}</p><h2 style="margin:10px 0 6px">${m.title}</h2><p>Cineplex: ${st.theatre.split(': ')[1] || st.theatre}</p>
        <p style="margin-top:14px">Date: ${dateText}</p><p>Time: ${st.time}</p><p>Seats: ${st.seats.join(', ')}</p></div>
      <div class="qrbox">${qr(st.bookingId)}<p>Admit ${st.seats.length === 1 ? 'One' : st.seats.length}</p></div></div>
      <div class="actions"><button class="btn" id="pdf">Download Ticket (PDF)</button><button class="btn ghost" id="back">Back to Home</button></div></section>`;

  $('#pdf').onclick = () => window.print(); // pick "Save as PDF" in the print dialog
  $('#back').onclick = () => { setState({ seats: [], theatre: null, time: null, bookingId: null }); location.href = 'index.html'; };
}
