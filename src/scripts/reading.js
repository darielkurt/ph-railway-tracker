// Opens and closes the rows of a reading page, one at a time. Put in the page by src/components/reading/Rows.astro.
// The open row is kept in the address (#slug). Without scripts every row is open.
(() => {
  const btns = [...document.querySelectorAll('.rd-head h2 button')];
  const part = b => document.getElementById(b.getAttribute('aria-controls'));
  const row = b => b.closest('.rd-row');
  const fromUrl = () => btns.find(b => '#' + row(b).id === location.hash);
  // Lets the browser's own page search look inside closed rows, where it can.
  const HIDE = 'onbeforematch' in document ? 'until-found' : '';
  const setUrl = b => history.replaceState(null, '', b ? '#' + row(b).id : location.pathname + location.search);

  function show(open) {
    btns.forEach(b => {
      const on = b === open;
      b.setAttribute('aria-expanded', String(on));
      row(b).dataset.open = String(on);
      if (on) part(b).removeAttribute('hidden'); else part(b).setAttribute('hidden', HIDE);
    });
  }
  // The pressed title stays where it is on screen, even when a row above it closes.
  function toggle(b) {
    const open = b.getAttribute('aria-expanded') === 'true' ? null : b, y = b.getBoundingClientRect().top;
    show(open); setUrl(open);
    scrollBy({ top: b.getBoundingClientRect().top - y, behavior: 'instant' });
  }

  show(fromUrl());
  btns.forEach(b => {
    // The whole head can be pressed, but not its links and ? marks, and not while selecting text.
    b.closest('.rd-head').addEventListener('click', e => {
      if (!e.target.closest('.rd-short a, .rd-short button') && !(e.detail && String(getSelection()))) toggle(b);
    });
    part(b).addEventListener('beforematch', () => { show(b); setUrl(b); });
  });
  addEventListener('hashchange', () => {
    const b = fromUrl();
    // Nothing to open, or it is open already: the browser has put the page where it should be.
    if (b ? row(b).dataset.open === 'true' : location.hash) return;
    show(b);
    if (b) row(b).scrollIntoView();
  });

  // A long list of names starts with twelve.
  document.querySelectorAll('.rd-names').forEach(ul => {
    const rest = [...ul.children].slice(12);
    if (!rest.length) return;
    rest.forEach(li => { li.hidden = true; });
    const more = document.createElement('button');
    more.type = 'button'; more.className = 'btn'; more.textContent = ul.dataset.all;
    more.onclick = () => {
      rest.forEach(li => { li.hidden = false; });
      // Focus moves to the first new name, since the button goes away.
      rest[0].tabIndex = -1; rest[0].focus({ preventScroll: true });
      more.remove();
    };
    ul.after(more);
  });
})();
