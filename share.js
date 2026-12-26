// Share button and feedback link.

// Use the phone's share menu, or WhatsApp if there is none
$('share').onclick = async () => {
  const text = 'Track your petrol, mileage and rides with Petrol Meter';
  const url = location.href.split('#')[0];
  if (navigator.share) {
    try {
      await navigator.share({ title: 'Petrol Meter', text, url });
    } catch (error) {
      // The rider closed the share menu
    }
  } else {
    window.open('https://wa.me/?text=' + encodeURIComponent(text + ' ' + url));
  }
};

// On GitHub Pages, feedback goes to the repository's Issues page
if (location.hostname.endsWith('.github.io')) {
  const user = location.hostname.split('.')[0];
  const repo = location.pathname.split('/')[1];
  if (repo) {
    $('feedback').href = `https://github.com/${user}/${repo}/issues/new`;
    $('feedbackLine').hidden = false;
  }
}
