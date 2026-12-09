/* S|S•BERLOGA: three languages, one page.
 * Russian lives in the HTML itself; Uzbek (Latin script) and English live here.
 * Static text carries data-i18n (inner HTML), data-i18n-aria (aria-label) or data-i18n-alt (alt).
 * Dynamic text, built by app.js, comes from DYN through I18N.t(). */
(() => {
  'use strict';

  const LANGS = ['ru', 'uz', 'en'];
  const STORE = 'berloga-lang';

  // ---------- static text: key → { uz, en } ----------
  const S = {
    'meta.title': {
      uz: 'S|S•BERLOGA: Toshkentda kunlik apartamentlar',
      en: 'S|S•BERLOGA: short-stay apartments in Tashkent',
    },
    'meta.desc': {
      uz: 'Toshkentda kunlik ijaraga ikki kvartira, BERLOGA-104 va BERLOGA-89: foto, video sayohat, narxlar va Telegram orqali bron.',
      en: 'Two short-stay apartments in Tashkent, BERLOGA-104 and BERLOGA-89: photos, video tours, nightly prices and booking on Telegram.',
    },
    'lang.aria': { uz: 'Sayt tili', en: 'Site language' },

    // nav
    'nav.aria': { uz: 'Asosiy menyu', en: 'Main menu' },
    'nav.top': { uz: 'S|S•BERLOGA, sahifa boshiga', en: 'S|S•BERLOGA, back to top' },
    'nav.flats': { uz: 'Kvartiralar', en: 'Apartments' },
    'nav.amen': { uz: 'Qulayliklar', en: 'Amenities' },
    'nav.stay': { uz: 'Joylashish', en: 'Check-in' },
    'nav.faq': { uz: 'Savollar', en: 'FAQ' },
    'cta.book': { uz: 'Bron qilish', en: 'Book now' },

    // hero
    'hero.h1': { uz: 'Toshkentda kunlik apartamentlar', en: 'Short-stay apartments in&nbsp;Tashkent' },
    'hero.sub': {
      uz: 'Zamonaviy dizayn, toza choyshablar va&nbsp;shaxsiy oshxonaga ega ikki kvartira.',
      en: 'Two designer apartments with fresh linen and&nbsp;a&nbsp;kitchen of&nbsp;your own.',
    },
    'f.in': { uz: 'Kelish', en: 'Check-in' },
    'f.out': { uz: 'Ketish', en: 'Check-out' },
    'f.guests': { uz: 'Mehmonlar', en: 'Guests' },
    'f.btn': { uz: 'Kvartira tanlash', en: 'Find an apartment' },

    // intro
    'intro.h': {
      uz: 'Shahar markazidagi o‘z uyingiz, bu&nbsp;yerda yo‘l charchog‘ini unutasiz',
      en: 'Your own place in&nbsp;the city centre, where you can breathe out after the&nbsp;journey',
    },
    'intro.p': {
      uz: 'Har bir kvartirada alohida yotoqxona, oshxonali yashash xonasi va&nbsp;hammom bor. Sochiqlar karavotda, idish-tovoq oshxonada, kalitni esa qo‘lingizga topshiramiz yoki seyfda qoldiramiz.',
      en: 'Each apartment has a&nbsp;separate bedroom, a&nbsp;living room with a&nbsp;kitchen, and&nbsp;a&nbsp;bathroom. Towels wait on&nbsp;the bed, dishes in&nbsp;the kitchen, and&nbsp;we hand you the keys in&nbsp;person or&nbsp;leave them in&nbsp;a&nbsp;key safe.',
    },

    // flats
    'flats.h': { uz: 'Ikki kvartira, ikki kayfiyat', en: 'Two apartments, two moods' },
    'd.desc': {
      uz: 'Yotoqxonada to‘q qizil baxmal devor, oshxonali yorug‘ yashash xonasi va&nbsp;shaharga qaragan derazalar. Kechqurun quyosh aynan derazangiz ro‘parasida botadi.',
      en: 'A&nbsp;burgundy velvet wall in&nbsp;the bedroom, a&nbsp;bright living room with a&nbsp;kitchen, and&nbsp;windows over the city. At&nbsp;sunset the sun goes down right outside your window.',
    },
    'c.desc': {
      uz: 'Archa naqshli parket, yashil baxmal divan va&nbsp;yengil parda ortidagi yotoqxona. Kechqurun tokchalarda iliq yoritgichlar yonadi.',
      en: 'Herringbone parquet, a&nbsp;green velvet sofa and&nbsp;a&nbsp;bedroom behind a&nbsp;light curtain. In&nbsp;the evening, warm lights glow in&nbsp;the wall niches.',
    },
    'facts.rooms': { uz: 'Xonalar', en: 'Rooms' },
    'facts.feature': { uz: 'Alohida jihati', en: 'Highlight' },
    'facts.upto2': { uz: '2&nbsp;kishigacha', en: 'up to&nbsp;2' },
    'd.rooms': { uz: 'yotoqxona va&nbsp;oshxonali yashash xonasi', en: 'bedroom, living room with&nbsp;kitchen' },
    'd.feature': { uz: 'shahar manzarasi', en: 'city view' },
    'c.rooms': { uz: 'yotoqxona va&nbsp;bar peshtaxtali yashash xonasi', en: 'bedroom, living room with&nbsp;bar counter' },
    'c.feature': { uz: 'mozaikali dush', en: 'mosaic-tiled shower' },
    'price.d': { uz: '600&nbsp;000 <span>so‘m bir kecha uchun</span>', en: '600,000 <span>UZS per&nbsp;night</span>' },
    'price.c': { uz: '650&nbsp;000 <span>so‘m bir kecha uchun</span>', en: '650,000 <span>UZS per&nbsp;night</span>' },
    'cta.media': { uz: 'Foto va&nbsp;video', en: 'Photos and&nbsp;video' },

    // photo descriptions
    'alt.d-living': {
      uz: 'Qora dumaloq stol, billur qandil va oshxonasi bor yashash xonasi',
      en: 'Living room with a black round table, a crystal chandelier and the kitchen',
    },
    'alt.d-bed': { uz: 'To‘q qizil baxmal devorli va devor chiroqlari bor yotoqxona', en: 'Bedroom with a burgundy velvet wall and wall lamps' },
    'alt.c-living': {
      uz: 'Archa naqshli parketda yashil burchak divan va shisha stolcha',
      en: 'Living room with a green corner sofa and a glass coffee table on herringbone parquet',
    },
    'alt.c-bed': { uz: 'Yumshoq devor paneli va yoritilgan tokchalari bor yotoqxona', en: 'Bedroom with a soft wall panel and lit niches' },
    'alt.c-console': { uz: 'Oval ko‘zgu va gullar qo‘yilgan konsol', en: 'Console with an oval mirror and flowers' },
    'alt.d-bath': {
      uz: 'Marmar plitkali hammom: shisha ortida dush va yoritgichli ko‘zgu',
      en: 'Bathroom with marble tiles, a glass shower and a backlit mirror',
    },
    'alt.d-sunset': { uz: 'BERLOGA-104 derazasidan Toshkent uzra quyosh botishi', en: 'Sunset over Tashkent from a BERLOGA-104 window' },

    // amenities
    'amen.h': { uz: 'Xuddi uydagidek, faqat tashvishsiz', en: 'Just like home, without the&nbsp;chores' },
    'amen.linen': { uz: 'Choyshab va&nbsp;sochiqlar', en: 'Linen and&nbsp;towels' },
    'amen.linen.d': { uz: 'har bir kelishda yangisi', en: 'fresh for every stay' },
    'amen.kitchen': { uz: 'Oshxona', en: 'Kitchen' },
    'amen.kitchen.d': { uz: 'plita, muzlatkich, idish-tovoq', en: 'stove, fridge, dishes' },
    'amen.wash': { uz: 'Kir yuvish mashinasi', en: 'Washing machine' },
    'amen.wash.d': { uz: 'har bir kvartirada', en: 'in&nbsp;each apartment' },
    'amen.ac': { uz: 'Konditsioner', en: 'Air conditioning' },
    'amen.ac.d': { uz: 'yozda salqin, qishda iliq', en: 'cool in&nbsp;summer, warm in&nbsp;winter' },
    'amen.tv.d': { uz: 'yashash xonasida katta ekran', en: 'a&nbsp;big screen in&nbsp;the living room' },
    'amen.wifi.d': { uz: 'parolni manzil bilan birga yuboramiz', en: 'password comes with the&nbsp;address' },
    'amen.cta': { uz: 'Kvartira tanlash', en: 'Choose an apartment' },

    // stay
    'stay.h': { uz: 'Joylashish va&nbsp;qoidalar', en: 'Check-in and&nbsp;house rules' },
    'stay.lead': {
      uz: 'Sizni kirish eshigi oldida kutib olamiz, tunda uchib kelsangiz esa kalitni seyfda qoldiramiz.',
      en: 'We’ll meet you at&nbsp;the entrance, or&nbsp;leave the keys in&nbsp;a&nbsp;key safe if&nbsp;you land at&nbsp;night.',
    },
    'stay.caption': { uz: 'Joylashish shartlari', en: 'Check-in terms' },
    'stay.in.t': { uz: '14:00&nbsp;dan', en: 'from&nbsp;14:00' },
    'stay.out.t': { uz: '12:00&nbsp;gacha', en: 'by&nbsp;12:00' },
    'stay.early': { uz: 'Erta kelish', en: 'Early check-in' },
    'stay.early.t': { uz: 'kelishuv asosida', en: 'by&nbsp;arrangement' },
    'stay.docs': { uz: 'Hujjatlar', en: 'Documents' },
    'stay.docs.t': { uz: 'pasport yoki ID-karta', en: 'passport or&nbsp;ID card' },
    'stay.pay': { uz: 'To‘lov', en: 'Payment' },
    'stay.pay.t': { uz: 'naqd pul, karta, o‘tkazma', en: 'cash, card, bank transfer' },
    'stay.guests.t': { uz: '2&nbsp;kishigacha', en: 'up to&nbsp;2&nbsp;people' },
    'stay.inside': { uz: 'Kvartirada', en: 'In&nbsp;the apartment' },
    'stay.inside.t': { uz: 'chekish va&nbsp;bazm qilish mumkin emas', en: 'no smoking, no parties' },

    // faq
    'faq.h': { uz: 'Bron qilishdan oldin so‘raladigan savollar', en: 'Before you book' },
    'faq.q1': { uz: 'Oldindan to‘lov kerakmi?', en: 'Do I&nbsp;pay in&nbsp;advance?' },
    'faq.a1': { uz: 'Ha, birinchi kecha uchun. Qolgan summa joylashayotganda to‘lanadi.', en: 'Yes, for the first night. The rest is&nbsp;paid at&nbsp;check-in.' },
    'faq.q2': { uz: 'Tunda joylashsa bo‘ladimi?', en: 'Can I&nbsp;check in&nbsp;at&nbsp;night?' },
    'faq.a2': {
      uz: 'Ha, bo‘ladi. Uchib kelish vaqtingizni yozing: kutib olamiz yoki kalitni seyfda qoldiramiz.',
      en: 'Yes. Send&nbsp;us your arrival time, and&nbsp;we’ll meet you or&nbsp;leave the keys in&nbsp;the key safe.',
    },
    'faq.q3': { uz: 'Kvartiralar qayerda joylashgan?', en: 'Where are the apartments?' },
    'faq.a3': {
      uz: 'Aniq manzil va&nbsp;mo‘ljalni bron tasdiqlangandan so‘ng Telegram orqali yuboramiz.',
      en: 'We send the exact address and&nbsp;a&nbsp;landmark on&nbsp;Telegram once your booking is&nbsp;confirmed.',
    },
    'faq.q4': { uz: 'Xizmat safari uchun hujjat berasizmi?', en: 'Can you provide documents for a&nbsp;business trip?' },
    'faq.a4': { uz: 'Ha, chek va&nbsp;yashaganlik haqida ma’lumotnoma beramiz.', en: 'Yes, a&nbsp;receipt and&nbsp;a&nbsp;certificate of&nbsp;stay.' },

    // booking
    'book.h': { uz: 'Bron uchun ariza', en: 'Booking request' },
    'book.sub': { uz: 'Telegramda javob beramiz va&nbsp;bo‘sh sanalarni tasdiqlaymiz.', en: 'We’ll reply on&nbsp;Telegram and&nbsp;confirm your dates are free.' },
    'book.unit': { uz: 'Kvartira', en: 'Apartment' },
    'opt.d': { uz: 'BERLOGA-104, 600 000 so‘m / kecha', en: 'BERLOGA-104, 600,000 UZS / night' },
    'opt.c': { uz: 'BERLOGA-89, 650 000 so‘m / kecha', en: 'BERLOGA-89, 650,000 UZS / night' },
    'book.name': { uz: 'Ismingiz', en: 'Your name' },
    'book.phone': { uz: 'Telefon', en: 'Phone' },
    'book.send': { uz: 'Telegramga yuborish', en: 'Send via&nbsp;Telegram' },
    'book.caption': { uz: 'Derazadan quyosh botishi', en: 'The view at&nbsp;sunset' },

    // footer and the rest
    'foot.h': { uz: 'Aloqada qoling', en: 'Stay in&nbsp;touch' },
    'foot.p': {
      uz: 'Yangi kvartiralar va&nbsp;bo‘sh sanalar avvalo Instagram va&nbsp;Telegramda e’lon qilinadi.',
      en: 'New apartments and&nbsp;free dates show up first on&nbsp;Instagram and&nbsp;Telegram.',
    },
    'foot.book': { uz: 'Bron', en: 'Booking' },
    'foot.legal': {
      uz: '© 2026 S|S•BERLOGA, Toshkentdagi apartamentlar va&nbsp;mehmonxona. Sayt <a href="https://todas.uz" rel="noopener" target="_blank">Todas Studio</a> tomonidan yaratilgan.',
      en: '© 2026 S|S•BERLOGA, apartments and&nbsp;hotel in&nbsp;Tashkent. Website by&nbsp;<a href="https://todas.uz" rel="noopener" target="_blank">Todas Studio</a>.',
    },
    'tg.aria': { uz: 'Telegramda yozish', en: 'Message us on Telegram' },
    'sheet.close': { uz: 'Yopish', en: 'Close' },
    'sheet.book': { uz: 'Shu kvartirani bron qilish', en: 'Book this apartment' },
  };

  // ---------- text built in app.js: key → { ru, uz, en }, a value may be a function ----------
  const ruNights = (n) => {
    const m10 = n % 10, m100 = n % 100;
    const w = m10 === 1 && m100 !== 11 ? 'ночь' : m10 >= 2 && m10 <= 4 && (m100 < 10 || m100 >= 20) ? 'ночи' : 'ночей';
    return `${n} ${w}`;
  };
  const DYN = {
    'menu.open': { ru: 'Меню', uz: 'Menyu', en: 'Menu' },
    'menu.close': { ru: 'Закрыть', uz: 'Yopish', en: 'Close' },
    nights: { ru: ruNights, uz: (n) => `${n} kecha`, en: (n) => `${n} ${n === 1 ? 'night' : 'nights'}` },
    cur: { ru: 'сум', uz: 'so‘m', en: 'UZS' },
    perNight: { ru: 'сум за сутки', uz: 'so‘m bir kecha uchun', en: 'UZS per night' },
    tour: { ru: (n) => `Видео-тур: ${n}`, uz: (n) => `Video sayohat: ${n}`, en: (n) => `Video tour: ${n}` },
    'note.finder': {
      ru: (d1, d2, ns) => `${d1} – ${d2}, ${ns}: обе квартиры рассчитаны на двоих. Свободна ли квартира на эти даты, подтвердим в Telegram.`,
      uz: (d1, d2, ns) => `${d1} – ${d2}, ${ns}: ikkala kvartira ham ikki kishiga mo‘ljallangan. Shu sanalarda bo‘sh ekanini Telegramda tasdiqlaymiz.`,
      en: (d1, d2, ns) => `${d1} – ${d2}, ${ns}: both apartments sleep two. We’ll confirm on Telegram that they’re free on these dates.`,
    },
    'total.empty': {
      ru: 'Выберите даты, и мы посчитаем сумму.',
      uz: 'Sanalarni tanlang, summani hisoblab beramiz.',
      en: 'Pick your dates and we’ll work out the total.',
    },
    'note.default': {
      ru: 'Откроется чат @brokapart с готовым текстом заявки.',
      uz: 'Tayyor ariza matni bilan @brokapart chati ochiladi.',
      en: 'A chat with @brokapart opens with your request already written.',
    },
    'err.phone': {
      ru: 'Проверьте телефон: нужно не меньше 9 цифр.',
      uz: 'Telefon raqamini tekshiring: kamida 9 ta raqam bo‘lishi kerak.',
      en: 'Check the phone number: it needs at least 9 digits.',
    },
    'err.fields': {
      ru: 'Заполните отмеченные поля, чтобы отправить заявку.',
      uz: 'Arizani yuborish uchun belgilangan maydonlarni to‘ldiring.',
      en: 'Fill in the highlighted fields to send your request.',
    },
    'ok.copied': {
      ru: 'Открыли чат @brokapart. Текст заявки уже скопирован: если он не вставился сам, вставьте и отправьте.',
      uz: '@brokapart chati ochildi. Ariza matni nusxalandi: agar o‘zi qo‘yilmagan bo‘lsa, joylashtiring va yuboring.',
      en: 'The chat with @brokapart is open. Your request is copied: if it didn’t paste itself, paste it and send.',
    },
    'ok.plain': {
      ru: 'Открыли чат @brokapart с текстом заявки. Осталось нажать «Отправить».',
      uz: '@brokapart chati ariza matni bilan ochildi. Endi «Yuborish» tugmasini bosing.',
      en: 'The chat with @brokapart is open with your request. Just tap Send.',
    },
    // the message the guest sends: in the guest's language, so the owner knows which language to answer in
    msg: {
      ru: (m) => [`Здравствуйте! Хочу забронировать квартиру «${m.flat}».`, `Заезд: ${m.a}, выезд: ${m.b} (${m.nights}).`, `Гостей: ${m.guests}.`, `Имя: ${m.name}, телефон: ${m.phone}.`, `Сумма по сайту: ${m.sum}.`],
      uz: (m) => [`Assalomu alaykum! «${m.flat}» kvartirasini bron qilmoqchiman.`, `Kelish: ${m.a}, ketish: ${m.b} (${m.nights}).`, `Mehmonlar: ${m.guests}.`, `Ism: ${m.name}, telefon: ${m.phone}.`, `Saytdagi summa: ${m.sum}.`],
      en: (m) => [`Hello! I’d like to book the ${m.flat} apartment.`, `Check-in: ${m.a}, check-out: ${m.b} (${m.nights}).`, `Guests: ${m.guests}.`, `Name: ${m.name}, phone: ${m.phone}.`, `Total on the website: ${m.sum}.`],
    },
    // photo captions in the "Photos and video" sheet
    'cap.d-living': { ru: 'Гостиная с кухней', uz: 'Oshxonali yashash xonasi', en: 'Living room and kitchen' },
    'cap.d-bed': { ru: 'Спальня', uz: 'Yotoqxona', en: 'Bedroom' },
    'cap.d-bath': { ru: 'Санузел', uz: 'Hammom', en: 'Bathroom' },
    'cap.d-view': { ru: 'Вид из окна', uz: 'Derazadan manzara', en: 'View from the window' },
    'cap.d-sunset': { ru: 'Закат из окна', uz: 'Derazadan quyosh botishi', en: 'Sunset from the window' },
    'cap.c-living': { ru: 'Гостиная', uz: 'Yashash xonasi', en: 'Living room' },
    'cap.c-bed': { ru: 'Спальня', uz: 'Yotoqxona', en: 'Bedroom' },
    'cap.c-bar': { ru: 'Барная стойка', uz: 'Bar peshtaxtasi', en: 'Bar counter' },
    'cap.c-console': { ru: 'Прихожая', uz: 'Dahliz', en: 'Entryway' },
    'cap.c-living-2': { ru: 'Гостиная и ТВ', uz: 'Yashash xonasi va televizor', en: 'Living room and TV' },
    'cap.c-bath': { ru: 'Душевая', uz: 'Dush', en: 'Shower' },
  };

  // ---------- engine ----------
  const els = Array.from(document.querySelectorAll('[data-i18n], [data-i18n-aria], [data-i18n-alt]'));
  const ru = new Map(els.map((el) => [el, { html: el.innerHTML, aria: el.getAttribute('aria-label'), alt: el.getAttribute('alt') }]));
  const meta = document.querySelector('meta[name="description"]');
  const ruMeta = { title: document.title, desc: meta ? meta.content : '' };
  const subs = [];
  let lang = 'ru';

  const pick = (key, fallback) => (lang === 'ru' || !S[key] || S[key][lang] == null ? fallback : S[key][lang]);
  const apply = () => {
    document.documentElement.lang = lang;
    for (const el of els) {
      const o = ru.get(el);
      if (el.dataset.i18n) el.innerHTML = pick(el.dataset.i18n, o.html);
      if (el.dataset.i18nAria) el.setAttribute('aria-label', pick(el.dataset.i18nAria, o.aria));
      if (el.dataset.i18nAlt) el.setAttribute('alt', pick(el.dataset.i18nAlt, o.alt));
    }
    document.title = pick('meta.title', ruMeta.title);
    if (meta) meta.content = pick('meta.desc', ruMeta.desc);
    document.querySelectorAll('[data-lang]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.lang === lang)));
  };

  const set = (next, remember = true) => {
    lang = LANGS.includes(next) ? next : 'ru';
    apply();
    if (remember) {
      try { localStorage.setItem(STORE, lang); } catch (_) { /* private mode */ }
      try {
        const u = new URL(location.href);
        if (lang === 'ru') u.searchParams.delete('lang'); else u.searchParams.set('lang', lang);
        history.replaceState(history.state, '', u);
      } catch (_) { /* file:// may refuse */ }
    }
    subs.forEach((fn) => fn(lang));
  };

  const t = (key, ...args) => {
    const e = DYN[key];
    if (!e) return key;
    const v = e[lang] ?? e.ru;
    return typeof v === 'function' ? v(...args) : v;
  };
  // 600 000 in Russian and Uzbek, 600,000 in English; the space never breaks
  const fmt = (n) => (lang === 'en' ? n.toLocaleString('en-US') : n.toLocaleString('ru-RU').replace(/\s/g, ' '));

  document.addEventListener('click', (e) => {
    const b = e.target.closest('[data-lang]');
    if (b && b.dataset.lang !== lang) set(b.dataset.lang);
  });

  // first visit: ?lang= wins, then the last choice, then Russian
  let first = null;
  try { first = new URL(location.href).searchParams.get('lang'); } catch (_) { /* ignore */ }
  if (!LANGS.includes(first)) { try { first = localStorage.getItem(STORE); } catch (_) { first = null; } }
  if (LANGS.includes(first) && first !== 'ru') set(first, false); else apply();

  window.I18N = { get lang() { return lang; }, t, fmt, set, on: (fn) => subs.push(fn) };
})();
