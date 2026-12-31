const SHEET_URL = 'PASTE_YOUR_WEB_APP_URL_HERE';
const SHEET_SECRET = 'same-word-as-in-apps-script';

function persist(){
  localStorage.setItem(KEY, JSON.stringify(songs));
  render();
  fetch(SHEET_URL, {
    method: 'POST',
    mode: 'no-cors',
    headers: { 'Content-Type': 'text/plain' },
    body: JSON.stringify({ secret: SHEET_SECRET, songs })
  }).catch(() => {});
}

async function loadFromSheet(){
  try {
    const res = await fetch(SHEET_URL);
    const data = await res.json();
    if (Array.isArray(data) && data.length) {
      songs = data.map(s => ({ ...s, art: '', preferredMode: youtubeLink(s.url) ? 'video' : 'audio' }));
      localStorage.setItem(KEY, JSON.stringify(songs));
      populateYears();
      render();
    }
  } catch (e) {}
}
loadFromSheet();