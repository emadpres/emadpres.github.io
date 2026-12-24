// The address is put together on click, so that address harvesters don't find it in the page.
{
  const mail = document.getElementById('mail');
  mail.addEventListener('click', e => {
    if (mail.dataset.shown) return;            // second click: the ordinary mailto link
    e.preventDefault();
    const address = ['emadpres', ['gmail', 'com'].join('.')].join('@');
    mail.querySelector('span').textContent = address;
    mail.href = 'mailto:' + address;
    mail.dataset.shown = '1';
  });
}
