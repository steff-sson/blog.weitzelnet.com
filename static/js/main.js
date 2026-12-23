document.querySelectorAll('.text table').forEach((tabelle) => {
  if (tabelle.scrollWidth > tabelle.clientWidth) tabelle.tabIndex = 0;
});

document.querySelectorAll('[data-kopieren]').forEach((knopf) => {
  const code = knopf.closest('.code').querySelector('pre code, pre');
  knopf.hidden = false;
  knopf.addEventListener('click', () => {
    (navigator.clipboard ? navigator.clipboard.writeText(code.textContent) : Promise.reject())
      .then(() => { knopf.textContent = 'Hab ich'; })
      .catch(() => { knopf.textContent = 'Ging nicht'; });
    setTimeout(() => { knopf.textContent = 'Kopieren'; }, 2000);
  });
});
