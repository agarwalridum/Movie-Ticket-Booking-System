/* checkout.js – price calculation + payment (checkout.html) */
const st = requireState(['movieId', 'theatre', 'time', 'seats']);

if (st) {
  renderHeader('Booking Summary, Payment &amp; Checkout');
  const m = getMovie(st), T = totals(st.seats.length);
  $('#app').innerHTML = `<div class="checkout">
    <div><div class="summary-top">${poster(m)}
      <div><h2 style="margin-bottom:6px">${m.title}</h2><p><span class="gold">Cineplex:</span> ${st.theatre.split(': ')[1] || st.theatre}</p>
        <p class="gold" style="margin-top:14px">${dateLabel(st.dateIdx)}</p><p>${st.time}</p>
        <p class="gold" style="margin-top:14px">Selected Seats</p>${st.seats.map((x) => `<span class="seatpill">${x}</span>`).join('')}</div></div>
      <div class="lines"><div><span>Ticket Price (${st.seats.length} x ${money(PRICE)})</span><span>${money(T.t)}</span></div>
        <div><span>Convenience Fee</span><span>${money(T.fee)}</span></div><div><span>Tax</span><span>${money(T.tax)}</span></div>
        <div class="total"><span>Total Payable</span><span>${money(T.total)}</span></div></div></div>
    <div><h2>Booking Summary, Payment &amp; Checkout</h2><div class="panel pay"><h3>Pay using UPI</h3>
      <p class="muted">Scan this QR code using any UPI app<br>(GPay, PhonePe, Paytm)</p>${qr('upi://pay?am=' + T.total + '&k=' + showKey(st))}
      <button class="btn" id="pay">Pay ${money(T.total)} Securely</button></div></div></div>`;

  $('#pay').onclick = (e) => {
    e.target.disabled = true; e.target.textContent = 'Processing payment…';
    setTimeout(() => { // no backend, so we only pretend to charge the card
      saveBooked(st);
      setState({ bookingId: 'CFX' + Math.floor(100000 + Math.random() * 900000) });
      location.href = 'confirmation.html';
    }, 1500);
  };
}
