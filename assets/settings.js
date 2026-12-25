// Language and dark mode. Loaded in the <head>, so the page never flashes in the wrong colours or language.
// First visit: English, and dark mode follows the device. A link ending in ?lang=it opens the site in Italian.
const settings = {
  get(key) { try { return localStorage.getItem(key); } catch { return null; } },
  set(key, value) { try { localStorage.setItem(key, value); } catch {} }
};
{
  const asked = new URLSearchParams(location.search).get('lang');
  if (asked === 'it' || asked === 'en') settings.set('lang', asked);
  const lang = asked === 'it' || asked === 'en' ? asked : settings.get('lang');
  document.documentElement.lang = lang === 'it' ? 'it' : 'en';
  const dark = settings.get('mode') ? settings.get('mode') === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches;
  document.documentElement.dataset.mode = dark ? 'dark' : 'light';
}
