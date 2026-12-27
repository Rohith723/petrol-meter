// Low petrol alarm: the rider chooses the level. It rings until OK is tapped.
let audio = null;
let alerted = false;
let ringing = null;

const lowLevel = () => data.lowAt || 0.8;

// Browsers allow sound only after the rider has tapped the page
function unlockSound() {
  const AudioContext = window.AudioContext || window.webkitAudioContext;
  if (!AudioContext) return;
  audio = audio || new AudioContext();
  audio.resume();
}
document.addEventListener('click', unlockSound);

function buzz() {
  if (navigator.vibrate) navigator.vibrate([400, 200, 400, 200, 400]);
  if (!audio) return;
  audio.resume();
  [0, 0.6, 1.2].forEach(delay => {
    const tone = audio.createOscillator();
    tone.type = 'square';
    tone.frequency.value = 880;
    tone.connect(audio.destination);
    tone.start(audio.currentTime + delay);
    tone.stop(audio.currentTime + delay + 0.4);
  });
}

async function notify(title) {
  if (!('Notification' in window) || Notification.permission !== 'granted') return;
  try {
    const worker = await navigator.serviceWorker.ready;
    worker.showNotification(title, {
      body: 'Fill petrol soon.', icon: 'icon-192.png', tag: 'low-petrol',
      renotify: true, vibrate: [400, 200, 400],
    });
  } catch (error) {
    // Notifications are not supported here
  }
}

function stopAlarm() {
  clearInterval(ringing);
  ringing = null;
  $('alarmBox').hidden = true;
  if (navigator.vibrate) navigator.vibrate(0);
}

function startAlarm(title) {
  stopAlarm();
  $('alarmText').textContent = `⚠️ ${title}`;
  $('alarmBox').hidden = false;
  buzz();
  notify(title);
  ringing = setInterval(buzz, 4000);
}

function checkPetrol() {
  const hasData = data.tank && (data.sensor || data.fills.length || (data.readings || []).length);
  const low = hasData && (data.left <= lowLevel() || $('low').textContent !== '');
  if (low && !alerted) startAlarm('Petrol is low. Fill soon.');
  if (!low && alerted) stopAlarm();
  alerted = Boolean(low);
}

$('lowAt').value = lowLevel();
$('lowAt').onchange = () => {
  const level = readNumber('lowAt');
  if (!(level > 0) || (data.tank && level >= data.tank)) {
    $('alarmStatus').textContent = 'Choose a level above 0 and below your tank size.';
    return;
  }
  data.lowAt = level;
  alerted = false;
  save();
  show();
  $('alarmStatus').textContent = `You will be reminded at ${level} L.`;
};

$('alarmOn').onclick = async () => {
  unlockSound();
  if ('Notification' in window) await Notification.requestPermission();
  const allowed = 'Notification' in window && Notification.permission === 'granted';
  $('alarmStatus').textContent = allowed
    ? 'This is how the alarm sounds. Tap OK to stop it.'
    : 'Notifications are blocked, but sound will play. Tap OK to stop.';
  startAlarm('Test alarm');
};
$('alarmStop').onclick = stopAlarm;

setInterval(checkPetrol, 3000);
