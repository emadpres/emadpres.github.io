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
