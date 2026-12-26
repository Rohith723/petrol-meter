// Low petrol alarm: buzzer, vibration, warning box and notification.

const LOW_LITRES = 0.8;
let audio = null;
let alerted = false;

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
  [0, 0.6, 1.2].forEach(delay => {
    const tone = audio.createOscillator();
    tone.type = 'square';
    tone.frequency.value = 880;
    tone.connect(audio.destination);
    tone.start(audio.currentTime + delay);
    tone.stop(audio.currentTime + delay + 0.4);
  });
}

async function notify() {
  if (!('Notification' in window) || Notification.permission !== 'granted') return;
  try {
    const worker = await navigator.serviceWorker.ready;
    worker.showNotification('Petrol is low', { body: 'Fill petrol soon.', icon: 'icon-192.png' });
  } catch (error) {
    // Notifications are not supported here
  }
}

function checkPetrol() {
  const hasData = data.tank && (data.fills.length || (data.readings || []).length);
  const low = hasData && (data.left < LOW_LITRES || $('low').textContent !== '');
  if (low && !alerted) {
    alerted = true;
    $('alarmBox').hidden = false;
    buzz();
    notify();
  }
  if (!low) {
    alerted = false;
    $('alarmBox').hidden = true;
  }
}

$('alarmOn').onclick = async () => {
  unlockSound();
  if ('Notification' in window) await Notification.requestPermission();
  const allowed = 'Notification' in window && Notification.permission === 'granted';
  $('alarmStatus').textContent = allowed
    ? 'Sound and notifications are on while the app is open.'
    : 'Sound is on. Notifications are not allowed.';
  buzz();
};
$('alarmStop').onclick = () => {
  $('alarmBox').hidden = true;
  if (navigator.vibrate) navigator.vibrate(0);
};

setInterval(checkPetrol, 3000);
