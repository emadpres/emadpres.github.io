// The address is stored scrambled and put together on click, so that crawlers don't find it in the page or in this file.
{
  const mail = document.getElementById('mail');
  mail.addEventListener('click', e => {
    if (mail.dataset.shown) return;            // second click: the ordinary mailto link
    e.preventDefault();
    const address = [116, 118, 106, 53, 115, 112, 104, 116, 110, 71, 122, 108, 121, 119, 107, 104, 116, 108]
      .reverse().map(c => String.fromCharCode(c - 7)).join('');
    mail.querySelector('span').textContent = address;
    mail.href = 'mailto:' + address;
    mail.dataset.shown = '1';
  });
}

// The two switches. Page text holds both languages side by side and site.css shows one of them;
// titles and image descriptions keep their Italian text in data-it.
{
  const root = document.documentElement;
  const lang = document.getElementById('lang'), mode = document.getElementById('mode');
  const translated = [...document.querySelectorAll('[data-it]')].map(el => {
    const attribute = ['aria-label', 'alt'].find(name => el.hasAttribute(name));
    const read = () => attribute ? el.getAttribute(attribute) : el.textContent;
    return { en: read(), it: el.dataset.it, write: v => attribute ? el.setAttribute(attribute, v) : el.textContent = v };
  });
  const show = () => {
    lang.setAttribute('aria-checked', root.lang === 'it');
    mode.setAttribute('aria-checked', root.dataset.mode === 'dark');
    translated.forEach(t => t.write(t[root.lang]));
  };
  lang.addEventListener('click', () => { root.lang = root.lang === 'it' ? 'en' : 'it'; settings.set('lang', root.lang); show(); });
  mode.addEventListener('click', () => { root.dataset.mode = root.dataset.mode === 'dark' ? 'light' : 'dark'; settings.set('mode', root.dataset.mode); show(); });
  show();
}
