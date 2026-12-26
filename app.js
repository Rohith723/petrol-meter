// App layout: group the page into cards and bottom tabs. Load this last.
(() => {
  const main = document.querySelector('main');
  const tabs = [['home', '🏠', 'Home'], ['fuel', '⛽', 'Fuel'], ['history', '📋', 'History'], ['more', '⚙️', 'More']];
  const card = (tab, title) => {
    const box = document.createElement('section');
    box.className = 'panel';
    box.dataset.tab = tab;
    if (title) box.innerHTML = `<h2>${title}</h2>`;
    main.append(box);
    return box;
  };
  const move = (box, ...items) => box.append(...items.filter(Boolean));
  const block = id => $(id) && $(id).closest('label, p');

  // Collect each heading with everything that follows it
  const floating = ['msg', 'installBar', 'alarmBox', 'guide', 'share', 'feedbackLine'];
  const groups = [...main.querySelectorAll(':scope > h2')].map(heading => {
    const items = [heading];
    let next = heading.nextElementSibling;
    while (next && next.tagName !== 'H2' && !floating.includes(next.id) && !next.querySelector('a[href="about.html"]')) {
      items.push(next);
      next = next.nextElementSibling;
    }
    return items;
  });

  const links = [...main.querySelectorAll('a[href="about.html"], a[href="privacy.html"], a[href="ev.html"]')];
  const oldRows = links.map(a => a.parentElement);
  const vehicle = [block('vehicleType'), block('model'), $('claim'), $('claim').nextElementSibling,
    main.querySelector('a[href$=".pdf"]')?.parentElement];

  const dash = main.querySelector('.dash');
  const home = card('home');
  home.classList.add('plain');
  move(home, dash, $('manualBox'), $('addkm'));

  const where = { 'Petrol left': 'home', 'Check fuel': 'fuel', 'Add petrol': 'fuel', Reminders: 'more', Backup: 'more' };
  groups.forEach(items => {
    const key = Object.keys(where).find(k => items[0].textContent.startsWith(k));
    move(card(where[key] || 'history'), ...items);
  });

  const mine = card('more', 'My vehicle');
  move(mine, ...vehicle);
  main.insertBefore(mine, main.querySelector('[data-tab="more"]'));

  const menu = card('more', 'App');
  move(menu, $('openGuide'), $('share'), $('feedback'), ...links);
  menu.querySelectorAll('a, #openGuide, #share').forEach(el => el.classList.add('menu'));
  oldRows.concat($('feedbackLine')).forEach(p => p && p.remove());
  if ($('feedback') && !$('feedback').getAttribute('href')) $('feedback').hidden = true;

  // Remove the old intro text above the dashboard
  main.querySelectorAll(':scope > p:not(#msg)').forEach(p => p.remove());

  const nav = document.createElement('nav');
  const open = name => {
    main.querySelectorAll('.panel').forEach(p => { p.hidden = p.dataset.tab !== name; });
    nav.querySelectorAll('button').forEach(b => b.classList.toggle('on', b.dataset.tab === name));
    scrollTo(0, 0);
  };
  tabs.forEach(([name, icon, label]) => {
    const button = document.createElement('button');
    button.dataset.tab = name;
    button.innerHTML = `<span>${icon}</span>${label}`;
    button.onclick = () => open(name);
    nav.append(button);
  });
  document.body.append(nav);
  open('home');

  // Show messages as a small pop-up that fades away
  const msg = $('msg');
  let timer;
  new MutationObserver(() => {
    msg.classList.toggle('show', msg.textContent !== '');
    clearTimeout(timer);
    timer = setTimeout(() => msg.classList.remove('show'), 4000);
  }).observe(msg, { childList: true });
  msg.scrollIntoView = () => {};
})();
