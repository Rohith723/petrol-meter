// Step-by-step guide for new riders, and the "Install app" bar.

const steps = [
  ['⛽', 'Welcome', 'Track your petrol, mileage and rides. It takes a minute to set up.'],
  ['🛢️', 'Tank size', 'On Home, under "Petrol left", type your tank capacity in litres.'],
  ['🧾', 'Save each fill', 'Open the Fuel tab and enter money, price and meter reading, then tap Save fill.'],
  ['📷', 'Check the gauge', 'Turn the ignition on, photograph the fuel gauge and tap the four points shown.'],
  ['🛣️', 'Start your ride', 'Tap Start ride before you set off and keep the screen on. Do not use the phone while moving.'],
  ['💾', 'Keep your data safe', 'Open More and tap Download backup now and then. Your data stays only on this phone.'],
];
let step = 0;

function showStep() {
  const [icon, title, text] = steps[step];
  $('guideIcon').textContent = icon;
  $('guideTitle').textContent = title;
  $('guideBody').textContent = text;
  $('guideCount').textContent = `Step ${step + 1} of ${steps.length}`;
  $('guideBar').style.width = ((step + 1) / steps.length) * 100 + '%';
  $('guideBack').style.visibility = step ? 'visible' : 'hidden';
  $('guideNext').textContent = step === steps.length - 1 ? 'Start using' : 'Next';
}

function openGuide() {
  step = 0;
  showStep();
  $('guide').hidden = false;
}

function closeGuide() {
  $('guide').hidden = true;
  try {
    localStorage.setItem('guideSeen', 'yes');
  } catch (error) {
    // Storage is blocked, so the guide will show again next time
  }
}

$('guideNext').onclick = () => {
  if (step === steps.length - 1) return closeGuide();
  step += 1;
  showStep();
};
$('guideBack').onclick = () => {
  step -= 1;
  showStep();
};
$('guideSkip').onclick = closeGuide;
$('openGuide').onclick = openGuide;

try {
  if (!localStorage.getItem('guideSeen')) openGuide();
} catch (error) {
  openGuide();
}

// ---------- Install app bar ----------

let installEvent = null;
const installed = window.matchMedia('(display-mode: standalone)').matches;

window.addEventListener('beforeinstallprompt', event => {
  event.preventDefault();
  installEvent = event;
  if (!installed) $('installBar').hidden = false;
});

$('installYes').onclick = async () => {
  if (!installEvent) return;
  installEvent.prompt();
  await installEvent.userChoice;
  installEvent = null;
  $('installBar').hidden = true;
};
$('installNo').onclick = () => {
  $('installBar').hidden = true;
};
