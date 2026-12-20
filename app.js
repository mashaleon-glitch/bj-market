/* ===== Данные ===== */
const CATS = [
  { id: 'veg', name: 'Овощи, фрукты, ягоды', icon: '🥦', color: '#e8f7e4' },
  { id: 'milk', name: 'Молочное и яйца', icon: '🥛', color: '#eef4ff' },
  { id: 'meat', name: 'Мясо и птица', icon: '🥩', color: '#fdecec' },
  { id: 'fish', name: 'Рыба и морепродукты', icon: '🐟', color: '#e6f6fb' },
  { id: 'bread', name: 'Хлеб и выпечка', icon: '🥖', color: '#fbf1e2' },
  { id: 'grocery', name: 'Бакалея', icon: '🍝', color: '#fff7dc' },
  { id: 'drinks', name: 'Напитки', icon: '🧃', color: '#f2ecff' },
  { id: 'sweets', name: 'Сладости и снеки', icon: '🍫', color: '#fdeef6' },
  { id: 'frozen', name: 'Заморозка', icon: '🧊', color: '#eaf3fb' },
  { id: 'home', name: 'Для дома', icon: '🧴', color: '#eef1f4' },
];

// [id, cat, name, emoji, price, unit, step, oldPrice, tags, country]
const RAW = [
  ['p1','veg','Помидоры розовые','🍅',1290,'кг',0.5,1490,['new'],'Узбекистан'],
  ['p2','veg','Огурцы гладкие','🥒',890,'кг',0.5,0,[],'Казахстан'],
  ['p3','veg','Картофель молодой','🥔',290,'кг',1,0,[],'Казахстан'],
  ['p4','veg','Морковь мытая','🥕',260,'кг',0.5,320,[],'Казахстан'],
  ['p5','veg','Лук репчатый','🧅',190,'кг',0.5,0,[],'Казахстан'],
  ['p6','veg','Бананы','🍌',790,'кг',0.5,0,['hit'],'Эквадор'],
  ['p7','veg','Яблоки Апорт','🍎',990,'кг',0.5,1190,['hit'],'Казахстан'],
  ['p8','veg','Арбуз','🍉',350,'кг',1,0,[],'Казахстан'],
  ['p9','veg','Авокадо Хасс','🥑',590,'шт',1,0,['new'],'Перу'],
  ['p10','veg','Клубника','🍓',2990,'уп 500 г',1,3490,[],'Турция'],
  ['p11','veg','Лимоны','🍋',1190,'кг',0.5,0,[],'Турция'],
  ['p12','veg','Виноград кишмиш','🍇',1890,'кг',0.5,0,[],'Узбекистан'],
  ['p13','veg','Перец болгарский','🫑',1590,'кг',0.5,0,[],'Казахстан'],
  ['p14','veg','Брокколи','🥦',1690,'кг',0.5,1990,[],'Казахстан'],
  ['m1','milk','Молоко 3,2%, 1 л','🥛',620,'шт',1,0,['hit'],'Казахстан'],
  ['m2','milk','Кефир 2,5%, 900 мл','🥛',590,'шт',1,0,[],'Казахстан'],
  ['m3','milk','Творог 9%, 350 г','🧀',990,'шт',1,1150,[],'Казахстан'],
  ['m4','milk','Сыр Российский','🧀',4590,'кг',0.25,0,[],'Казахстан'],
  ['m5','milk','Яйца куриные С1, 10 шт','🥚',890,'шт',1,990,['hit'],'Казахстан'],
  ['m6','milk','Масло сливочное 82%, 200 г','🧈',1490,'шт',1,0,[],'Казахстан'],
  ['m7','milk','Сметана 20%, 400 г','🥣',790,'шт',1,0,[],'Казахстан'],
  ['m8','milk','Йогурт клубничный, 290 г','🍓',450,'шт',1,0,['new'],'Казахстан'],
  ['m9','milk','Айран 1%, 1 л','🥛',480,'шт',1,0,[],'Казахстан'],
  ['me1','meat','Говядина вырезка','🥩',5990,'кг',0.5,6490,[],'Казахстан'],
  ['me2','meat','Куриное филе','🍗',2490,'кг',0.5,0,['hit'],'Казахстан'],
  ['me3','meat','Фарш говяжий','🥩',3490,'кг',0.5,0,[],'Казахстан'],
  ['me4','meat','Баранина на кости','🍖',4490,'кг',0.5,0,[],'Казахстан'],
  ['me5','meat','Казы','🌭',8990,'кг',0.25,9990,[],'Казахстан'],
  ['me6','meat','Куриные крылья','🍗',1790,'кг',0.5,0,[],'Казахстан'],
  ['me7','meat','Колбаса докторская','🌭',3290,'кг',0.25,0,[],'Казахстан'],
  ['f1','fish','Сёмга филе охлаждённое','🐟',11990,'кг',0.25,12990,['new'],'Норвегия'],
  ['f2','fish','Креветки королевские, 1 кг','🦐',7990,'шт',1,0,[],'Вьетнам'],
  ['f3','fish','Судак тушка','🐟',3290,'кг',0.5,0,[],'Казахстан'],
  ['f4','fish','Сельдь слабосолёная','🐟',1890,'кг',0.5,0,[],'Казахстан'],
  ['b1','bread','Батон нарезной','🍞',290,'шт',1,0,['hit'],'Казахстан'],
  ['b2','bread','Хлеб бородинский','🍞',390,'шт',1,0,[],'Казахстан'],
  ['b3','bread','Багет французский','🥖',450,'шт',1,0,[],'Казахстан'],
  ['b4','bread','Круассан сливочный','🥐',490,'шт',1,590,['new'],'Казахстан'],
  ['b5','bread','Лепёшка тандырная','🫓',250,'шт',1,0,[],'Казахстан'],
  ['b6','bread','Баурсаки, 500 г','🍩',990,'шт',1,0,[],'Казахстан'],
  ['g1','grocery','Рис девзира, 1 кг','🍚',1290,'шт',1,0,[],'Узбекистан'],
  ['g2','grocery','Гречка, 900 г','🌾',790,'шт',1,890,[],'Казахстан'],
  ['g3','grocery','Спагетти, 450 г','🍝',590,'шт',1,0,['hit'],'Италия'],
  ['g4','grocery','Масло подсолнечное, 1 л','🌻',990,'шт',1,0,[],'Казахстан'],
  ['g5','grocery','Мука пшеничная в/с, 2 кг','🌾',890,'шт',1,0,[],'Казахстан'],
  ['g6','grocery','Сахар, 1 кг','🧂',540,'шт',1,0,[],'Казахстан'],
  ['g7','grocery','Чай чёрный, 100 пак.','🍵',1990,'шт',1,2290,[],'Кения'],
  ['g8','grocery','Кофе молотый, 250 г','☕',3490,'шт',1,0,['new'],'Бразилия'],
  ['d1','drinks','Вода питьевая, 5 л','💧',590,'шт',1,0,['hit'],'Казахстан'],
  ['d2','drinks','Сок апельсиновый, 1 л','🧃',890,'шт',1,990,[],'Казахстан'],
  ['d3','drinks','Минеральная вода, 1 л','💧',390,'шт',1,0,[],'Казахстан'],
  ['d4','drinks','Морс клюквенный, 1 л','🧃',790,'шт',1,0,['new'],'Казахстан'],
  ['d5','drinks','Кола, 1,5 л','🥤',690,'шт',1,0,[],'Казахстан'],
  ['s1','sweets','Шоколад молочный, 100 г','🍫',690,'шт',1,790,['hit'],'Казахстан'],
  ['s2','sweets','Печенье овсяное, 300 г','🍪',590,'шт',1,0,[],'Казахстан'],
  ['s3','sweets','Чипсы с солью, 140 г','🍟',790,'шт',1,0,[],'Казахстан'],
  ['s4','sweets','Мёд горный, 500 г','🍯',2990,'шт',1,0,['new'],'Казахстан'],
  ['s5','sweets','Орехи грецкие, 200 г','🌰',1490,'шт',1,1690,[],'Казахстан'],
  ['s6','sweets','Мороженое пломбир, 80 г','🍦',350,'шт',1,0,[],'Казахстан'],
  ['z1','frozen','Пельмени домашние, 800 г','🥟',2190,'шт',1,2490,['hit'],'Казахстан'],
  ['z2','frozen','Манты, 1 кг','🥟',2890,'шт',1,0,[],'Казахстан'],
  ['z3','frozen','Овощная смесь, 400 г','🥗',890,'шт',1,0,[],'Польша'],
  ['z4','frozen','Пицца Маргарита','🍕',1990,'шт',1,0,['new'],'Казахстан'],
  ['h1','home','Средство для посуды, 500 мл','🧴',790,'шт',1,0,[],'Россия'],
  ['h2','home','Туалетная бумага, 8 рул.','🧻',1690,'шт',1,1990,['hit'],'Казахстан'],
  ['h3','home','Стиральный порошок, 3 кг','🧺',3990,'шт',1,0,[],'Россия'],
  ['h4','home','Губки для посуды, 5 шт','🧽',490,'шт',1,0,[],'Китай'],
  ['h5','home','Мешки для мусора, 30 шт','🗑️',590,'шт',1,0,[],'Казахстан'],
];

const DESCR = {
  veg: 'Свежий урожай, отобранный вручную. Храните в прохладном месте.',
  milk: 'Натуральный продукт от проверенных фермерских хозяйств. Хранить при +2…+6 °C.',
  meat: 'Охлаждённое мясо, поставка каждое утро. Хранить при 0…+4 °C.',
  fish: 'Свежая рыба и морепродукты. Хранить при -2…+2 °C.',
  bread: 'Выпечка из пекарни-партнёра, испечено сегодня.',
  grocery: 'Продукт длительного хранения. Хранить в сухом месте.',
  drinks: 'Подавать охлаждённым.',
  sweets: 'Идеально к чаю. Хранить при комнатной температуре.',
  frozen: 'Хранить при -18 °C. Повторная заморозка не допускается.',
  home: 'Товары для дома и уборки.',
};

const PRODUCTS = RAW.map(([id, cat, name, emoji, price, unit, step, old, tags, country]) => ({
  id, cat, name, emoji, price, unit, step, old, tags, country,
  descr: DESCR[cat],
  kcal: ['home'].includes(cat) ? null : Math.round(40 + (price % 37) * 9),
}));
const byId = Object.fromEntries(PRODUCTS.map(p => [p.id, p]));

const MIN_ORDER = 5000;
const FREE_DELIVERY = 15000;
const DELIVERY_FEE = 990;
const PROMOS = { BJ10: 0.10, FIRST: 0.15 };

/* ===== Состояние ===== */
const store = {
  get(k, d) { try { return JSON.parse(localStorage.getItem('bj_' + k)) ?? d; } catch { return d; } },
  set(k, v) { localStorage.setItem('bj_' + k, JSON.stringify(v)); },
};
const state = {
  cart: store.get('cart', {}),       // id -> qty
  fav: store.get('fav', []),
  orders: store.get('orders', []),
  city: store.get('city', 'Алматы'),
  promo: null,
};
const save = () => { store.set('cart', state.cart); store.set('fav', state.fav); store.set('orders', state.orders); store.set('city', state.city); };

/* ===== Утилиты ===== */
const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const tg = n => Math.round(n).toLocaleString('ru-RU').replace(/,/g, ' ') + ' ₸';
const isWeight = p => p.unit === 'кг';
const fmtQty = (p, q) => isWeight(p) ? (q < 1 ? Math.round(q * 1000) + ' г' : (+q.toFixed(2)).toString().replace('.', ',') + ' кг') : q + ' шт';
const perUnit = p => isWeight(p) ? '/кг' : (p.unit === 'шт' ? '' : ' / ' + p.unit);

function cartLines() {
  return Object.entries(state.cart).filter(([id, q]) => byId[id] && q > 0).map(([id, q]) => ({ p: byId[id], q, sum: byId[id].price * q }));
}
function totals() {
  const lines = cartLines();
  const goods = lines.reduce((s, l) => s + l.sum, 0);
  const saved = lines.reduce((s, l) => s + (l.p.old ? (l.p.old - l.p.price) * l.q : 0), 0);
  const discount = state.promo ? Math.round(goods * PROMOS[state.promo]) : 0;
  const delivery = goods === 0 || goods >= FREE_DELIVERY ? 0 : DELIVERY_FEE;
  return { lines, goods, saved, discount, delivery, total: goods - discount + delivery, count: lines.length };
}

function setQty(id, q) {
  const p = byId[id];
  q = Math.max(0, Math.round(q / p.step) * p.step);
  q = +q.toFixed(2);
  if (q <= 0) delete state.cart[id]; else state.cart[id] = q;
  save(); refresh();
}
const inc = id => setQty(id, (state.cart[id] || 0) + byId[id].step);
const dec = id => setQty(id, (state.cart[id] || 0) - byId[id].step);
function toggleFav(id) {
  state.fav = state.fav.includes(id) ? state.fav.filter(x => x !== id) : [...state.fav, id];
  save(); refresh();
}

let toastT;
function toast(msg) {
  const t = $('#toast'); t.textContent = msg; t.classList.add('show');
  clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('show'), 2000);
}

/* ===== Компоненты ===== */
function qtyCtrl(p, big) {
  const q = state.cart[p.id] || 0;
  if (!q) return `<button class="btn add ${big ? 'big' : ''}" data-act="inc" data-id="${p.id}">В корзину</button>`;
  return `<div class="qty ${big ? 'big' : ''}">
    <button data-act="dec" data-id="${p.id}" aria-label="Меньше">−</button>
    <span>${fmtQty(p, q)}</span>
    <button data-act="inc" data-id="${p.id}" aria-label="Больше">+</button></div>`;
}
function badges(p) {
  let b = '';
  if (p.old) b += `<span class="badge sale">−${Math.round((1 - p.price / p.old) * 100)}%</span>`;
  if (p.tags.includes('hit')) b += `<span class="badge hit">Хит</span>`;
  if (p.tags.includes('new')) b += `<span class="badge new">Новинка</span>`;
  return b;
}
function card(p) {
  const fav = state.fav.includes(p.id);
  return `<div class="card" data-open="${p.id}">
    <div class="pic" style="background:${CATS.find(c => c.id === p.cat).color}">
      <span class="emoji">${p.emoji}</span>
      <div class="badges">${badges(p)}</div>
      <button class="fav ${fav ? 'on' : ''}" data-act="fav" data-id="${p.id}" aria-label="В избранное">${fav ? '♥' : '♡'}</button>
    </div>
    <div class="price"><b>${tg(p.price)}</b><small>${perUnit(p)}</small>${p.old ? `<s>${tg(p.old)}</s>` : ''}</div>
    <div class="name">${esc(p.name)}</div>
    <div class="ctrl">${qtyCtrl(p)}</div>
  </div>`;
}
const grid = list => list.length ? `<div class="grid">${list.map(card).join('')}</div>` : `<div class="empty">Ничего не найдено 🤷</div>`;

/* ===== Страницы ===== */
function pageHome() {
  const sale = PRODUCTS.filter(p => p.old);
  const hits = PRODUCTS.filter(p => p.tags.includes('hit'));
  const news = PRODUCTS.filter(p => p.tags.includes('new'));
  return `
  <section class="hero">
    <div class="slide s1"><div><h1>Продукты домой<br>за 2 часа</h1><p>Свежие овощи, фермерское мясо и молочка. Доставка бесплатно от ${tg(FREE_DELIVERY)}</p><a class="btn white" href="#/cat/veg">Перейти в каталог</a></div><span>🧺</span></div>
    <div class="slide s2"><div><h2>−15% на первый заказ</h2><p>Промокод <b>FIRST</b></p></div><span>🎁</span></div>
    <div class="slide s3"><div><h2>Скидки недели</h2><p>${sale.length} товаров по акции</p><a class="btn white" href="#/sale">Смотреть</a></div><span>🏷️</span></div>
  </section>
  <section><h2 class="h">Каталог</h2>
    <div class="cats">${CATS.map(c => `<a class="cat" href="#/cat/${c.id}" style="background:${c.color}"><span>${c.name}</span><i>${c.icon}</i></a>`).join('')}</div>
  </section>
  <section><div class="row-h"><h2 class="h">🔥 Скидки</h2><a href="#/sale">Все</a></div>${grid(sale.slice(0, 10))}</section>
  <section><h2 class="h">⭐ Хиты продаж</h2>${grid(hits.slice(0, 10))}</section>
  <section><h2 class="h">✨ Новинки</h2>${grid(news.slice(0, 10))}</section>`;
}

let sortBy = 'pop';
function sorted(list) {
  const l = [...list];
  if (sortBy === 'asc') l.sort((a, b) => a.price - b.price);
  if (sortBy === 'desc') l.sort((a, b) => b.price - a.price);
  if (sortBy === 'sale') l.sort((a, b) => (b.old ? 1 - b.price / b.old : 0) - (a.old ? 1 - a.price / a.old : 0));
  return l;
}
function listPage(title, list, crumbs = '') {
  return `<div class="crumbs"><a href="#/">Главная</a> / ${crumbs || esc(title)}</div>
  <div class="row-h"><h1 class="h">${esc(title)} <small>${list.length}</small></h1>
    <select id="sort" aria-label="Сортировка">
      <option value="pop" ${sortBy === 'pop' ? 'selected' : ''}>По популярности</option>
      <option value="asc" ${sortBy === 'asc' ? 'selected' : ''}>Сначала дешевле</option>
      <option value="desc" ${sortBy === 'desc' ? 'selected' : ''}>Сначала дороже</option>
      <option value="sale" ${sortBy === 'sale' ? 'selected' : ''}>По размеру скидки</option>
    </select></div>
  ${grid(sorted(list))}`;
}
const pageCat = id => { const c = CATS.find(c => c.id === id); return c ? listPage(c.name, PRODUCTS.filter(p => p.cat === id)) : page404(); };
const pageSale = () => listPage('Скидки', PRODUCTS.filter(p => p.old));
const pageFav = () => listPage('Избранное', PRODUCTS.filter(p => state.fav.includes(p.id)));
function pageSearch(q) {
  const s = q.toLowerCase().trim();
  return listPage(`Поиск: «${q}»`, PRODUCTS.filter(p => p.name.toLowerCase().includes(s) || CATS.find(c => c.id === p.cat).name.toLowerCase().includes(s)));
}

function slots() {
  const out = [];
  const now = new Date();
  for (let d = 0; d < 3; d++) {
    const day = new Date(now); day.setDate(now.getDate() + d);
    const label = d === 0 ? 'Сегодня' : d === 1 ? 'Завтра' : day.toLocaleDateString('ru-RU', { weekday: 'short', day: 'numeric', month: 'short' });
    const times = [];
    for (let h = 9; h <= 21; h += 2) if (d > 0 || h > now.getHours() + 1) times.push(`${h}:00–${h + 2}:00`);
    if (times.length) out.push({ label, date: day.toISOString().slice(0, 10), times });
  }
  return out;
}

function pageCheckout() {
  const t = totals();
  if (!t.count) return `<div class="empty big">Корзина пуста<br><a class="btn" href="#/">За покупками</a></div>`;
  const sl = slots();
  return `<div class="crumbs"><a href="#/">Главная</a> / Оформление заказа</div>
  <h1 class="h">Оформление заказа</h1>
  <form id="checkout" class="checkout" novalidate>
    <div class="col">
      <fieldset><legend>1. Адрес доставки</legend>
        <label>Город<select name="city"><option ${state.city === 'Алматы' ? 'selected' : ''}>Алматы</option><option ${state.city === 'Астана' ? 'selected' : ''}>Астана</option><option ${state.city === 'Шымкент' ? 'selected' : ''}>Шымкент</option></select></label>
        <label>Улица и дом<input name="address" required placeholder="пр. Абая, 10"></label>
        <div class="two"><label>Квартира / офис<input name="flat" placeholder="12"></label><label>Подъезд, этаж<input name="entrance" placeholder="2, этаж 5"></label></div>
      </fieldset>
      <fieldset><legend>2. Получатель</legend>
        <div class="two"><label>Имя<input name="name" required placeholder="Айгерим"></label>
        <label>Телефон<input name="phone" required type="tel" placeholder="+7 (7__) ___-__-__"></label></div>
      </fieldset>
      <fieldset><legend>3. Время доставки</legend>
        <div class="days">${sl.map((d, i) => `<button type="button" class="day ${i === 0 ? 'on' : ''}" data-day="${i}">${d.label}</button>`).join('')}</div>
        ${sl.map((d, i) => `<div class="times" data-times="${i}" ${i ? 'hidden' : ''}>${d.times.map((tm, j) => `<label class="slot"><input type="radio" name="slot" value="${d.label}, ${tm}" ${i === 0 && j === 0 ? 'checked' : ''}><span>${tm}</span></label>`).join('')}</div>`).join('')}
      </fieldset>
      <fieldset><legend>4. Оплата</legend>
        <label class="radio"><input type="radio" name="pay" value="Картой онлайн" checked> 💳 Картой онлайн</label>
        <label class="radio"><input type="radio" name="pay" value="Kaspi QR при получении"> 📱 Kaspi QR при получении</label>
        <label class="radio"><input type="radio" name="pay" value="Наличными курьеру"> 💵 Наличными курьеру</label>
        <label>Комментарий курьеру<textarea name="comment" rows="2" placeholder="Позвонить за 10 минут"></textarea></label>
      </fieldset>
    </div>
    <aside class="summary">${summaryHtml(t, true)}</aside>
  </form>`;
}

function summaryHtml(t, checkout) {
  const left = MIN_ORDER - t.goods;
  return `<h3>Ваш заказ</h3>
    <div class="sline"><span>Товары (${t.count})</span><span>${tg(t.goods)}</span></div>
    ${t.saved ? `<div class="sline green"><span>Экономия по акциям</span><span>−${tg(t.saved)}</span></div>` : ''}
    ${t.discount ? `<div class="sline green"><span>Промокод ${state.promo}</span><span>−${tg(t.discount)}</span></div>` : ''}
    <div class="sline"><span>Доставка</span><span>${t.delivery ? tg(t.delivery) : 'бесплатно'}</span></div>
    ${t.goods < FREE_DELIVERY ? `<div class="progress"><div style="width:${Math.min(100, t.goods / FREE_DELIVERY * 100)}%"></div></div><p class="hint">До бесплатной доставки ${tg(FREE_DELIVERY - t.goods)}</p>` : ''}
    <div class="promo"><input class="promo-in" placeholder="Промокод" value="${state.promo || ''}"><button type="button" class="btn ghost" data-act="promo">Применить</button></div>
    <div class="sline total"><span>Итого</span><span>${tg(t.total)}</span></div>
    ${left > 0 ? `<p class="warn">Минимальная сумма заказа ${tg(MIN_ORDER)}. Добавьте товаров ещё на ${tg(left)}</p>` : ''}
    ${checkout ? `<button class="btn big wide" type="submit" ${left > 0 ? 'disabled' : ''}>Оформить заказ</button>`
               : `<a class="btn big wide ${left > 0 ? 'disabled' : ''}" href="#/checkout" data-act="close">Перейти к оформлению</a>`}`;
}

function pageOrders() {
  if (!state.orders.length) return `<div class="empty big">Заказов пока нет<br><a class="btn" href="#/">За покупками</a></div>`;
  return `<div class="crumbs"><a href="#/">Главная</a> / Мои заказы</div><h1 class="h">Мои заказы</h1>
  ${state.orders.map(o => `<div class="order">
    <div class="row-h"><b>Заказ №${o.id}</b><span class="status">${o.status}</span></div>
    <p>${esc(o.slot)} · ${esc(o.city)}, ${esc(o.address)}</p>
    <p class="emojis">${o.items.map(i => byId[i.id]?.emoji || '').join(' ')}</p>
    <div class="row-h"><span>${o.items.length} товаров · ${esc(o.pay)}</span><b>${tg(o.total)}</b></div>
    <button class="btn ghost" data-act="repeat" data-order="${o.id}">Повторить заказ</button>
  </div>`).join('')}`;
}
function pageSuccess(id) {
  const o = state.orders.find(o => String(o.id) === id);
  if (!o) return page404();
  return `<div class="success"><div class="big-emoji">🎉</div><h1>Заказ №${o.id} оформлен!</h1>
  <p>Привезём ${esc(o.slot.toLowerCase())} по адресу ${esc(o.city)}, ${esc(o.address)}.</p>
  <p>Сумма: <b>${tg(o.total)}</b> · ${esc(o.pay)}</p>
  <div class="steps"><div class="on">Принят</div><div>Собираем</div><div>В пути</div><div>Доставлен</div></div>
  <a class="btn" href="#/orders">Мои заказы</a> <a class="btn ghost" href="#/">На главную</a></div>`;
}
const page404 = () => `<div class="empty big">Страница не найдена<br><a class="btn" href="#/">На главную</a></div>`;

/* ===== Модалки ===== */
function openProduct(id) {
  const p = byId[id]; if (!p) return;
  const c = CATS.find(c => c.id === p.cat);
  $('#modal-body').innerHTML = `<div class="pmodal">
    <div class="pic" style="background:${c.color}"><span class="emoji">${p.emoji}</span><div class="badges">${badges(p)}</div></div>
    <div class="info">
      <a class="cat-link" href="#/cat/${c.id}" data-act="close">${c.name}</a>
      <h2>${esc(p.name)}</h2>
      <div class="price big"><b>${tg(p.price)}</b><small>${perUnit(p)}</small>${p.old ? `<s>${tg(p.old)}</s>` : ''}</div>
      <div class="ctrl" data-pid="${p.id}">${qtyCtrl(p, true)}</div>
      ${isWeight(p) ? `<p class="hint">Весовой товар: итоговая сумма может немного отличаться после взвешивания</p>` : ''}
      <h4>Описание</h4><p>${p.descr}</p>
      <table><tr><td>Страна</td><td>${p.country}</td></tr>
      ${p.kcal ? `<tr><td>Энерг. ценность</td><td>${p.kcal} ккал / 100 г</td></tr>` : ''}
      <tr><td>Единица</td><td>${p.unit}</td></tr></table>
    </div></div>`;
  $('#modal').hidden = false;
  document.body.classList.add('lock');
}
const closeModal = () => { $('#modal').hidden = true; document.body.classList.remove('lock'); };

function renderCart() {
  const t = totals();
  $('#drawer-body').innerHTML = !t.count
    ? `<div class="empty">В корзине пока пусто 🛒<br><small>Добавьте товары из каталога</small></div>`
    : `<div class="lines">${t.lines.map(({ p, q, sum }) => `
      <div class="line"><span class="lemoji">${p.emoji}</span>
        <div class="lname">${esc(p.name)}<small>${tg(p.price)}${perUnit(p)}</small></div>
        <div class="qty sm"><button data-act="dec" data-id="${p.id}">−</button><span>${fmtQty(p, q)}</span><button data-act="inc" data-id="${p.id}">+</button></div>
        <b class="lsum">${tg(sum)}</b></div>`).join('')}
      <button class="link" data-act="clear">Очистить корзину</button></div>
      <div class="summary">${summaryHtml(t, false)}</div>`;
}
function openCart() { renderCart(); $('#drawer').hidden = false; document.body.classList.add('lock'); }
const closeCart = () => { $('#drawer').hidden = true; document.body.classList.remove('lock'); };

/* ===== Рендер ===== */
function route() {
  const h = decodeURIComponent(location.hash.slice(1) || '/');
  const [, a, b] = h.split('/');
  if (!a) return pageHome();
  if (a === 'cat') return pageCat(b);
  if (a === 'sale') return pageSale();
  if (a === 'fav') return pageFav();
  if (a === 'search') return pageSearch(b || '');
  if (a === 'checkout') return pageCheckout();
  if (a === 'orders') return pageOrders();
  if (a === 'success') return pageSuccess(b);
  return page404();
}
function renderHeader() {
  const t = totals();
  $('#cart-sum').textContent = t.count ? tg(t.total - t.delivery) : 'Корзина';
  $('#cart-count').textContent = t.count; $('#cart-count').hidden = !t.count;
  $('#mcart-count').textContent = t.count; $('#mcart-count').hidden = !t.count;
  $('#fav-count').textContent = state.fav.length; $('#fav-count').hidden = !state.fav.length;
  $('#city').value = state.city;
  const h = location.hash;
  document.querySelectorAll('.side a, .bottom a').forEach(a => a.classList.toggle('on', a.getAttribute('href') === h || (h === '' && a.getAttribute('href') === '#/')));
}
function render() {
  $('#main').innerHTML = route();
  renderHeader();
}
// Частичное обновление без потери скролла
function refresh() {
  document.querySelectorAll('.card').forEach(el => {
    const p = byId[el.dataset.open];
    el.querySelector('.ctrl').innerHTML = qtyCtrl(p);
    const f = el.querySelector('.fav'); const on = state.fav.includes(p.id);
    f.classList.toggle('on', on); f.textContent = on ? '♥' : '♡';
  });
  const mc = document.querySelector('#modal .ctrl[data-pid]');
  if (mc) mc.innerHTML = qtyCtrl(byId[mc.dataset.pid], true);
  if (!$('#drawer').hidden) renderCart();
  if (location.hash.startsWith('#/checkout')) { const s = document.querySelector('.checkout .summary'); if (s) s.innerHTML = summaryHtml(totals(), true); if (!totals().count) render(); }
  if (location.hash === '#/fav') render();
  renderHeader();
}

/* ===== События ===== */
document.addEventListener('click', e => {
  const act = e.target.closest('[data-act]');
  if (act) {
    const { act: a, id } = act.dataset;
    if (a === 'inc') { e.stopPropagation(); const was = state.cart[id]; inc(id); if (!was) toast(`«${byId[id].name}» в корзине`); return; }
    if (a === 'dec') { e.stopPropagation(); dec(id); return; }
    if (a === 'fav') { e.stopPropagation(); toggleFav(id); return; }
    if (a === 'close') { closeModal(); closeCart(); if (act.classList.contains('disabled')) e.preventDefault(); return; }
    if (a === 'clear') { state.cart = {}; save(); refresh(); return; }
    if (a === 'promo') {
      const code = act.parentElement.querySelector('input').value.trim().toUpperCase();
      if (!code) { state.promo = null; refresh(); return; }
      if (PROMOS[code]) { state.promo = code; toast(`Промокод ${code} применён: −${PROMOS[code] * 100}%`); }
      else { state.promo = null; toast('Промокод не найден'); }
      refresh(); return;
    }
    if (a === 'repeat') {
      const o = state.orders.find(o => String(o.id) === act.dataset.order);
      o.items.forEach(i => { if (byId[i.id]) state.cart[i.id] = i.q; });
      save(); refresh(); openCart(); return;
    }
  }
  const day = e.target.closest('[data-day]');
  if (day) {
    document.querySelectorAll('.day').forEach(d => d.classList.toggle('on', d === day));
    document.querySelectorAll('[data-times]').forEach(t => { t.hidden = t.dataset.times !== day.dataset.day; });
    const first = document.querySelector(`[data-times="${day.dataset.day}"] input`); if (first) first.checked = true;
    return;
  }
  const open = e.target.closest('[data-open]');
  if (open) { openProduct(open.dataset.open); return; }
  if (e.target.closest('#cart-btn, #mcart-btn')) { e.preventDefault(); openCart(); return; }
  if (e.target.matches('.overlay') || e.target.closest('.x')) { closeModal(); closeCart(); }
});
document.addEventListener('keydown', e => { if (e.key === 'Escape') { closeModal(); closeCart(); } });
document.addEventListener('input', e => { if (e.target.classList.contains('err')) e.target.classList.remove('err'); });
document.addEventListener('change', e => {
  if (e.target.id === 'sort') { sortBy = e.target.value; render(); }
  if (e.target.id === 'city') { state.city = e.target.value; save(); toast(`Город: ${state.city}`); }
});
$('#search').addEventListener('submit', e => {
  e.preventDefault();
  const q = $('#q').value.trim();
  if (q) location.hash = '#/search/' + encodeURIComponent(q);
});
$('#q').addEventListener('input', e => {
  const s = e.target.value.toLowerCase().trim();
  const box = $('#suggest');
  if (s.length < 2) { box.hidden = true; return; }
  const res = PRODUCTS.filter(p => p.name.toLowerCase().includes(s)).slice(0, 6);
  box.innerHTML = res.length ? res.map(p => `<div class="sug" data-open="${p.id}"><span>${p.emoji}</span>${esc(p.name)}<b>${tg(p.price)}</b></div>`).join('') : '<div class="sug muted">Ничего не найдено</div>';
  box.hidden = false;
});
document.addEventListener('click', e => { if (!e.target.closest('#search')) $('#suggest').hidden = true; }, true);

document.addEventListener('submit', e => {
  if (e.target.id !== 'checkout') return;
  e.preventDefault();
  const f = e.target; const d = Object.fromEntries(new FormData(f));
  let ok = true;
  f.querySelectorAll('[required]').forEach(i => { const bad = !i.value.trim(); i.classList.toggle('err', bad); if (bad) ok = false; });
  const digits = (d.phone || '').replace(/\D/g, '');
  if (digits.length < 10) { f.phone.classList.add('err'); ok = false; }
  if (!ok) { toast('Заполните адрес, имя и телефон'); return; }
  const t = totals();
  if (t.goods < MIN_ORDER) return;
  const id = 100000 + Math.floor(Math.random() * 900000);
  state.orders.unshift({
    id, created: Date.now(), status: 'Принят', city: d.city, address: d.address + (d.flat ? ', кв. ' + d.flat : ''),
    name: d.name, phone: d.phone, slot: d.slot || 'Ближайшее время', pay: d.pay, comment: d.comment,
    items: t.lines.map(l => ({ id: l.p.id, q: l.q })), total: t.total,
  });
  state.cart = {}; state.promo = null; state.city = d.city; save();
  location.hash = '#/success/' + id;
});

window.addEventListener('hashchange', () => { closeModal(); closeCart(); render(); scrollTo(0, 0); });

/* Боковое меню категорий */
$('#side-cats').innerHTML = CATS.map(c => `<a href="#/cat/${c.id}"><i>${c.icon}</i>${c.name}</a>`).join('');
render();
