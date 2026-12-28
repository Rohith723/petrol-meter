// Shortcuts to read the page
const $ = id => document.getElementById(id),
  readNumber = id => parseFloat($(id).value);

// Saved data
let data = {
    tank: 0,
    guess: 0,
    left: 0,
    fills: [],
    trips: [],
    live: null
  },
  old = [],
  watch = null,
  last = null,
  now = 0,
  lock = null;
try {
  data = Object.assign(data, JSON.parse(localStorage.getItem('meter')) || {});
  old = JSON.parse(localStorage.getItem('rides')) || []
} catch (e) {}
const save = () => {
  try {
    localStorage.setItem('meter', JSON.stringify(data))
  } catch (e) {}
};
const showMessage = t => $('msg').textContent = t;

// Mileage: distance between fills divided by litres used
// A top-up after a few km does not mean the earlier petrol was used up
function believable(km, l) {
  const perLitre = km / l;
  if (data.guess) return perLitre >= data.guess * 0.5 && perLitre <= data.guess * 1.6;
  return km >= 30;
}
const pairs = () => data.fills.slice(1).map((f, i) => ({
  km: f.odo - data.fills[i].odo,
  l: data.fills[i].l,
  t: f.t
})).filter(x => believable(x.km, x.l));
const mileageOf = a => {
  const l = a.reduce((s, x) => s + x.l, 0);
  return l ? a.reduce((s, x) => s + x.km, 0) / l : 0
};
const avg = () => mileageOf(pairs().concat(old.map(r => ({
  km: r.d,
  l: r.l
}))));
const sum = (a, k) => a.reduce((s, x) => s + x[k], 0);
const day = t => new Date(t).toLocaleDateString('en-IN', {
  day: 'numeric',
  month: 'short'
});
const clock = s => Math.floor(s / 60) + ':' + String(Math.floor(s % 60)).padStart(2, '0');


// Update the live ride screen
function live() {
  const r = data.live || {
    km: 0,
    top: 0
  };
  const s = data.live ? (Date.now() - r.t) / 1000 : 0;
  $('speed').textContent = Math.round(now);
  document.body.style.setProperty('--speed', Math.min(now, 120));
  $('dist').textContent = r.km.toFixed(2) + ' km';
  $('time').textContent = clock(s);
  $('aspd').textContent = r.km > 0 && s > 0 ? (r.km / s * 3600).toFixed(1) + ' km/h' : '--';
  $('top').textContent = Math.round(r.top) + ' km/h';
  $('ride').textContent = data.live ? 'Stop ride' : 'Start ride';
  petrol(r.km)
}

function petrol(km) {
  if (window.sensorLive) km = 0; // the sensor already shows what is left
  const a = avg(),
    m = a || data.guess,
    left = Math.max(0, data.left - km / m);
  if (!m) {
    $('left').textContent = data.left.toFixed(2) + ' L';
    $('range').textContent = 'Enter your mileage';
    $('low').textContent = '';
    return;
  }
  $('left').textContent = left.toFixed(2) + ' L';
  $('range').textContent = Math.round(left * m) + ' km' + (a ? '' : ' (from your estimate)');
  $('low').textContent = left <= (data.lowAt || 0.8) ? '⚠️ Low petrol. Fill soon.' : ''
}

function row(t, list, i) {
  return '<li>' + t + ' <button class="alt" data-l="' + list + '" data-i="' + i + '">Delete</button></li>'
}


// Show totals, fuel log and ride history
function show() {
  const d = new Date(),
    total = (name, same) => {
      const t = data.trips.filter(x => same(new Date(x.t))),
        f = data.fills.filter(x => same(new Date(x.t))),
        m = mileageOf(pairs().filter(x => same(new Date(x.t))));
      return '<li><b>' + name + '</b>: ' + sum(t, 'km').toFixed(1) + ' km, ₹' + sum(f, 'money').toFixed(0) + ' spent, mileage ' + (m ? m.toFixed(1) + ' km/L' : '--') + '</li>'
    };
  $('totals').innerHTML = total('Today', x => x.toDateString() === d.toDateString()) + total('This month', x => x.getMonth() === d.getMonth() && x.getFullYear() === d.getFullYear()) + '<li><b>Overall mileage</b>: ' + (avg() ? avg().toFixed(1) + ' km/L' : 'not enough data yet') + '</li>';
  $('fills').innerHTML = data.fills.map((f, i) => {
    const n = data.fills[i + 1];
    return row(day(f.t) + ': ₹' + f.money + ', ' + f.l.toFixed(2) + ' L at ' + f.odo + ' km' + (n && believable(n.odo - f.odo, f.l) ? ', ' + ((n.odo - f.odo) / f.l).toFixed(1) + ' km/L' : ''), 'fills', i)
  }).reverse().join('') || '<li>No fills yet.</li>';
  $('trips').innerHTML = data.trips.map((r, i) => row((r.untracked ? 'Not tracked, noted ' : '') + day(r.t) + ', ' + timeOfDay(r.t) + ' to ' + timeOfDay(r.t + r.sec * 1000) + ': ' + r.km.toFixed(2) + ' km in ' + clock(r.sec) + ', average ' + (r.sec ? (r.km / r.sec * 3600).toFixed(1) : 0) + ' km/h, top ' + Math.round(r.top), 'trips', i)).reverse().join('') || '<li>No rides yet.</li>';
  $('tank').value = data.tank || '';
  $('guess').value = data.guess || '';
  live()
}


// GPS: distance between two points and live tracking
function dist(a, b) {
  const k = Math.PI / 180,
    x = (b.longitude - a.longitude) * k * Math.cos((a.latitude + b.latitude) * k / 2),
    y = (b.latitude - a.latitude) * k;
  return Math.hypot(x, y) * 6371
}

function gps() {
  if (!navigator.geolocation) {
    showMessage('GPS is not available. The timer still works.');
    return
  }
  watch = navigator.geolocation.watchPosition(p => {
      const c = p.coords;
      if (!data.live) return;
      if (c.accuracy > 30) {
        showMessage('Weak GPS: accurate only to ' + Math.round(c.accuracy) + ' m. Go into open sky and turn on precise location.');
        return
      }
      showMessage('GPS working. Accuracy ' + Math.round(c.accuracy) + ' m.');
      const pt = {
        c,
        t: p.timestamp
      };
      if (!last) {
        last = pt;
        return
      }
      const km = dist(last.c, c),
        h = (pt.t - last.t) / 3600000;
      if (h <= 0) return;
      let sp = c.speed != null ? c.speed * 3.6 : km / h;
      if (sp > 150) return;
      if (km < 0.008) {
        if (sp < 3) now = 0;
        return
      }
      now = sp;
      data.live.km += km;
      data.live.top = Math.max(data.live.top, sp);
      last = pt;
      showMessage('GPS working.');
      save()
    },
    e => {
      now = 0;
      showMessage(e.code === 1 ? 'Location permission is blocked. Allow it for this site in Chrome settings.' : location.protocol !== 'https:' ? 'GPS needs an https web link, not a downloaded file.' : 'No GPS signal yet (error ' + e.code + '). Check that phone location is on.')
    }, {
      enableHighAccuracy: true
    })
}
async function awake() {
  try {
    lock = await navigator.wakeLock.request('screen')
  } catch (e) {}
}

// Start and stop a ride
$('ride').onclick = () => {
  if (!data.live) {
    data.live = {
      t: Date.now(),
      km: 0,
      top: 0
    };
    last = null;
    showMessage('Looking for GPS…');
    gps();
    awake()
  } else {
    const r = data.live,
      trip = {
        t: r.t,
        sec: (Date.now() - r.t) / 1000,
        km: r.km,
        top: r.top
      };
    data.trips.push(trip);
    data.left = Math.max(0, data.left - r.km / (avg() || data.guess || Infinity));
    data.live = null;
    now = 0;
    if (watch !== null) navigator.geolocation.clearWatch(watch);
    watch = null;
    if (lock) lock.release();
    $('manualBox').hidden = $('addkm').hidden = r.km > 0;
    showMessage('Ride saved.')
  }
  save();
  show()
};
$('addkm').onclick = () => {
  const k = readNumber('manual'),
    r = data.trips[data.trips.length - 1];
  if (!(k > 0) || !r) {
    showMessage('Enter the km first.');
    return
  }
  r.km = k;
  data.left = Math.max(0, data.left - k / (avg() || data.guess || Infinity));
  $('manual').value = '';
  $('manualBox').hidden = $('addkm').hidden = true;
  save();
  show();
  showMessage('Distance added.')
};

// Save a petrol fill
$('fill').onclick = () => {
  const money = readNumber('money'),
    l = money / readNumber('price'),
    odo = readNumber('odo'),
    p = data.fills[data.fills.length - 1];
  if (!data.tank) {
    showMessage('Enter your tank capacity first.');
  } else if (!(l > 0) || !(odo >= 0)) {
    showMessage('Enter money, price and meter reading.')
  } else if (p && odo <= p.odo) {
    showMessage('Meter reading must be higher than the last fill.')
  } else if (data.left + l > data.tank) {
    showMessage('That is more than the tank can hold. Correct the petrol in tank first.')
  } else {
    data.fills.push({
      t: Date.now(),
      money,
      l,
      odo
    });
    data.left += l;
    $('odo').value = '';
    save();
    show();
    showMessage('Fill saved.')
  }
  $('msg').scrollIntoView({
    block: 'center'
  })
};
$('fix').onchange = () => {
  const x = readNumber('fix');
  if (x >= 0 && (!data.tank || x <= data.tank)) {
    data.left = x;
    save();
    show()
  }
  $('fix').value = ''
};
$('tank').onchange = () => {
  if (readNumber('tank') > 0) {
    data.tank = readNumber('tank');
    save();
    show()
  }
};
document.onclick = e => {
  const b = e.target.closest('[data-l]');
  if (!b) return;
  if (b.textContent === 'Delete') {
    b.textContent = 'Tap again to delete';
    return
  }
  data[b.dataset.l].splice(+b.dataset.i, 1);
  save();
  show()
};
if (data.live) {
  gps();
  awake()
}
setInterval(() => {
  if (data.live) live()
}, 1000);
show();
// Each rider's own mileage estimate
$('guess').onchange = () => {
  data.guess = readNumber('guess') > 0 ? readNumber('guess') : 0;
  save();
  show();
};

// Clock time such as 2:10 pm
function timeOfDay(t) {
  return new Date(t).toLocaleTimeString('en-IN', { hour: 'numeric', minute: '2-digit' });
}

// Redraw now that times can be shown
show();

// Calls and other apps pause the page. Restart GPS and keep the screen on when it returns.
document.addEventListener('visibilitychange', () => {
  if (document.hidden || !data.live) return;
  if (watch !== null) navigator.geolocation.clearWatch(watch);
  gps();
  awake();
  showMessage('Ride resumed. Distance during the break is only approximate.');
});
