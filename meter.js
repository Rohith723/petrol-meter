// Meter readings: at ride start and end, and a check for rides that were not tracked.
const trackRide = $('ride').onclick; // the GPS start/stop from script.js

function showMeter() {
  $('meterLabel').textContent = data.live
    ? 'Meter reading now, at ride end (km)'
    : 'Meter reading now, before you start (km)';
  $('meter').value = data.live ? '' : data.meter || '';
}

$('ride').onclick = () => {
  const reading = readNumber('meter');
  if (!(reading > 0)) {
    showMessage('Type your meter reading first.');
    return;
  }

  if (data.live) {
    const start = data.live.odo || 0;
    if (start && reading < start) {
      showMessage(`End reading cannot be lower than the start (${start} km).`);
      return;
    }
    // The vehicle meter is more reliable than GPS
    if (start && reading > start) data.live.km = reading - start;
    data.meter = reading;
    trackRide();
  } else {
    const last = data.meter || 0;
    const gap = Math.round((reading - last) * 10) / 10;
    if (last && gap < 0 &&
        !confirm(`Lower than your last reading (${last} km). Was the last one wrong? OK to use ${reading}.`)) {
      return;
    }
    if (last && gap >= 1) {
      if (!confirm(`Your last ride ended at ${last} km. Did you ride ${gap} km without tapping Start? OK to save it, Cancel to fix the reading.`)) {
        return;
      }
      data.trips.push({ t: Date.now(), sec: 0, km: gap, top: 0, untracked: true });
      const mileage = avg() || data.guess;
      if (mileage) data.left = Math.max(0, data.left - gap / mileage);
    }
    data.meter = reading;
    trackRide();
    data.live.odo = reading;
    save();
    show();
  }
  showMeter();
};

showMeter();
