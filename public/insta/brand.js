/* Brand data for the direct-automation emulator (insta/index.html).
   To reuse the emulator for another business: replace this file and ../tokens.css.
   index.html contains no brand strings; everything brand- or niche-specific lives here. */
window.BRAND = {
  name: 'PRESALE STUDIO',
  handle: 'presalestudio',
  initials: 'PS',
  category: 'Детейлинг',
  city: 'Ждановичи',
  address: 'Ждановичи, ул. Светлая 17',
  phone: '+375 33 911-70-71',
  phoneTel: '+375339117071',
  rating: '4.9 в Google',
  hours: { text: 'ежедневно 9:00–21:00', open: 9, close: 21 },
  masters: ['Александр Александрович', 'Павел'],
  masterOnDuty: 'Павел',
  currency: 'BYN',
  priceNote: 'Цены условные, для демо. Точную назовёт мастер после осмотра.',

  links: {
    booking: '../site/#book',   // online booking on the demo site
    bot: '../bot/',             // Telegram bot emulator (photo reports)
    back: '../'                 // back to the proposal
  },

  /* car classes = price columns */
  classes: [
    { t: 'Седан', short: 'Седан', keys: ['седан', 'хэтч', 'универс', 'легков', 'малень'] },
    { t: 'Кроссовер', short: 'Кросс.', keys: ['кросс', 'паркет', 'тигуан', 'rav'] },
    { t: 'Внедорожник', short: 'Внед.', keys: ['внедор', 'джип', 'suv', 'минивэн', 'бус', 'больш'] }
  ],

  /* services: prices per class, keywords for free-text matching (lowercase stems) */
  services: [
    { id: 'dry', name: 'Химчистка салона', short: 'Химчистка', keys: ['химчист', 'салон', 'сидень', 'потол'], p: [220, 260, 300], dur: '5–6 часов' },
    { id: 'polish', name: 'Полировка кузова', short: 'Полировка', keys: ['полиров', 'царапин', 'кузов'], p: [450, 520, 600], dur: '1–2 дня' },
    { id: 'ceramic', name: 'Керамика', short: 'Керамика', keys: ['керамик', 'покрыт', 'защит'], p: [900, 1050, 1200], dur: '2 дня' },
    { id: 'wash', name: 'Комплексная мойка', short: 'Мойка', keys: ['мойк', 'помыть', 'мыть', 'помой'], p: [45, 55, 65], dur: '~1,5 часа' },
    { id: 'presale', name: 'Предпродажная подготовка', short: 'Предпродажа', keys: ['предпрод', 'продаж', 'продаю'], p: [290, 340, 390], dur: '1 день' }
  ],

  /* booking slots */
  times: ['09:00', '10:30', '12:00', '13:30', '15:00', '16:30', '18:00'],

  /* quick replies offered before the first message (first one = typical DM) */
  quick: ['Сколько стоит химчистка?', 'Записаться', 'Где вы находитесь?', 'Фото работ'],

  /* "Фото работ" carousel */
  works: [
    { src: '../img/interior-dirty.jpg', tag: 'ДО', cap: 'Коврик при приёмке: песок и грязь' },
    { src: '../img/mat-clean.jpg', tag: 'ПОСЛЕ', cap: 'Тот же коврик после химчистки' },
    { src: '../img/hero-polish.jpg', cap: 'Полировка кузова' },
    { src: '../img/headlight.jpg', cap: 'Полировка фар' }
  ],

  /* story the client replies to */
  story: {
    img: '../img/hero-polish.jpg',
    text: 'Полировка кузова · есть окна на этой неделе',
    service: 'polish',
    reply: 'А на кроссовер сколько будет?',
    cls: 1
  },

  /* post the client comments under */
  post: {
    img: '../img/interior-clean.jpg',
    caption: 'Химчистка салона за один день. Перед выдачей присылаем фотоотчёт: пороги, коврики, под сиденьями.',
    likes: 128,
    comments: [{ u: 'alex.by', t: 'Огонь, салон как новый' }],
    comment: 'цена?',
    service: 'dry'
  },

  /* the demo visitor writing to the studio at night */
  demo: {
    start: '23:47',
    client: { name: 'Марина', handle: 'marina.drive', initials: 'М', phone: '+375 29 615-48-20' }
  },

  /* leads that already came in tonight (shown in the master view) */
  leads: [
    { name: 'Дмитрий', handle: 'dima.tiguan', initials: 'Д', src: 'story', time: '23:05', svc: 'polish', cls: 1, day: 2, at: '12:00',
      phone: '+375 29 703-11-58', status: 'new', quote: 'Сколько стоит такая полировка?' },
    { name: 'Ольга', handle: 'olga.mnsk', initials: 'О', src: 'comment', time: '22:16', svc: 'dry', cls: 0,
      status: 'new', quote: 'цена?', note: 'Получила прайс в директ, пока без записи' },
    { name: 'Сергей', handle: 'serg_x5', initials: 'С', src: 'direct', time: '21:34', svc: 'ceramic', cls: 2, day: 1, at: '09:00',
      phone: '+375 44 582-90-17', status: 'ok', quote: 'Есть окно на керамику на завтра?' },
    { name: 'Игорь', handle: 'igor.passat', initials: 'И', src: 'direct', time: '21:08', svc: 'wash', cls: 0, day: 1, at: '18:00',
      phone: '+375 33 240-66-91', status: 'no', quote: 'Помоете завтра вечером?', note: 'Клиент отменил: уехал в командировку' }
  ]
};
