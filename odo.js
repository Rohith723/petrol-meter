// Odometer like a real vehicle: five km digits and one white digit for 100 m.
(() => {
  const drums = [...Array(6)].map((_, i) => {
    const drum = document.createElement('span');
    drum.className = i === 5 ? 'drum tenth' : 'drum';
    const strip = document.createElement('span');
    strip.innerHTML = '0123456789'.split('').map(n => `<b>${n}</b>`).join('');
    drum.append(strip);
    $('odoDrums').append(drum);
    return strip;
  });

  function update() {
    const live = data.live;
    const total = live ? (live.odo || data.meter || 0) + live.km : data.meter || 0;
    const digits = String(Math.floor(total * 10 + 0.0001) % 1000000).padStart(6, '0');
    drums.forEach((strip, i) => {
      strip.style.transform = `translateY(-${digits[i] * 10}%)`;
    });
    $('odoBox').setAttribute('aria-label', `Odometer ${total.toFixed(1)} kilometres`);

    // Trip: this ride, or the last one
    const last = data.trips[data.trips.length - 1];
    const trip = live ? live.km : last ? last.km : 0;
    const metres = Math.round(trip * 1000);
    $('tripText').textContent =
      `${live ? 'This ride' : 'Last ride'}: ${Math.floor(metres / 1000)} km ${metres % 1000} m`;
  }

  setInterval(update, 500);
  update();
})();
