(() => {
  'use strict';

  // ---------- data: the two apartments (prices are placeholders until the owner confirms; captions live in i18n.js) ----------
  const FLATS = {
    d: { name: 'BERLOGA-104', price: 600000, video: 'video/tour-d.mp4', poster: 'photos/d-living.jpg',
      photos: ['d-living', 'd-bed', 'd-bath', 'd-view', 'd-sunset'] },
    c: { name: 'BERLOGA-89', price: 650000, video: 'video/tour-c.mp4', poster: 'photos/c-living.jpg',
      photos: ['c-living', 'c-bed', 'c-bar', 'c-console', 'c-living-2', 'c-bath'] },
  };
  const TELEGRAM = 'brokapart';

  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const L = window.I18N;
  const fmt = (n) => L.fmt(n);
  const iso = (d) => new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
  const ruDate = (s) => s ? s.split('-').reverse().join('.') : '';

  // ---------- nav: solid once the page moves, menu on small screens ----------
  const nav = $('#nav');
  const onScroll = () => nav.classList.toggle('is-solid', window.scrollY > 24 || links.classList.contains('is-open'));
  const menuBtn = $('#menu-btn');
  const links = $('#nav-links');
  menuBtn.addEventListener('click', () => {
    const open = !links.classList.contains('is-open');
    links.classList.toggle('is-open', open);
    menuBtn.setAttribute('aria-expanded', String(open));
    menuBtn.textContent = L.t(open ? 'menu.close' : 'menu.open');
    onScroll();
  });
  links.addEventListener('click', (e) => {
    if (e.target.closest('a')) { links.classList.remove('is-open'); menuBtn.setAttribute('aria-expanded', 'false'); menuBtn.textContent = L.t('menu.open'); onScroll(); }
  });
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // ---------- hero: both tours side by side, one at a time on phones ----------
  const heroVideos = $$('.hero-v');
  const phone = window.matchMedia('(max-width: 40rem)');
  const tours = heroVideos.map((v) => ({ src: v.dataset.src, poster: v.poster }));
  let tourIdx = 0;
  const first = heroVideos[0];
  // on phones one video plays both tours in turn
  first.addEventListener('ended', () => {
    if (!phone.matches) return;
    first.classList.add('is-swapping');
    setTimeout(() => {
      tourIdx = (tourIdx + 1) % tours.length;
      first.poster = tours[tourIdx].poster;
      first.src = tours[tourIdx].src;
      first.play().catch(() => {});
      first.classList.remove('is-swapping');
    }, 400);
  });
  const loadHero = () => {
    first.loop = !phone.matches;
    if (!phone.matches && tourIdx !== 0) { tourIdx = 0; first.src = tours[0].src; first.poster = tours[0].poster; }
    heroVideos.forEach((v, i) => {
      const visible = !phone.matches || i === 0;
      if (visible && !v.src) { v.src = v.dataset.src; }
      if (visible) v.play().catch(() => {});
      if (!visible) v.pause();
    });
  };
  loadHero();
  phone.addEventListener('change', loadHero);
  const hero = $('.hero');
  new IntersectionObserver(([e]) => {
    heroVideos.forEach((v) => { if (!v.src) return; if (e.isIntersecting) v.play().catch(() => {}); else v.pause(); });
  }, { threshold: 0.05 }).observe(hero);

  // ---------- dates: never in the past, checkout after check-in ----------
  const today = iso(new Date());
  const pairs = [[$('#f-in'), $('#f-out')], [$('#b-in'), $('#b-out')]];
  pairs.forEach(([a, b]) => {
    a.min = today; b.min = today;
    a.addEventListener('change', () => {
      if (!a.value) return;
      const next = new Date(a.value); next.setDate(next.getDate() + 1);
      b.min = iso(next);
      if (!b.value || b.value <= a.value) b.value = iso(next);
      updateTotal();
    });
    b.addEventListener('change', updateTotal);
  });

  // ---------- finder: copy into the booking card, then show the apartments ----------
  const note = $('#finder-note');
  let finderDates = null;
  const renderFinderNote = () => {
    if (!finderDates) return;
    const n = Math.round((new Date(finderDates.b) - new Date(finderDates.a)) / 86400000);
    note.textContent = L.t('note.finder', ruDate(finderDates.a), ruDate(finderDates.b), L.t('nights', n));
  };
  $('#finder').addEventListener('submit', (e) => {
    e.preventDefault();
    const fin = $('#f-in'), fout = $('#f-out');
    if (!fin.value) { fin.setAttribute('aria-invalid', 'true'); fin.focus(); return; }
    if (!fout.value || fout.value <= fin.value) { fout.setAttribute('aria-invalid', 'true'); fout.focus(); return; }
    fin.removeAttribute('aria-invalid'); fout.removeAttribute('aria-invalid');
    $('#b-in').value = fin.value; $('#b-out').value = fout.value;
    $('#b-guests').value = $('#f-guests').value;
    finderDates = { a: fin.value, b: fout.value };
    renderFinderNote();
    updateTotal();
    $('#flats').scrollIntoView({ behavior: 'smooth', block: 'start' });
  });

  // ---------- "book this one" ----------
  const unitSel = $('#b-unit');
  document.addEventListener('click', (e) => {
    const b = e.target.closest('[data-book]');
    if (b) { unitSel.value = b.dataset.book; updateTotal(); }
  });
  unitSel.addEventListener('change', updateTotal);

  // ---------- dialog: all photos and the tour ----------
  const sheet = $('#sheet');
  const sheetVideo = $('#sheet-video');
  let sheetUnit = 'd';
  const fillSheet = (id) => {
    const f = FLATS[id]; if (!f) return;
    $('#sheet-h').textContent = f.name;
    $('#sheet-price').innerHTML = `${fmt(f.price)} <span>${L.t('perNight')}</span>`;
    sheetVideo.setAttribute('aria-label', L.t('tour', f.name));
    $('#sheet-photos').innerHTML = f.photos.map((p) => {
      const cap = L.t(`cap.${p}`);
      return `<figure class="ph"><img src="photos/${p}.jpg" alt="${f.name}: ${cap}" loading="lazy" width="720" height="1150"><figcaption>${cap}</figcaption></figure>`;
    }).join('');
  };
  const openSheet = (id) => {
    const f = FLATS[id]; if (!f) return;
    sheetUnit = id;
    fillSheet(id);
    sheetVideo.poster = f.poster;
    sheetVideo.src = f.video;
    if (typeof sheet.showModal === 'function') sheet.showModal(); else sheet.setAttribute('open', '');
    sheetVideo.muted = true;
    sheetVideo.play().catch(() => {});
  };
  const closeSheet = () => { sheetVideo.pause(); if (sheet.open) sheet.close(); };
  document.addEventListener('click', (e) => {
    const o = e.target.closest('[data-open]');
    if (o) openSheet(o.dataset.open);
  });
  $('#sheet-close').addEventListener('click', closeSheet);
  sheet.addEventListener('close', () => sheetVideo.pause());
  sheet.addEventListener('click', (e) => { if (e.target === sheet) closeSheet(); });
  $('#sheet-book').addEventListener('click', () => { unitSel.value = sheetUnit; updateTotal(); closeSheet(); });

  // ---------- booking: total and the message to Telegram ----------
  const total = $('#total');
  function updateTotal() {
    const f = FLATS[unitSel.value];
    const a = $('#b-in').value, b = $('#b-out').value;
    if (!f || !a || !b || b <= a) { total.textContent = L.t('total.empty'); return; }
    const n = Math.round((new Date(b) - new Date(a)) / 86400000);
    total.textContent = `${L.t('nights', n)} × ${fmt(f.price)} = ${fmt(n * f.price)} ${L.t('cur')}`;
  }
  updateTotal();

  const form = $('#booking');
  const formNote = $('#form-note');
  let noteKey = 'note.default';
  const renderNote = () => { formNote.textContent = L.t(noteKey); };
  renderNote();
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const fields = ['#b-in', '#b-out', '#b-name', '#b-phone'].map((s) => $(s));
    fields.forEach((el) => el.removeAttribute('aria-invalid'));
    const bad = [];
    if (!$('#b-in').value) bad.push($('#b-in'));
    if (!$('#b-out').value || $('#b-out').value <= $('#b-in').value) bad.push($('#b-out'));
    if ($('#b-name').value.trim().length < 2) bad.push($('#b-name'));
    if ($('#b-phone').value.replace(/\D/g, '').length < 9) bad.push($('#b-phone'));
    if (bad.length) {
      bad.forEach((el) => el.setAttribute('aria-invalid', 'true'));
      formNote.dataset.state = 'error';
      noteKey = bad[0] === $('#b-phone') ? 'err.phone' : 'err.fields';
      renderNote();
      bad[0].focus();
      return;
    }
    const f = FLATS[unitSel.value];
    const a = $('#b-in').value, b = $('#b-out').value;
    const n = Math.round((new Date(b) - new Date(a)) / 86400000);
    const msg = L.t('msg', {
      flat: f.name, a: ruDate(a), b: ruDate(b), nights: L.t('nights', n), guests: $('#b-guests').value,
      name: $('#b-name').value.trim(), phone: $('#b-phone').value.trim(), sum: `${fmt(n * f.price)} ${L.t('cur')}`,
    }).join('\n');
    let copied = false;
    try { await navigator.clipboard.writeText(msg); copied = true; } catch (_) { /* clipboard may be blocked */ }
    window.open(`https://t.me/${TELEGRAM}?text=${encodeURIComponent(msg)}`, '_blank', 'noopener');
    formNote.dataset.state = 'ok';
    noteKey = copied ? 'ok.copied' : 'ok.plain';
    renderNote();
  });

  // ---------- language switch: redo what the script wrote ----------
  L.on(() => {
    menuBtn.textContent = L.t(links.classList.contains('is-open') ? 'menu.close' : 'menu.open');
    renderFinderNote();
    updateTotal();
    renderNote();
    if (sheet.open) fillSheet(sheetUnit);
  });
  menuBtn.textContent = L.t('menu.open');

  // ---------- dock on phones: shown between the hero and the booking card ----------
  const dock = $('#dock');
  const seen = { hero: true, book: false, foot: false };
  const syncDock = () => dock.classList.toggle('is-shown', !seen.hero && !seen.book && !seen.foot);
  new IntersectionObserver(([e]) => { seen.foot = e.isIntersecting; syncDock(); }, { threshold: 0 }).observe($('.footer'));
  new IntersectionObserver(([e]) => { seen.hero = e.isIntersecting; syncDock(); }, { threshold: 0.1 }).observe(hero);
  new IntersectionObserver(([e]) => { seen.book = e.isIntersecting; syncDock(); }, { threshold: 0.05 }).observe($('#book'));
})();
