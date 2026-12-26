// Read petrol level from a photo of the fuel gauge.
// The rider taps four points and we compare angles. The photo stays on the phone.

const gaugeSteps = [
  'Tap the centre of the fuel needle (the round cap).',
  'Tap the thick mark next to E.',
  'Tap the thick mark next to F.',
  'Tap the tip of the needle.',
];

const box = $('gaugeBox');
const photo = $('gaugeImg');
let points = [];
let gaugeLitres = null;

function restart() {
  points = [];
  gaugeLitres = null;
  box.querySelectorAll('.dot').forEach(dot => dot.remove());
  $('useGauge').hidden = true;
  $('gaugeText').textContent = gaugeSteps[0];
}

$('gaugePhoto').onchange = event => {
  const file = event.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    photo.src = reader.result;
  };
  reader.readAsDataURL(file);
};

photo.onload = () => {
  box.hidden = false;
  $('gaugeAgain').hidden = false;
  restart();
};

photo.onerror = () => {
  $('gaugeText').textContent = 'This photo could not be opened. Try a screenshot of it, or a JPG.';
};

// Angle of a point seen from the needle centre
function angleOf(point) {
  return Math.atan2(point.x - points[0].x, points[0].y - point.y);
}

photo.onclick = event => {
  if (points.length >= 4) return;
  const area = photo.getBoundingClientRect();
  const x = event.clientX - area.left;
  const y = event.clientY - area.top;

  // Divide both by the width, so angles stay correct if the screen rotates
  points.push({ x: x / area.width, y: y / area.width });

  const dot = document.createElement('span');
  dot.className = 'dot';
  dot.style.left = (x / area.width) * 100 + '%';
  dot.style.top = (y / area.height) * 100 + '%';
  box.appendChild(dot);

  if (points.length < 4) {
    $('gaugeText').textContent = gaugeSteps[points.length];
    return;
  }

  const [, empty, full, tip] = points;
  const share = (angleOf(tip) - angleOf(empty)) / (angleOf(full) - angleOf(empty));

  if (!Number.isFinite(share)) {
    $('gaugeText').textContent = 'Those points did not work. Tap Start again.';
    return;
  }
  if (!data.tank) {
    $('gaugeText').textContent = 'Enter your tank capacity first, then tap Start again.';
    return;
  }

  const level = Math.min(Math.max(share, 0), 1);
  gaugeLitres = level * data.tank;
  $('gaugeText').textContent = level < 0.1
    ? 'Needle is at E. Fill petrol soon.'
    : `About ${gaugeLitres.toFixed(1)} L left (${Math.round(level * 100)}% of the gauge).`;
  $('useGauge').hidden = false;
};

$('gaugeAgain').onclick = restart;

$('useGauge').onclick = () => {
  data.left = gaugeLitres;
  save();
  show();
  $('gaugeText').textContent = 'Saved as petrol in tank.';
};
