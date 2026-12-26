// Read petrol level from a photo of the fuel gauge.
// The rider taps four points and we compare angles. The photo stays on the phone.

const gaugeSteps = [
  'Tap the centre of the fuel needle (the round cap).',
  'Tap the thick mark next to E.',
  'Tap the thick mark next to F.',
  'Tap the tip of the needle.',
];

const canvas = $('gaugeCanvas');
const pen = canvas.getContext('2d');
const photo = new Image();
let points = [];
let gaugeLitres = null;

function redraw() {
  pen.drawImage(photo, 0, 0, canvas.width, canvas.height);
  pen.fillStyle = '#00e5ff';
  points.forEach(p => {
    pen.beginPath();
    pen.arc(p.x, p.y, 6, 0, Math.PI * 2);
    pen.fill();
  });
}

function restart() {
  points = [];
  gaugeLitres = null;
  $('useGauge').hidden = true;
  $('gaugeText').textContent = gaugeSteps[0];
  redraw();
}

$('gaugePhoto').onchange = event => {
  const file = event.target.files[0];
  if (!file) return;
  photo.onload = () => {
    canvas.width = 800;
    canvas.height = Math.round(800 * photo.height / photo.width);
    canvas.hidden = false;
    $('gaugeAgain').hidden = false;
    restart();
    URL.revokeObjectURL(photo.src);
  };
  photo.src = URL.createObjectURL(file);
};

// Angle of a point seen from the needle centre
function angleOf(point) {
  return Math.atan2(point.x - points[0].x, points[0].y - point.y);
}

canvas.onclick = event => {
  if (points.length >= 4) return;
  const box = canvas.getBoundingClientRect();
  const scale = canvas.width / box.width;
  points.push({
    x: (event.clientX - box.left) * scale,
    y: (event.clientY - box.top) * scale,
  });
  redraw();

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
