// Extra features: reminders and backup. Load this after script.js.

// ---------- Reminders ----------

function daysUntil(dateText) {
  const today = new Date().setHours(0, 0, 0, 0);
  const target = new Date(dateText + 'T00:00:00').getTime();
  return Math.round((target - today) / 86400000);
}

function dateReminder(name, dateText) {
  if (!dateText) return '';
  const days = daysUntil(dateText);
  if (days < 0) return `<li>⚠️ ${name} has expired</li>`;
  if (days <= 15) return `<li>⚠️ ${name} expires in ${days} days</li>`;
  return `<li>✅ ${name} is valid for ${days} days</li>`;
}

function serviceReminder() {
  const lastFill = data.fills[data.fills.length - 1];
  if (!data.serviceAt || !lastFill) return '';
  const kmLeft = Math.round(data.serviceAt - lastFill.odo);
  if (kmLeft <= 0) return '<li>⚠️ Service is due now</li>';
  return `<li>🔧 Service due in about ${kmLeft} km (from your last fill)</li>`;
}

function showReminders() {
  $('serviceAt').value = data.serviceAt || '';
  $('insurance').value = data.insurance || '';
  $('puc').value = data.puc || '';
  $('reminders').innerHTML =
    serviceReminder() +
    dateReminder('Insurance', data.insurance) +
    dateReminder('PUC', data.puc);
}

$('saveReminders').onclick = () => {
  data.serviceAt = readNumber('serviceAt') || 0;
  data.insurance = $('insurance').value;
  data.puc = $('puc').value;
  save();
  showReminders();
};

$('fill').addEventListener('click', showReminders);

// ---------- Backup and restore ----------

$('backup').onclick = () => {
  const file = new Blob([JSON.stringify(data)], { type: 'application/json' });
  const link = document.createElement('a');
  link.href = URL.createObjectURL(file);
  link.download = 'petrol-backup.json';
  link.click();
};

// Keep only numbers, so a damaged file cannot break the page
function cleanList(list, keys) {
  return list.map(item =>
    Object.fromEntries(keys.map(key => [key, Number(item[key]) || 0])));
}

$('restore').onchange = async event => {
  try {
    const saved = JSON.parse(await event.target.files[0].text());
    const restored = {
      tank: Number(saved.tank) || 0,
      left: Number(saved.left) || 0,
      guess: Number(saved.guess) || 0,
      fills: cleanList(saved.fills, ['t', 'money', 'l', 'odo']),
      trips: cleanList(saved.trips, ['t', 'sec', 'km', 'top']),
      readings: cleanList(saved.readings || [], ['t', 'odo', 'left']),
      lowAt: Number(saved.lowAt) || 0,
      meter: Number(saved.meter) || 0,
      serviceAt: Number(saved.serviceAt) || 0,
      insurance: String(saved.insurance || ''),
      puc: String(saved.puc || ''),
    };
    Object.assign(data, restored);
    save();
    show();
    showReminders();
    alert('Backup restored.');
  } catch (error) {
    alert('This is not a valid backup file.');
  }
  event.target.value = '';
};

showReminders();
