// Company figures from public listings, checked December 2026.
// They vary by variant and year, so riders should confirm with their manual.

// name, claimed km/L, tank litres
const petrolModels = [
  ['Hero Destini 125', 59, 5.3],
  ['Hero Pleasure+ XTEC', 52.1, 4.8],
  ['Hero Splendor Plus', 70, 9.8],
  ['Honda Activa 6G', 47, 5.3],
  ['Honda Activa 125', 47, 5.3],
  ['Suzuki Access 125', 47, 5.3],
  ['TVS Jupiter 110', 53.84, 5.1],
  ['TVS Wego', 62, 5],
];

// name, claimed km on a full charge
const evModels = [
  ['Ather Rizta 2.9 kWh', 123],
  ['Ather Rizta 3.7 kWh', 159],
  ['Bajaj Chetak 3001', 127],
  ['Bajaj Chetak 3501', 153],
  ['Hero Vida VX2 Go 2.2 kWh', 93],
  ['Hero Vida VX2 Plus 4.4 kWh', 187],
  ['Ola S1 X 2 kWh', 108],
  ['Ola S1 X 3 kWh', 176],
  ['TVS iQube 2.3 kWh', 114],
  ['TVS iQube ST 5.3 kWh', 212],
];

const isEv = Boolean($('evModel'));
const list = isEv ? evModels : petrolModels;
const picker = $(isEv ? 'evModel' : 'model');
const store = () => (isEv ? ev : data);

list.forEach(item => picker.add(new Option(item[0], item[0])));
picker.value = store().model || '';

function compare() {
  const item = list.find(m => m[0] === store().model);
  let text = '';
  if (item && isEv) {
    text = `Company claim: ${item[1]} km.`;
    text += ev.rides
      ? ` Your rides show about ${Math.round(ev.full)} km (${Math.round((ev.full / item[1]) * 100)}% of the claim).`
      : ' Real range is usually lower. Ride and tap "Learn" to find yours.';
  } else if (item) {
    const real = avg();
    text = `Company claim: ${item[1]} km/L.`;
    text += real
      ? ` Yours: ${real.toFixed(1)} km/L (${Math.round((real / item[1]) * 100)}% of the claim).`
      : ' Save two fills to compare with your real mileage.';
  }
  $('claim').textContent = text;
}

picker.onchange = () => {
  const item = list.find(m => m[0] === picker.value);
  store().model = picker.value;
  if (item && isEv && !ev.rides) {
    // Starting guess only: 65% of the claim, until the rider's own rides replace it
    ev.full = Math.round(item[1] * 0.65);
    $('full').value = ev.full;
  }
  if (item && !isEv) {
    data.tank = item[2];
    // Real mileage is usually below the claim, so start lower for a safer range
    data.guess = Math.round(item[1] * 0.8);
  }
  save();
  show();
  compare();
};

setInterval(compare, 2000);
compare();

// Let riders ask for a missing vehicle. The request opens as a GitHub issue.
const request = document.createElement('p');
const link = document.createElement('a');
const body = `Vehicle type: ${isEv ? 'Electric' : 'Petrol'}
Brand and model:
Variant and year:
Company claimed mileage or range:
Tank or battery size:`;
link.href = 'https://github.com/Rohith723/petrol-meter/issues/new?title=' +
  encodeURIComponent('Add my vehicle') + '&body=' + encodeURIComponent(body);
link.target = '_blank';
link.rel = 'noopener';
link.textContent = 'Vehicle missing? Request it';
request.append(link, ' (needs a GitHub account)');
$('claim').after(request);
