// Shortcuts to read the page
const $ = id => document.getElementById(id),
  v = id => parseFloat($(id).value);

// Saved data
let S = {
    tank: 4.5,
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
  S = Object.assign(S, JSON.parse(localStorage.getItem('meter')) || {});
  old = JSON.parse(localStorage.getItem('rides')) || []
} catch (e) {}
const save = () => {
  try {
    localStorage.setItem('meter', JSON.stringify(S))
  } catch (e) {}
};
const say = t => $('msg').textContent = t;

// Mileage: distance between fills divided by litres used
const pairs = () => S.fills.slice(1).map((f, i) => ({
  km: f.odo - S.fills[i].odo,
  l: S.fills[i].l,
  t: f.t
}));
const mil = a => {
  const l = a.reduce((s, x) => s + x.l, 0);
  return l ? a.reduce((s, x) => s + x.km, 0) / l : 0
};
const avg = () => mil(pairs().concat(old.map(r => ({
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
  const r = S.live || {
    km: 0,
    top: 0
  };
  const s = S.live ? (Date.now() - r.t) / 1000 : 0;
  $('speed').textContent = Math.round(now);
  $('dist').textContent = r.km.toFixed(2) + ' km';
  $('time').textContent = clock(s);
  $('aspd').textContent = r.km > 0 && s > 0 ? (r.km / s * 3600).toFixed(1) + ' km/h' : '--';
  $('top').textContent = Math.round(r.top) + ' km/h';
  $('ride').textContent = S.live ? 'Stop ride' : 'Start ride';
  petrol(r.km)
}

function petrol(km) {
  const a = avg(),
    m = a || 45,
    left = Math.max(0, S.left - km / m);
  $('left').textContent = left.toFixed(2) + ' L';
  $('range').textContent = Math.round(left * m) + ' km' + (a ? '' : ' (assumes 45 km/L)');
  $('low').textContent = left < 0.8 ? '⚠️ Low petrol. Fill soon.' : ''
}

function row(t, list, i) {
  return '<li>' + t + ' <button class="alt" data-l="' + list + '" data-i="' + i + '">Delete</button></li>'
}


// Show totals, fuel log and ride history
function show() {
  const d = new Date(),
    total = (name, same) => {
      const t = S.trips.filter(x => same(new Date(x.t))),
        f = S.fills.filter(x => same(new Date(x.t))),
        m = mil(pairs().filter(x => same(new Date(x.t))));
      return '<li><b>' + name + '</b>: ' + sum(t, 'km').toFixed(1) + ' km, ₹' + sum(f, 'money').toFixed(0) + ' spent, mileage ' + (m ? m.toFixed(1) + ' km/L' : '--') + '</li>'
    };
  $('totals').innerHTML = total('Today', x => x.toDateString() === d.toDateString()) + total('This month', x => x.getMonth() === d.getMonth() && x.getFullYear() === d.getFullYear()) + '<li><b>Overall mileage</b>: ' + (avg() ? avg().toFixed(1) + ' km/L' : 'needs two fills') + '</li>';
  $('fills').innerHTML = S.fills.map((f, i) => {
    const n = S.fills[i + 1];
    return row(day(f.t) + ': ₹' + f.money + ', ' + f.l.toFixed(2) + ' L at ' + f.odo + ' km' + (n ? ', ' + ((n.odo - f.odo) / f.l).toFixed(1) + ' km/L' : ''), 'fills', i)
  }).reverse().join('') || '<li>No fills yet.</li>';
  $('trips').innerHTML = S.trips.map((r, i) => row(day(r.t) + ': ' + r.km.toFixed(2) + ' km in ' + clock(r.sec) + ', average ' + (r.sec ? (r.km / r.sec * 3600).toFixed(1) : 0) + ' km/h, top ' + Math.round(r.top), 'trips', i)).reverse().join('') || '<li>No rides yet.</li>';
  $('tank').value = S.tank;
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
    say('GPS is not available. The timer still works.');
    return
  }
  watch = navigator.geolocation.watchPosition(p => {
      const c = p.coords;
      if (!S.live) return;
      if (c.accuracy > 30) {
        say('Weak GPS: accurate only to ' + Math.round(c.accuracy) + ' m. Go into open sky and turn on precise location.');
        return
      }
      say('GPS working. Accuracy ' + Math.round(c.accuracy) + ' m.');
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
      S.live.km += km;
      S.live.top = Math.max(S.live.top, sp);
      last = pt;
      say('GPS working.');
      save()
    },
    e => {
      now = 0;
      say(e.code === 1 ? 'Location permission is blocked. Allow it for this site in Chrome settings.' : location.protocol !== 'https:' ? 'GPS needs an https web link, not a downloaded file.' : 'No GPS signal yet (error ' + e.code + '). Check that phone location is on.')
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
  if (!S.live) {
    S.live = {
      t: Date.now(),
      km: 0,
      top: 0
    };
    last = null;
    say('Looking for GPS…');
    gps();
    awake()
  } else {
    const r = S.live,
      trip = {
        t: r.t,
        sec: (Date.now() - r.t) / 1000,
        km: r.km,
        top: r.top
      };
    S.trips.push(trip);
    S.left = Math.max(0, S.left - r.km / (avg() || 45));
    S.live = null;
    now = 0;
    if (watch !== null) navigator.geolocation.clearWatch(watch);
    watch = null;
    if (lock) lock.release();
    $('manualBox').hidden = $('addkm').hidden = r.km > 0;
    say('Ride saved.')
  }
  save();
  show()
};
$('addkm').onclick = () => {
  const k = v('manual'),
    r = S.trips[S.trips.length - 1];
  if (!(k > 0) || !r) {
    say('Enter the km first.');
    return
  }
  r.km = k;
  S.left = Math.max(0, S.left - k / (avg() || 45));
  $('manual').value = '';
  $('manualBox').hidden = $('addkm').hidden = true;
  save();
  show();
  say('Distance added.')
};

// Save a petrol fill
$('fill').onclick = () => {
  const money = v('money'),
    l = money / v('price'),
    odo = v('odo'),
    p = S.fills[S.fills.length - 1];
  if (!(l > 0) || !(odo >= 0)) {
    say('Enter money, price and meter reading.')
  } else if (p && odo <= p.odo) {
    say('Meter reading must be higher than the last fill.')
  } else if (S.left + l > S.tank) {
    say('That is more than the tank can hold. Correct the petrol in tank first.')
  } else {
    S.fills.push({
      t: Date.now(),
      money,
      l,
      odo
    });
    S.left += l;
    $('odo').value = '';
    save();
    show();
    say('Fill saved.')
  }
  $('msg').scrollIntoView({
    block: 'center'
  })
};
$('fix').onchange = () => {
  const x = v('fix');
  if (x >= 0 && x <= S.tank) {
    S.left = x;
    save();
    show()
  }
  $('fix').value = ''
};
$('tank').onchange = () => {
  if (v('tank') > 0) {
    S.tank = v('tank');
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
  S[b.dataset.l].splice(+b.dataset.i, 1);
  save();
  show()
};
if (S.live) {
  gps();
  awake()
}
setInterval(() => {
  if (S.live) live()
}, 1000);
show();