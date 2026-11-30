/* =========================================================
   THE WINE ROOM — mockup theme JS (v2)
   Shared header / mega menu / footer / cart / search / age gate
   + page modules (home, shop, collection, product, experiences).
   In Shopify these map to Dawn sections & snippets.
   ========================================================= */
(function () {
  'use strict';

  const IMG = (n) => `assets/img/${n}.jpg`;
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => Array.from(c.querySelectorAll(s));
  const money = (n) => 'R ' + Math.round(n).toLocaleString('en-ZA').replace(/[,  ]/g, ' ');
  const store = {
    get(k, d) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* storage unavailable */ } }
  };

  const LINKS = {
    whatsapp: 'https://chat.whatsapp.com/K4YyiPBtMH00wcnxkJLRa4',
    instagram: 'https://www.instagram.com/thewineroomsouth/',
    info: 'mailto:info@thewineroom.co.za',
    sales: 'mailto:sales@thewineroom.co.za',
    shop: 'mailto:shop@thewineroom.co.za'
  };
  const coll = (h) => `collection.html?c=${h}`;
  const prod = (id) => `product.html?p=${id}`;

  /* ---------- Icons ---------- */
  const I = {
    search: '<svg viewBox="0 0 24 24"><circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5L21 21"/></svg>',
    user: '<svg viewBox="0 0 24 24"><circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/></svg>',
    bag: '<svg viewBox="0 0 24 24"><path d="M5 8h14l-1 13H6L5 8z"/><path d="M9 8V6a3 3 0 016 0v2"/></svg>',
    heart: '<svg viewBox="0 0 24 24"><path d="M12 20s-7-4.4-7-10a4 4 0 017-2.6A4 4 0 0119 10c0 5.6-7 10-7 10z"/></svg>',
    menu: '<svg viewBox="0 0 24 24"><path d="M3 7h18M3 12h18M3 17h18"/></svg>',
    close: '<svg viewBox="0 0 24 24"><path d="M5 5l14 14M19 5L5 19"/></svg>',
    chevR: '<svg viewBox="0 0 24 24"><path d="M9 5l7 7-7 7"/></svg>',
    chevL: '<svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg>',
    chevD: '<svg viewBox="0 0 24 24"><path d="M5 9l7 7 7-7"/></svg>',
    plus: '<svg viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg>',
    play: '<svg viewBox="0 0 24 24"><path d="M7 4l13 8-13 8z"/></svg>',
    insta: '<svg viewBox="0 0 24 24"><rect x="3.5" y="3.5" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.3" cy="6.7" r=".6"/></svg>',
    wa: '<svg viewBox="0 0 24 24"><path d="M4 20l1.3-4A8 8 0 1112 20a8 8 0 01-4-1.1L4 20z"/><path d="M9 9.5c.3 2 2.2 4.2 4.8 5l1.2-1.3-1.7-.9-.8.8c-1-.5-1.9-1.4-2.3-2.4l.8-.8-.8-1.7L9 9.5z"/></svg>',
    mail: '<svg viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="14"/><path d="M3 6l9 7 9-7"/></svg>',
    pin: '<svg viewBox="0 0 24 24"><path d="M12 21s-6-5.4-6-11a6 6 0 0112 0c0 5.6-6 11-6 11z"/><circle cx="12" cy="10" r="2.2"/></svg>'
  };

  /* =========================================================
     DATA — placeholder catalogue (replaced by Shopify objects)
     ========================================================= */
  const PRODUCTS = [
    { id: 'coravin-timeless-three-plus', t: 'Coravin Timeless Three+ Preservation System', v: 'Coravin', p: 7195, c: ['appliances', 'preservation-and-dispensing'], imgs: ['products/coravin-timeless-three-plus'] },
    { id: 'riedel-sommelier-bordeaux-grand-cru', t: 'Riedel Sommelier Bordeaux Grand Cru', v: 'Riedel', p: 1495, c: ['accessories', 'wine-stemware'], imgs: ['products/riedel-sommelier-bordeaux-grand-cru'] },
    { id: 'latelier-oeno-motion', t: 'L’Atelier du Vin Oeno Motion Wood & Black Vertical Lever Corkscrew', v: 'L’Atelier du Vin', p: 3995, c: ['accessories', 'corkscrews-and-openers'], imgs: ['products/latelier-oeno-motion'] },
    { id: 'coravin-sparkling-stoppers', t: 'Coravin Sparkling Stoppers, 2 Pack', v: 'Coravin', p: 2249, c: ['appliances', 'preservation-and-dispensing', 'accessories', 'preservation-and-stoppers'], imgs: ['products/coravin-sparkling-stoppers'] },
    { id: 'riedel-extreme-champagne', t: 'Riedel Extreme Champagne', v: 'Riedel', p: 949, vars: [['Set of 2', 949], ['Set of 8', 3319]], c: ['accessories', 'wine-stemware'], imgs: ['products/riedel-extreme-champagne'] },
    { id: 'molly-miller-winepop', t: 'Molly Miller WinePop Electric Wine Opener', v: 'Molly Miller', p: 1299, c: ['accessories', 'corkscrews-and-openers'], imgs: ['products/molly-miller-winepop'] },
    { id: 'riedel-sommelier-chablis', t: 'Riedel Sommelier Chablis, Chardonnay', v: 'Riedel', p: 1295, c: ['accessories', 'wine-stemware'], imgs: ['products/riedel-sommelier-chablis'] },
    { id: 'coravin-aerator', t: 'Coravin Aerator', v: 'Coravin', p: 1600, c: ['accessories', 'pourers-and-aerators'], imgs: ['products/coravin-aerator'] },
    { id: 'zwiesel-vivid-senses-light', t: 'Zwiesel Glas Vivid Senses Light 363ml, 6 Glasses', v: 'Zwiesel Glas', p: 1199, c: ['accessories', 'wine-stemware'], imgs: ['products/zwiesel-vivid-senses-light'] },
    { id: 'latelier-verseur-feuille', t: 'L’Atelier du Vin Verseur Feuille Aerating Pourer', v: 'L’Atelier du Vin', p: 595, c: ['accessories', 'pourers-and-aerators'], imgs: ['products/latelier-verseur-feuille'] }
  ];
  // Price of a chosen variant (falls back to the base price)
  const unitPrice = (p, variant) => (p.vars && p.vars.find((v) => v[0] === variant) || [0, p.p])[1];
  const maxOf = (p) => (p.vars ? Math.max(...p.vars.map((v) => v[1])) : p.p);
  const byId = (id) => PRODUCTS.find((p) => p.id === id);

  const MENU = {
    shop: [
      { title: 'Appliances', handle: 'appliances', img: 'appliances2', links: [
        ['Wine fridges', 'wine-fridges', 'fridge'], ['Beverage fridges', 'beverage-fridges', 'appliances1'],
        ['Preservation & dispensing', 'preservation-and-dispensing', 'ph-1553361371'], ['Wine bottle coolers', 'wine-bottle-coolers', 'ph-1584916201218'],
        ['Glassware washers', 'glassware-washers', 'ph-1568213816046'], ['Ice machines', 'ice-machines', 'ph-1605270012917'],
        ['Cigar humidors', 'cigar-humidors', 'furniture'], ['Climate control', 'climate-control', 'climatecontrol4']
      ] },
      { title: 'Accessories', handle: 'accessories', img: 'accessories2', links: [
        ['Gift sets', 'gift-sets', 'accessories'], ['Wine stemware', 'wine-stemware', 'ph-1553361371'], ['Bar stemware', 'bar-stemware', 'ph-1605270012917'],
        ['Decanters', 'decanters', 'ph-1560148218'], ['Corkscrews & openers', 'corkscrews-and-openers', 'accessories1'],
        ['Preservation & stoppers', 'preservation-and-stoppers', 'accessories2'], ['Pourers & aerators', 'pourers-and-aerators', 'ph-1547595628'],
        ['Wine bags', 'wine-bags', 'ph-1586370434639'], ['Cleaning supplies', 'cleaning-supplies', 'ph-1568213816046'],
        ['Temperature & humidity monitors', 'temperature-and-humidity-monitors', 'climatecontrol1']
      ] },
      { title: 'Wine', handle: 'wine', soon: 'Arriving January', img: 'wine-experiences-2', links: [
        ['South African whites', 'wine', 'wine-experiences-4'], ['South African reds', 'wine', 'wine-experiences-5'],
        ['Méthode Cap Classique', 'wine', 'wine-experiences-3'], ['Fortified & Noble Late Harvest', 'wine', 'wine-experiences-19'],
        ['International wines', 'wine', 'wine-experiences-16']
      ] },
      { title: 'Wine displays', handle: 'wine-displays', soon: 'Arriving February', img: 'modular-1', links: [
        ['Wall-mounted', 'wine-displays', 'modular-1'], ['Floor-standing', 'wine-displays', 'modular3']
      ] },
      { title: 'Shop by brand', handle: 'brands', img: 'appliances2', links: [
        ['EuroCave', 'wine-fridges', 'appliances2'], ['Artevino', 'wine-fridges', 'appliances1'], ['Spiral Cellars', 'wine-fridges', 'gallery109'], ['Lumostone', 'accessories', 'wall']
      ] }
    ],
    cellars: [
      ['Custom wine cellars', 'custom1'], ['Modular wine displays', 'modular3'], ['Spiral cellars', 'gallery109'],
      ['Climate control', 'climatecontrol4'], ['Trade program', 'designer1'], ['Wine cellar gallery', 'gallery106']
    ],
    utility: [['Our brochures', '#'], ['Terms and conditions', '#'], ['My account', '#'], ['Contact us', '#']]
  };

  const COLLECTIONS = {
    'appliances': { title: 'Appliances', text: 'The Wine Room imports and retails a wide selection of wine fridges, preservation and dispensing systems, glassware washers, wine bottle coolers and climate control units.', banner: 'appliances1' },
    'wine-fridges': { title: 'Wine fridges', parent: 'appliances', text: 'From a compact under-counter cooler to a multi-zone cellar wall, every cabinet we sell holds wine at a constant temperature and humidity, away from light and vibration.', banner: 'appliances1',
      subs: [['All', 'wine-fridges'], ['Small', 'small-wine-fridges'], ['Medium', 'medium-wine-fridges'], ['Large', 'large-wine-fridges']] },
    'small-wine-fridges': { alias: 'wine-fridges' }, 'medium-wine-fridges': { alias: 'wine-fridges' }, 'large-wine-fridges': { alias: 'wine-fridges' },
    'accessories': { title: 'Accessories', text: 'Premium crystal stemware, decanters, imported wine accessories and wine gift sets, chosen by our team.', banner: 'accessories2' },
    'sale': { title: 'Promotions', text: 'A changing edit of appliances and accessories at special prices.', banner: 'wine-shop3' },
    'wine': { title: 'Wine', soon: 'Arriving January', text: 'Shop The Wine Room’s curated collection of South African stalwarts, hard-to-find vintages, limited releases and imported ranges. Our online cellar opens in January. Until then, our Constantia boutique is open six days a week.', img: 'wine-experiences-2',
      cats: 'Sauvignon Blanc, Chardonnay, Chenin Blanc, Pinotage, Pinot Noir, Cabernet Sauvignon, Syrah, Bordeaux-style blends, Méthode Cap Classique, Champagne, Noble Late Harvest and international wines.' },
    'wine-displays': { title: 'Wine displays', soon: 'Arriving February', text: 'Browse The Wine Room’s upmarket range of ready-to-install wine pegs and made-to-order wine racking for your wine cellar, kitchen or restaurant project. The full range arrives online in February.', img: 'modular-1',
      cats: 'Wall-mounted and floor-standing displays, wine pegs, wine hoops, wine cables and racking.' }
  };
  function findMenuTitle(handle) {
    for (const g of MENU.shop) { if (g.handle === handle) return g.title; for (const l of g.links) if (l[1] === handle) return l[0]; }
    return handle.replace(/-/g, ' ').replace(/^\w/, (m) => m.toUpperCase());
  }
  function findParent(handle) {
    for (const g of MENU.shop) { if (g.handle === 'brands') continue; for (const l of g.links) if (l[1] === handle) return g; }
    return null;
  }

  /* ---------- Trading hours (Constantia, SAST) ---------- */
  const HOURS = [null, [9, 17], [9, 17], [9, 17], [9, 17], [9, 18], [9, 16]]; // index 0 = Sunday
  const DAY = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  function capeNow() { return new Date(new Date().toLocaleString('en-US', { timeZone: 'Africa/Johannesburg' })); }
  const fmtHour = (h) => (h === 12 ? '12pm' : h > 12 ? `${h - 12}pm` : `${h}am`);
  function openStatus() {
    const now = capeNow(); const d = now.getDay(); const h = now.getHours() + now.getMinutes() / 60; const t = HOURS[d];
    if (t && h >= t[0] && h < t[1]) return { open: true, head: 'Open today', sub: `until ${fmtHour(t[1])}` };
    for (let i = (t && h < t[0]) ? 0 : 1; i < 8; i++) {
      const nd = (d + i) % 7; const nt = HOURS[nd];
      if (nt) return { open: false, head: 'Closed now', sub: `opens ${i === 0 ? 'today' : i === 1 ? 'tomorrow' : DAY[nd]} ${fmtHour(nt[0])}` };
    }
    return { open: false, head: 'Closed', sub: '' };
  }

  /* =========================================================
     SHARED TEMPLATES
     ========================================================= */
  // Client logo (vector, converted from TWR logo 2026). 'full' includes the tagline.
  function logo(tag = 'a', variant = 'mark') {
    const file = variant === 'full' ? 'twr-logo-full.svg' : 'twr-logo.svg';
    return `<${tag} class="logo logo--${variant}" ${tag === 'a' ? 'href="index.html"' : ''}>
      <img src="assets/logos/${file}" alt="The Wine Room${tag === 'a' ? ' home' : ''}"></${tag}>`;
  }

  const wishlist = new Set(store.get('twr-wish', []));
  function cardHTML(p, opts = {}) {
    const img2 = p.imgs[1] ? `<img class="card__img2" src="${IMG(p.imgs[1])}" alt="" loading="lazy">` : '';
    const badge = p.cp ? '<span class="card__badge">Sale</span>' : '';
    const off = p.cp ? Math.round((1 - p.p / p.cp) * 100) : 0;
    const price = p.cp ? `<strong>${money(p.p)}</strong><s>${money(p.cp)}</s><span class="card__off">-${off}%</span>` : p.vars ? `<strong>${money(p.p)} – ${money(maxOf(p))}</strong>` : `<strong>${money(p.p)}</strong>`;
    // Poetry-style card: 4:5 image, tag bottom-left, "+ Add" bottom-right, name + price beneath
    return `<article class="card" ${opts.style ? `style="${opts.style}"` : ''}>
      <div class="card__frame">
        <a class="card__media" href="${prod(p.id)}" aria-label="${p.t}"><img src="${IMG(p.imgs[0])}" alt="${p.t}" loading="lazy">${img2}</a>
        ${badge}
        <button class="card__quick" data-add="${p.id}" aria-label="Add ${p.t} to cart"><span aria-hidden="true">+</span> Add</button>
      </div>
      <div class="card__info">
        <h3 class="card__title"><a href="${prod(p.id)}">${p.t}</a></h3>
        <p class="card__price">${price}</p>
      </div>
    </article>`;
  }

  function headerHTML() {
    const page = document.body.dataset.page;
    const col = (g, cls = 'mega__col') => {
      const muted = g.soon ? ' mega__col--muted' : '';
      const soon = g.soon ? `<p class="mega__soon">${g.soon}</p>` : '';
      const head = g.handle === 'brands' ? 'shop.html' : coll(g.handle);
      return `<div class="${cls}${muted}"><h3><a href="${head}" data-img="${g.img}">${g.title}</a></h3>${soon}<ul>${g.links.map(([l, h, img]) => `<li><a href="${coll(h)}" data-img="${img}">${l}</a></li>`).join('')}</ul></div>`;
    };
    const [app, acc, wine, disp, brands] = MENU.shop;
    const shopMega = `
      <div class="mega" id="mega-shop" role="region" aria-label="Shop menu">
        <div class="mega__inner">
          ${col(app)}${col(acc)}
          <div class="mega__col mega__col--stack">${col(wine, 'mega__sub')}${col(disp, 'mega__sub')}</div>
          <div class="mega__col mega__col--stack">${col(brands, 'mega__sub')}
            <div class="mega__sub"><h3><a href="${coll('sale')}" data-img="wine-shop3">Promotions</a></h3><ul><li><a href="${coll('sale')}" data-img="wine-shop3">Current offers</a></li><li><a href="${coll('gift-sets')}" data-img="accessories">Gifting</a></li><li><a href="shop.html" data-img="wine-shop2">Shop home</a></li></ul></div>
          </div>
          <a class="mega__feature" href="shop.html" data-feature>
            <img src="${IMG('wine-shop2')}" alt="">
            <span class="mega__feature-caption"><span class="serif" data-feature-title>Shop the collection</span></span>
          </a>
        </div>
      </div>`;
    const cellarsMega = `
      <div class="mega mega--compact" id="mega-cellars" role="region" aria-label="Wine cellars menu">
        <div class="mega__inner">
          <div class="mega__intro">
            <p class="serif serif--md" style="margin-bottom:.8rem">Designed and built around your collection</p>
            <p>Custom design, imported Spiral Cellars, upmarket wine displays and climate control, from our teams in Cape Town and Johannesburg.</p>
            <a class="link" href="#">Explore wine cellars</a>
          </div>
          <ul class="mega__list">${MENU.cellars.map(([l, img]) => `<li><a href="#" data-img="${img}">${l}</a></li>`).join('')}</ul>
          <a class="mega__feature" href="#" data-feature style="aspect-ratio:1/1">
            <img src="${IMG('custom1')}" alt="">
            <span class="mega__feature-caption"><span class="serif" data-feature-title>Custom wine cellars</span></span>
          </a>
        </div>
      </div>`;
    const isShop = ['shop', 'collection', 'product'].includes(page);
    return `
    <div class="announcement">Complimentary Friday tastings at our Constantia boutique. <a href="${LINKS.whatsapp}" target="_blank" rel="noopener">Join our WhatsApp community</a></div>
    <header class="site-header" id="site-header">
      <div class="header__row">
        <div class="header__util"><a href="#">Contact us</a><a href="#">Our brochures</a></div>
        <button class="icon-btn menu-toggle" data-open="menu" aria-label="Open menu">${I.menu}</button>
        ${logo()}
        <div class="header__tools">
          <button class="icon-btn" data-open="search" aria-label="Search">${I.search}</button>
          <a class="icon-btn hide-mobile" href="#" aria-label="My account">${I.user}</a>
          <button class="icon-btn" data-open="cart" aria-label="Cart">${I.bag}<span class="cart-count" data-cart-count>0</span></button>
        </div>
      </div>
      <nav class="nav" aria-label="Main">
        <div class="nav__item" data-mega="shop">
          <a class="nav__link" href="shop.html" aria-expanded="false" aria-controls="mega-shop" ${isShop ? 'aria-current="page"' : ''}>Shop</a>${shopMega}
        </div>
        <div class="nav__item"><a class="nav__link" href="wine-experiences.html" ${page === 'experiences' ? 'aria-current="page"' : ''}>Wine experiences</a></div>
        <div class="nav__item" data-mega="cellars">
          <a class="nav__link" href="#" aria-expanded="false" aria-controls="mega-cellars">Wine cellars</a>${cellarsMega}
        </div>
      </nav>
    </header>
    <div class="page-dim" data-dim></div>`;
  }

  function mobileNavHTML() {
    const groups = MENU.shop.map((g) => `
      <div class="mnav__group"><h4>${g.title}${g.soon ? ` <span>${g.soon.toLowerCase()}</span>` : ''}</h4>
        <ul class="mnav__list mnav__list--sub">${g.links.map(([l, h]) => `<li><a href="${coll(h)}">${l}</a></li>`).join('')}</ul></div>`).join('');
    return `
    <aside class="drawer" id="drawer-menu" aria-label="Menu" aria-hidden="true">
      <div class="drawer__head"><span class="drawer__title">Menu</span><button class="icon-btn" data-close aria-label="Close menu">${I.close}</button></div>
      <div class="drawer__body"><div class="mnav">
        <div class="mnav__panel mnav__panel--root" data-panel="root">
          <ul class="mnav__list">
            <li><a href="index.html">Home</a></li>
            <li><button data-goto="shop">Shop ${I.chevR}</button></li>
            <li><a href="wine-experiences.html">Wine experiences</a></li>
            <li><button data-goto="cellars">Wine cellars ${I.chevR}</button></li>
          </ul>
          <ul class="mnav__secondary">${MENU.utility.map(([l, h]) => `<li><a href="${h}">${l}</a></li>`).join('')}</ul>
        </div>
        <div class="mnav__panel" data-panel="shop">
          <button class="mnav__back" data-back>${I.chevL} Back</button>
          <ul class="mnav__list"><li><a href="shop.html">Shop home</a></li><li><a href="${coll('sale')}">Promotions</a></li></ul>
          ${groups}
        </div>
        <div class="mnav__panel" data-panel="cellars">
          <button class="mnav__back" data-back>${I.chevL} Back</button>
          <ul class="mnav__list">${MENU.cellars.map(([l]) => `<li><a href="#">${l}</a></li>`).join('')}</ul>
        </div>
      </div></div>
      <div class="drawer__foot" style="display:flex;gap:.6rem">
        <a class="btn btn--outline" style="flex:1" href="#">My account</a>
        <a class="btn" style="flex:1" href="${LINKS.whatsapp}" target="_blank" rel="noopener">WhatsApp us</a>
      </div>
    </aside>`;
  }

  function searchHTML() {
    const terms = ['Wine fridges', 'Decanters', 'Wine stemware', 'Gift sets', 'Climate control', 'Corkscrews'];
    return `
    <div class="search" id="search" role="dialog" aria-label="Search" aria-hidden="true">
      <div class="search__inner">
        <div class="search__bar">${I.search}<input class="search__input" type="search" placeholder="Search the shop" aria-label="Search the shop" autocomplete="off"><button class="icon-btn" data-close aria-label="Close search">${I.close}</button></div>
        <div class="search__cols">
          <div><h4 class="h4">Popular</h4><ul class="search__terms">${terms.map((t) => `<li><a href="#" data-term="${t}">${t}</a></li>`).join('')}</ul></div>
          <div><h4 class="h4" data-results-title>Bestsellers</h4><div class="search__results" data-results></div></div>
        </div>
      </div>
    </div>`;
  }

  function cartHTML() {
    return `
    <aside class="drawer drawer--right" id="drawer-cart" aria-label="Cart" aria-hidden="true">
      <div class="drawer__head"><span class="drawer__title">Your cart <span data-cart-count-text></span></span><button class="icon-btn" data-close aria-label="Close cart">${I.close}</button></div>
      <div class="drawer__body" data-cart-lines></div>
      <div class="drawer__foot" data-cart-foot>
        <div class="cart-sum"><span>Subtotal</span><strong data-cart-total>R 0</strong></div>
        <p class="cart-note">VAT included. Delivery calculated at checkout.</p>
        <button class="btn btn--block" data-checkout>Checkout</button>
      </div>
    </aside>`;
  }

  function footerHTML() {
    const list = (arr) => `<ul>${arr.map(([l, h]) => `<li><a href="${h}">${l}</a></li>`).join('')}</ul>`;
    return `
    <footer class="footer">
      <div class="container">
        <div class="footer__logo">${logo('a', 'full')}</div>
        <div class="footer__cols">
          <div><h4>Shop</h4>${list([['Shop home', 'shop.html'], ['Wine', coll('wine')], ['Wine displays', coll('wine-displays')], ['Appliances', coll('appliances')], ['Accessories', coll('accessories')], ['Promotions', coll('sale')]])}</div>
          <div><h4>Wine experiences</h4>${list([['Wine boutique', 'wine-experiences.html#boutique'], ['Private curation', 'wine-experiences.html#curation'], ['Tastings', 'wine-experiences.html#tastings'], ['Wine evenings', 'wine-experiences.html#tastings'], ['Private events', 'wine-experiences.html#events']])}</div>
          <div><h4>Wine cellars</h4>${list(MENU.cellars.map(([l]) => [l, '#']))}</div>
          <div><h4>The Wine Room</h4>${list(MENU.utility)}</div>
          <div><h4>Visit us</h4><p style="margin:0">Constantia, Cape Town</p><p style="margin:.6rem 0 0">Monday to Thursday 9am to 5pm<br>Friday 9am to 6pm<br>Saturday 9am to 4pm</p><p style="margin:.6rem 0 0"><a href="mailto:info@thewineroom.co.za">info@thewineroom.co.za</a></p></div>
        </div>
        <div class="footer__bottom">
          <div class="footer__social">
            <a href="${LINKS.instagram}" target="_blank" rel="noopener" aria-label="Instagram">${I.insta}</a>
            <a href="${LINKS.whatsapp}" target="_blank" rel="noopener" aria-label="WhatsApp community">${I.wa}</a>
            <a href="${LINKS.info}" aria-label="Email">${I.mail}</a>
          </div>
          <div class="footer__legal"><span>&copy; ${new Date().getFullYear()} The Wine Room</span><a href="#">Terms and conditions</a><a href="#">Privacy policy</a><a href="#">Contact us</a><span>No sale of alcohol to persons under the age of 18</span></div>
        </div>
      </div>
    </footer>`;
  }

  function ageGateHTML() {
    return `
    <div class="agegate" role="dialog" aria-modal="true" aria-labelledby="agegate-title">
      <div class="agegate__card">
        ${logo('div', 'full')}
        <div class="agegate__ask">
          <h2 class="h3" id="agegate-title">Are you over 18?</h2>
          <p class="serif serif--md">Please confirm your age to enter</p>
          <div class="agegate__actions"><button class="btn btn--outline" data-age="no">No</button><button class="btn" data-age="yes">Yes, enter</button></div>
          <p class="agegate__fine">By entering you confirm that you are of legal drinking age in South Africa.</p>
        </div>
        <div class="agegate__denied"><h2 class="h3">Until next time</h2><p class="serif serif--md" style="margin-top:.6rem">You need to be 18 or older to visit this site.</p></div>
      </div>
    </div>`;
  }

  /* =========================================================
     SHELL BEHAVIOUR
     ========================================================= */
  function mountShell() {
    document.body.insertAdjacentHTML('afterbegin', headerHTML());
    document.body.insertAdjacentHTML('beforeend', footerHTML() + mobileNavHTML() + searchHTML() + cartHTML() + '<div class="toast" role="status" aria-live="polite"></div>');
    const params = new URLSearchParams(location.search);
    if (params.has('agegate')) store.set('twr-age', false);
    if (params.get('age') === 'ok') store.set('twr-age', true); // preview helper for screenshots/reviews
    // 18+ age gate: switched off for now (client request). Set AGE_GATE = true to bring it back.
    const AGE_GATE = false;
    if (AGE_GATE && !store.get('twr-age', false)) { document.body.insertAdjacentHTML('beforeend', ageGateHTML()); document.body.classList.add('is-locked'); }
  }

  function initAgeGate() {
    const g = $('.agegate'); if (!g) return;
    g.addEventListener('click', (e) => {
      const b = e.target.closest('[data-age]'); if (!b) return;
      if (b.dataset.age === 'yes') { store.set('twr-age', true); g.classList.add('is-leaving'); document.body.classList.remove('is-locked'); setTimeout(() => g.remove(), 550); }
      else g.classList.add('is-denied');
    });
    setTimeout(() => $('[data-age="yes"]', g)?.focus(), 400);
  }

  function initHeader() {
    const header = $('#site-header'); const dim = $('[data-dim]');
    const setOffset = () => document.documentElement.style.setProperty('--header-offset', header.offsetHeight + 'px');
    setOffset(); addEventListener('resize', setOffset);

    let lastY = scrollY; let ticking = false;
    const onScroll = () => {
      const y = scrollY;
      const goingDown = y > lastY && y > 360;
      header.classList.toggle('is-hidden', goingDown && !header.classList.contains('menu-open'));
      document.body.classList.toggle('header-visible', !header.classList.contains('is-hidden'));
      lastY = y; ticking = false;
    };
    addEventListener('scroll', () => { if (!ticking) { requestAnimationFrame(onScroll); ticking = true; } }, { passive: true });
    onScroll();

    const items = $$('.nav__item[data-mega]');
    let openTimer, closeTimer;
    const open = (item) => { items.forEach((i) => i !== item && close(i, true)); item.classList.add('is-open'); $('.nav__link', item).setAttribute('aria-expanded', 'true'); header.classList.add('menu-open'); dim.classList.add('is-on'); };
    const close = (item, silent) => {
      item.classList.remove('is-open'); $('.nav__link', item).setAttribute('aria-expanded', 'false');
      if (!silent && !items.some((i) => i.classList.contains('is-open'))) { header.classList.remove('menu-open'); dim.classList.remove('is-on'); }
    };
    const closeAll = () => { items.forEach((i) => close(i, true)); header.classList.remove('menu-open'); dim.classList.remove('is-on'); };
    items.forEach((item) => {
      item.addEventListener('mouseenter', () => { clearTimeout(closeTimer); openTimer = setTimeout(() => open(item), 90); });
      item.addEventListener('mouseleave', () => { clearTimeout(openTimer); closeTimer = setTimeout(() => close(item), 160); });
      const trigger = $('.nav__link', item);
      trigger.addEventListener('click', (e) => { if (matchMedia('(hover: none)').matches) { e.preventDefault(); item.classList.contains('is-open') ? close(item) : open(item); } });
      trigger.addEventListener('keydown', (e) => { if (e.key === 'ArrowDown') { e.preventDefault(); open(item); $('.mega a', item)?.focus(); } });
      item.addEventListener('focusout', (e) => { if (!item.contains(e.relatedTarget)) close(item); });

      const feat = $('[data-feature]', item);
      if (feat) {
        const title = $('[data-feature-title]', feat); let current = $('img', feat).getAttribute('src');
        $$('a[data-img]', item).forEach((a) => a.addEventListener('mouseenter', () => {
          const src = IMG(a.dataset.img); title.textContent = a.textContent.trim(); feat.setAttribute('href', a.getAttribute('href'));
          if (src === current) return; current = src;
          const old = $('img', feat); const img = new Image(); img.src = src; img.alt = ''; img.style.opacity = '0';
          feat.insertBefore(img, old.nextSibling);
          requestAnimationFrame(() => requestAnimationFrame(() => { img.style.opacity = '1'; }));
          setTimeout(() => old.remove(), 650);
        }));
      }
    });
    dim.addEventListener('click', () => { closeAll(); closeDrawers(); });
    addEventListener('keydown', (e) => { if (e.key === 'Escape') { closeAll(); closeDrawers(); } });
  }

  let lastFocus = null;
  function openLayer(el) {
    closeDrawers(true); lastFocus = document.activeElement;
    el.classList.add('is-open'); el.setAttribute('aria-hidden', 'false');
    $('[data-dim]').classList.add('is-on'); document.body.classList.add('is-locked');
    setTimeout(() => ($('input', el) || $('[data-close]', el))?.focus(), 350);
  }
  function closeDrawers(keepDim) {
    $$('.drawer.is-open, .search.is-open').forEach((d) => { d.classList.remove('is-open'); d.setAttribute('aria-hidden', 'true'); });
    if (!keepDim) {
      if (!$('#site-header').classList.contains('menu-open')) $('[data-dim]').classList.remove('is-on');
      if (!$('.agegate')) document.body.classList.remove('is-locked');
      lastFocus?.focus?.();
    }
    $$('.mnav__panel').forEach((p) => p.classList.remove('is-active', 'is-behind'));
  }
  function initLayers() {
    document.addEventListener('click', (e) => {
      const o = e.target.closest('[data-open]');
      if (o) { e.preventDefault(); const t = o.dataset.open; openLayer(t === 'menu' ? $('#drawer-menu') : t === 'cart' ? $('#drawer-cart') : $('#search')); return; }
      if (e.target.closest('[data-close]')) closeDrawers();
    });
    const root = $('[data-panel="root"]');
    $$('[data-goto]').forEach((b) => b.addEventListener('click', () => { root.classList.add('is-behind'); $(`[data-panel="${b.dataset.goto}"]`).classList.add('is-active'); }));
    $$('[data-back]').forEach((b) => b.addEventListener('click', () => { b.closest('.mnav__panel').classList.remove('is-active'); root.classList.remove('is-behind'); }));
  }

  function initSearch() {
    const input = $('.search__input'); const out = $('[data-results]'); const title = $('[data-results-title]');
    const render = (q) => {
      q = q.trim().toLowerCase();
      const list = q ? PRODUCTS.filter((p) => (p.t + ' ' + p.v + ' ' + p.c.join(' ')).toLowerCase().replace(/-/g, ' ').includes(q)) : PRODUCTS.slice(0, 8);
      title.textContent = q ? `${list.length} ${list.length === 1 ? 'result' : 'results'}` : 'Bestsellers';
      out.innerHTML = list.length ? list.slice(0, 8).map((p) => cardHTML(p)).join('') : '<p class="search__empty">Nothing found. Try “Riedel” or “corkscrew”.</p>';
    };
    let t; input.addEventListener('input', () => { clearTimeout(t); t = setTimeout(() => render(input.value), 120); });
    $$('[data-term]').forEach((a) => a.addEventListener('click', (e) => { e.preventDefault(); input.value = a.dataset.term.replace(/s$/, ''); render(input.value); input.focus(); }));
    render('');
  }

  const Cart = {
    items: store.get('twr-cart', []).filter((i) => byId(i.id)),
    save() { store.set('twr-cart', this.items); this.render(); },
    add(id, qty = 1, variant = '') {
      const ex = this.items.find((i) => i.id === id && i.variant === variant);
      ex ? (ex.qty += qty) : this.items.push({ id, qty, variant }); this.save();
      const badge = $('[data-cart-count]'); badge.classList.remove('bump'); void badge.offsetWidth; badge.classList.add('bump');
    },
    setQty(i, q) { if (q <= 0) this.items.splice(i, 1); else this.items[i].qty = q; this.save(); },
    render() {
      const lines = $('[data-cart-lines]'); const count = this.items.reduce((a, i) => a + i.qty, 0);
      const badge = $('[data-cart-count]'); badge.textContent = count; badge.classList.toggle('has-items', count > 0);
      $('[data-cart-count-text]').textContent = count ? `(${count})` : '';
      $('[data-cart-foot]').style.display = count ? '' : 'none';
      if (!count) { lines.innerHTML = `<div class="cart-empty"><p class="serif serif--md">Your cart is empty</p><a class="btn btn--outline" href="shop.html">Visit the shop</a></div>`; return; }
      let total = 0;
      lines.innerHTML = this.items.map((it, i) => {
        const p = byId(it.id); if (!p) return ''; const up = unitPrice(p, it.variant); total += up * it.qty;
        return `<div class="cart-line"><a href="${prod(p.id)}"><img src="${IMG(p.imgs[0])}" alt=""></a>
          <div><p class="cart-line__title">${p.t}</p><p class="cart-line__meta">${p.v}${it.variant ? ', ' + it.variant : ''}</p>
            <div class="qty"><button data-q="${i}" data-d="-1" aria-label="Decrease">−</button><input value="${it.qty}" readonly aria-label="Quantity"><button data-q="${i}" data-d="1" aria-label="Increase">+</button></div></div>
          <div style="text-align:right;display:flex;flex-direction:column;justify-content:space-between;align-items:flex-end"><span>${money(up * it.qty)}</span><button class="cart-line__remove" data-rm="${i}">Remove</button></div></div>`;
      }).join('');
      $('[data-cart-total]').textContent = money(total);
    }
  };
  function initCart() {
    Cart.render();
    $('[data-cart-lines]').addEventListener('click', (e) => {
      const q = e.target.closest('[data-q]'); const rm = e.target.closest('[data-rm]');
      if (q) Cart.setQty(+q.dataset.q, Cart.items[+q.dataset.q].qty + +q.dataset.d);
      if (rm) Cart.setQty(+rm.dataset.rm, 0);
    });
    $('[data-checkout]').addEventListener('click', () => toast('Checkout is handled by Shopify in the live theme'));
    document.addEventListener('click', (e) => {
      const b = e.target.closest('[data-add]');
      if (b) { e.preventDefault(); const p = byId(b.dataset.add); if (!p) return; Cart.add(p.id, 1, p.vars ? p.vars[0][0] : p.c.includes('wine-fridges') ? 'Black glass door' : ''); openLayer($('#drawer-cart')); return; }
      const w = e.target.closest('[data-wish]');
      if (w) {
        e.preventDefault(); const id = w.dataset.wish; const on = !wishlist.has(id);
        on ? wishlist.add(id) : wishlist.delete(id); store.set('twr-wish', [...wishlist]);
        $$(`[data-wish="${id}"]`).forEach((x) => { x.classList.toggle('is-on', on); x.setAttribute('aria-pressed', on); });
        toast(on ? 'Saved to your wishlist' : 'Removed from your wishlist');
      }
    });
  }

  let toastT;
  function toast(msg) { const t = $('.toast'); t.textContent = msg; t.classList.add('is-on'); clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('is-on'), 2800); }

  function initReveal() {
    const els = $$('.reveal'); if (!('IntersectionObserver' in window)) { els.forEach((e) => e.classList.add('is-in')); return; }
    const io = new IntersectionObserver((ents) => ents.forEach((en) => { if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); } }), { rootMargin: '0px 0px -8% 0px', threshold: .06 });
    els.forEach((e) => io.observe(e));
  }

  function initForms() {
    $$('form[data-fake]').forEach((f) => f.addEventListener('submit', (e) => {
      e.preventDefault(); f.insertAdjacentHTML('afterend', `<p class="form-success">${f.dataset.fake || 'Thank you. We’ll be in touch.'}</p>`); f.remove();
    }));
  }

  function initSlider(root) {
    const track = $('.slider__track', root); if (!track) return;
    const prev = $('[data-prev]', root), next = $('[data-next]', root);
    const update = () => { if (!track.offsetParent) return; const max = track.scrollWidth - track.clientWidth; if (prev) prev.disabled = track.scrollLeft <= 2; if (next) next.disabled = track.scrollLeft >= max - 2; };
    const step = () => (track.firstElementChild?.offsetWidth || 300) + 24;
    prev?.addEventListener('click', () => track.scrollBy({ left: -step() * 2 }));
    next?.addEventListener('click', () => track.scrollBy({ left: step() * 2 }));
    track.addEventListener('scroll', update, { passive: true }); addEventListener('resize', update); update();
  }

  function lightbox(items, start = 0) {
    let i = start; let lb = $('.lightbox');
    if (!lb) {
      document.body.insertAdjacentHTML('beforeend', `<div class="lightbox" role="dialog" aria-modal="true" aria-label="Image viewer"><button class="lightbox__close" aria-label="Close">${I.close}</button><button class="lightbox__nav lightbox__nav--prev" aria-label="Previous">${I.chevL}</button><div class="lightbox__stage"></div><button class="lightbox__nav lightbox__nav--next" aria-label="Next">${I.chevR}</button><div class="lightbox__count"></div></div>`);
      lb = $('.lightbox');
    }
    const stage = $('.lightbox__stage', lb);
    const show = () => { const it = items[i]; stage.innerHTML = it.video ? `<video src="${it.video}" autoplay controls playsinline></video>` : `<img src="${it.src}" alt="">`; $('.lightbox__count', lb).textContent = `${i + 1} / ${items.length}`; $$('.lightbox__nav', lb).forEach((b) => (b.style.display = items.length > 1 ? '' : 'none')); };
    const closeLb = () => { lb.classList.remove('is-open'); stage.innerHTML = ''; document.body.classList.remove('is-locked'); removeEventListener('keydown', key); };
    const key = (e) => { if (e.key === 'Escape') closeLb(); if (e.key === 'ArrowRight') { i = (i + 1) % items.length; show(); } if (e.key === 'ArrowLeft') { i = (i - 1 + items.length) % items.length; show(); } };
    $('.lightbox__close', lb).onclick = closeLb; lb.onclick = (e) => { if (e.target === lb) closeLb(); };
    $('.lightbox__nav--prev', lb).onclick = () => { i = (i - 1 + items.length) % items.length; show(); };
    $('.lightbox__nav--next', lb).onclick = () => { i = (i + 1) % items.length; show(); };
    addEventListener('keydown', key); show(); lb.classList.add('is-open'); document.body.classList.add('is-locked');
  }

  /* =========================================================
     PAGE: HOME (overview)
     ========================================================= */
  function initHome() {
    // hero video: respect reduced-motion (poster image shows instead)
    const heroVideo = $('.welcome video');
    if (heroVideo && matchMedia('(prefers-reduced-motion: reduce)').matches) { heroVideo.removeAttribute('autoplay'); heroVideo.pause(); }
    // brand film
    const film = $('.film');
    if (film) film.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); film.click(); } });
    if (film) film.addEventListener('click', () => {
      if (film.classList.contains('is-playing')) return;
      const v = document.createElement('video'); v.src = film.dataset.src; v.controls = true; v.autoplay = true; v.playsInline = true;
      film.prepend(v); film.classList.add('is-playing'); v.play().catch(() => {});
    });
  }

  /* =========================================================
     PAGE: SHOP (landing)
     ========================================================= */
  function initShop() {
    // Bestsellers grid (Poetry-style cards)
    const featured = $('[data-featured]');
    if (featured) {
      const ids = PRODUCTS.slice(0, 8).map((p) => p.id);
      featured.innerHTML = ids.map((id) => cardHTML(byId(id))).join('');
    }
    // Tabbed product carousel (kept for reuse; only runs if the markup is present)
    const edit = $('[data-edit]');
    if (edit) {
      const sets = { best: PRODUCTS.slice(0, 6).map((p) => p.id), gifts: PRODUCTS.slice(2, 8).map((p) => p.id), new: PRODUCTS.slice(4).map((p) => p.id) };
      $$('[data-panel-for]', edit).forEach((panel) => { $('.slider__track', panel).innerHTML = sets[panel.dataset.panelFor].map((id) => cardHTML(byId(id))).join(''); });
      const visibleTrack = () => $('[data-panel-for]:not([hidden]) .slider__track', edit);
      const prev = $('[data-prev]', edit), next = $('[data-next]', edit);
      const update = () => { const t = visibleTrack(); const max = t.scrollWidth - t.clientWidth; prev.disabled = t.scrollLeft <= 2; next.disabled = t.scrollLeft >= max - 2; };
      const step = () => ((visibleTrack().firstElementChild?.offsetWidth || 300) + 24) * 2;
      prev.addEventListener('click', () => visibleTrack().scrollBy({ left: -step() }));
      next.addEventListener('click', () => visibleTrack().scrollBy({ left: step() }));
      $$('.slider__track', edit).forEach((t) => t.addEventListener('scroll', update, { passive: true }));
      $$('[data-tab]', edit).forEach((tab) => tab.addEventListener('click', () => {
        $$('[data-tab]', edit).forEach((t) => t.setAttribute('aria-selected', t === tab));
        $$('[data-panel-for]', edit).forEach((p) => (p.hidden = p.dataset.panelFor !== tab.dataset.tab));
        visibleTrack().scrollLeft = 0; update();
      }));
      addEventListener('resize', update); update();
    }

    // Category explorer: hovering a category swaps the image beside the list
    const cx = $('[data-cx]');
    if (cx) {
      const media = $('[data-cx-media]', cx); const cap = $('[data-cx-cap]', cx);
      let current = $('img', media).getAttribute('src');
      $$('.cx__list a', cx).forEach((a) => a.addEventListener('mouseenter', () => {
        $$('.cx__list a', cx).forEach((x) => x.classList.toggle('is-active', x === a));
        cap.textContent = a.textContent.trim(); media.setAttribute('href', a.getAttribute('href'));
        const src = IMG(a.dataset.img); if (src === current) return; current = src;
        const old = $('img', media); const img = new Image(); img.src = src; img.alt = ''; img.style.opacity = '0';
        media.insertBefore(img, old.nextSibling);
        requestAnimationFrame(() => requestAnimationFrame(() => { img.style.opacity = '1'; }));
        setTimeout(() => old.remove(), 650);
      }));
    }
  }

  /* =========================================================
     PAGE: COLLECTION
     ========================================================= */
  function initCollection() {
    const handle = new URLSearchParams(location.search).get('c') || 'accessories';
    let def = COLLECTIONS[handle]; if (def && def.alias) def = COLLECTIONS[def.alias];
    const parentGroup = findParent(handle);
    if (!def) def = { title: findMenuTitle(handle), text: 'Placeholder copy for this collection. Each Shopify collection has its own description, set in the admin.', banner: parentGroup ? parentGroup.img : 'appliances1', parent: parentGroup?.handle };
    document.title = `${def.title} | The Wine Room`;
    const parentTitle = def.parent ? findMenuTitle(def.parent) : null;
    $('[data-crumbs]').innerHTML = `<a href="index.html">Home</a><span aria-hidden="true">/</span><a href="shop.html">Shop</a><span aria-hidden="true">/</span>${parentTitle ? `<a href="${coll(def.parent)}">${parentTitle}</a><span aria-hidden="true">/</span>` : ''}<span>${def.title}</span>`;

    if (def.soon) {
      $('[data-coll-live]').remove();
      const s = $('[data-coll-soon]'); s.hidden = false;
      s.innerHTML = `<div class="soon">
        <div class="soon__media"><img src="${IMG(def.img)}" alt=""></div>
        <div class="soon__body">
          <h1 class="h1">${def.title}</h1>
          <p class="italic">${def.soon}</p>
          <p>${def.text}</p>
          <form class="notify" data-fake="Thank you. We’ll email you the day it opens."><input type="email" required placeholder="Email address" aria-label="Email address"><button class="btn" type="submit">Notify me</button></form>
          <p class="soon__cats">Including ${def.cats}</p>
          <div style="margin-top:2rem"><a class="link" href="wine-experiences.html#boutique">Visit the boutique in Constantia</a></div>
        </div></div>`;
      return;
    }

    $('[data-coll-title]').textContent = def.title;
    $('[data-coll-text]').textContent = def.text;
    const banner = $('[data-coll-banner]'); if (banner) banner.src = IMG(def.banner || 'appliances1');
    const chips = $('[data-subs]');
    const subs = def.subs || (parentGroup ? parentGroup.links.map(([l, h]) => [l, h]) : (MENU.shop.find((g) => g.handle === handle)?.links.map(([l, h]) => [l, h]) || []));
    chips.innerHTML = subs.map(([l, h]) => `<a class="${h === handle ? 'is-active' : ''}" href="${coll(h)}" ${h === handle ? 'aria-current="page"' : ''}>${l}</a>`).join('');
    if (!subs.length) chips.remove();

    let base = PRODUCTS.filter((p) => p.c.includes(handle));
    if (!base.length && def.parent) base = PRODUCTS.filter((p) => p.c.includes(def.parent));
    if (!base.length) base = [...PRODUCTS]; // placeholder catalogue: never show an empty collection
    const isFridge = handle.includes('wine-fridges');
    const state = { vendor: new Set(), zones: new Set(), inst: new Set(), max: null, sort: 'featured' };
    const maxPrice = Math.ceil(Math.max(...base.map((p) => p.p), 1000) / 500) * 500;
    const getVal = { vendor: (p) => p.v, zones: (p) => p.zones + (p.zones === 1 ? ' zone' : ' zones'), inst: (p) => p.inst };
    const groups = [['Brand', 'vendor']]; if (isFridge) groups.push(['Temperature zones', 'zones'], ['Installation', 'inst']);
    const filterBody = $('[data-filters]');
    filterBody.innerHTML = groups.map(([label, key]) => {
      const counts = {}; base.forEach((p) => { const v = getVal[key](p); counts[v] = (counts[v] || 0) + 1; });
      return `<details class="filter-group" open><summary>${label}${I.chevD}</summary><div class="filter-group__body">${Object.keys(counts).sort().map((v) => `<label class="check"><input type="checkbox" data-f="${key}" value="${v}"> ${v}<small>${counts[v]}</small></label>`).join('')}</div></details>`;
    }).join('') + `<details class="filter-group" open><summary>Price${I.chevD}</summary><div class="filter-group__body"><div class="range"><div class="range__vals"><span>R 0</span><span data-range-out>Up to ${money(maxPrice)}</span></div><input type="range" min="0" max="${maxPrice}" step="500" value="${maxPrice}" data-range aria-label="Maximum price"></div></div></details>`;

    const grid = $('[data-grid]'); const PAGE = 10; let shown = PAGE;
    const filtered = () => {
      let list = base.filter((p) => ['vendor', 'zones', 'inst'].every((k) => !state[k].size || state[k].has(getVal[k](p))) && (state.max === null || p.p <= state.max));
      if (state.sort === 'low') list = [...list].sort((a, b) => a.p - b.p);
      if (state.sort === 'high') list = [...list].sort((a, b) => b.p - a.p);
      if (state.sort === 'az') list = [...list].sort((a, b) => a.t.localeCompare(b.t));
      return list;
    };
    const promo = `<div class="promo-tile"><div class="media"><img src="${IMG('designer1')}" alt="" loading="lazy"></div><div class="promo-tile__body"><p class="serif serif--md">Need some advice?</p><p>Tell us what you pour and how you serve it, and our team will recommend the right glass, opener or preservation system.</p><div><a class="link" href="${LINKS.sales}">Ask our team</a></div></div></div>`;
    const render = () => {
      const list = filtered(); const parts = list.slice(0, shown).map((p, i) => cardHTML(p, { style: `animation-delay:${(i % PAGE) * 45}ms` }));
      if (parts.length >= 4) parts.splice(4, 0, promo);
      grid.innerHTML = parts.join('') || `<p class="serif serif--md" style="grid-column:1/-1;padding:3rem 0;text-align:center">No pieces match those filters.</p>`;
      $('[data-count]').textContent = `${list.length} ${list.length === 1 ? 'product' : 'products'}`;
      $('[data-load-more]').hidden = list.length <= shown;
      $('[data-lm-text]').textContent = `Showing ${Math.min(shown, list.length)} of ${list.length}`;
      const act = [];
      ['vendor', 'zones', 'inst'].forEach((k) => state[k].forEach((v) => act.push(`<button class="chip chip--x" data-rmf="${k}|${v}">${v} ${I.close}</button>`)));
      if (state.max !== null && state.max < maxPrice) act.push(`<button class="chip chip--x" data-rmf="max|">Up to ${money(state.max)} ${I.close}</button>`);
      $('[data-active]').innerHTML = act.length ? act.join('') + '<button class="clear-all" data-clear>Clear all</button>' : '';
      $('[data-filter-count]').textContent = act.length ? `(${act.length})` : '';
    };
    const range = $('[data-range]');
    const resetRange = () => { state.max = null; range.value = maxPrice; $('[data-range-out]').textContent = `Up to ${money(maxPrice)}`; };
    filterBody.addEventListener('change', (e) => { const f = e.target.dataset.f; if (!f) return; e.target.checked ? state[f].add(e.target.value) : state[f].delete(e.target.value); shown = PAGE; render(); });
    range.addEventListener('input', () => { state.max = +range.value; $('[data-range-out]').textContent = `Up to ${money(state.max)}`; shown = PAGE; render(); });
    $('[data-active]').addEventListener('click', (e) => {
      if (e.target.closest('[data-clear]')) { ['vendor', 'zones', 'inst'].forEach((k) => state[k].clear()); resetRange(); $$('[data-f]').forEach((c) => (c.checked = false)); render(); return; }
      const b = e.target.closest('[data-rmf]'); if (!b) return; const [k, v] = b.dataset.rmf.split('|');
      if (k === 'max') resetRange(); else { state[k].delete(v); const cb = $(`[data-f="${k}"][value="${v}"]`); if (cb) cb.checked = false; }
      render();
    });
    $('[data-sort]').addEventListener('change', (e) => { state.sort = e.target.value; render(); });
    $('[data-load-more] button').addEventListener('click', () => { shown += PAGE; render(); });
    $('[data-open-filters]').addEventListener('click', () => openLayer($('#drawer-filters')));
    $('[data-apply-filters]').addEventListener('click', () => closeDrawers());
    render();
  }

  /* =========================================================
     PAGE: PRODUCT
     ========================================================= */
  function initProduct() {
    const id = new URLSearchParams(location.search).get('p') || PRODUCTS[0].id;
    const p = byId(id) || PRODUCTS[0]; const isFridge = p.c.includes('wine-fridges');
    document.title = `${p.t} | The Wine Room`;
    const parent = isFridge ? 'wine-fridges' : p.c[1] || p.c[0];
    $('[data-crumbs]').innerHTML = `<a href="shop.html">Shop</a><span aria-hidden="true">/</span><a href="${coll(p.c[0])}">${findMenuTitle(p.c[0])}</a><span aria-hidden="true">/</span><a href="${coll(parent)}">${findMenuTitle(parent)}</a><span aria-hidden="true">/</span><span>${p.t}</span>`;

    // Gallery: main image with arrows + thumbnails beneath (Babylonstoren layout)
    const extras = isFridge ? ['gallery104', 'custom4'] : ['wine-experiences-16', 'wine-shop3'];
    const imgs = [...p.imgs]; for (const x of extras) { if (imgs.length >= 4) break; if (!imgs.includes(x)) imgs.push(x); }
    const track = $('[data-pd-track]'); const thumbs = $('[data-pd-thumbs]');
    track.innerHTML = imgs.map((n, i) => `<img src="${IMG(n)}" alt="${i ? '' : p.t}" ${i ? 'loading="lazy"' : ''}>`).join('');
    thumbs.innerHTML = imgs.map((n, i) => `<button data-i="${i}" aria-label="Show image ${i + 1}"><img src="${IMG(n)}" alt=""></button>`).join('');
    let cur = 0;
    const go = (i) => {
      cur = (i + imgs.length) % imgs.length;
      track.style.transform = `translateX(-${cur * 100}%)`;
      $$('button', thumbs).forEach((b) => b.classList.toggle('is-active', +b.dataset.i === cur));
    };
    go(0);
    thumbs.addEventListener('click', (e) => { const b = e.target.closest('[data-i]'); if (b) go(+b.dataset.i); });
    $('[data-pd-prev]').addEventListener('click', () => go(cur - 1));
    $('[data-pd-next]').addEventListener('click', () => go(cur + 1));
    $('[data-pd-expand]').addEventListener('click', () => lightbox(imgs.map((n) => ({ src: IMG(n) })), cur));
    // swipe on touch screens
    let sx = null; const main = $('[data-pd-main]');
    main.addEventListener('touchstart', (e) => { sx = e.touches[0].clientX; }, { passive: true });
    main.addEventListener('touchend', (e) => { if (sx === null) return; const dx = e.changedTouches[0].clientX - sx; if (Math.abs(dx) > 40) go(cur + (dx < 0 ? 1 : -1)); sx = null; });

    // Info
    $('[data-ptitle]').textContent = p.t;
    $('[data-pshort]').textContent = isFridge
      ? `${p.v} ${p.zones === 1 ? 'single' : p.zones === 2 ? 'dual' : 'multi'}-zone cabinet, ${p.bottles} bottles, ${p.inst.toLowerCase()}`
      : `${p.v}, ${findMenuTitle(parent).toLowerCase()}`;
    $('[data-pabout]').innerHTML = isFridge
      ? `<p>A ${p.zones === 1 ? 'single' : p.zones === 2 ? 'dual' : 'multi'}-zone cabinet holding up to ${p.bottles} bottles at a constant temperature and humidity, away from light and vibration.</p><p>Placeholder description. In the live theme this is the Shopify product description, written by the client team.</p>`
      : '<p>Placeholder description. In the live theme this is the Shopify product description, covering what makes this piece special, how it is made and how to care for it.</p>';

    const wishBtn = $('[data-wish-pdp]'); wishBtn.dataset.wish = p.id; wishBtn.classList.toggle('is-on', wishlist.has(p.id)); wishBtn.innerHTML = I.heart;
    $('[data-share]').addEventListener('click', async () => {
      const data = { title: p.t, url: location.href };
      try { if (navigator.share) { await navigator.share(data); return; } await navigator.clipboard.writeText(location.href); toast('Link copied'); }
      catch (e) { /* share cancelled */ }
    });

    const variants = isFridge ? ['Black glass door', 'Full glass door', 'Solid door'] : p.vars ? p.vars.map((v) => v[0]) : null;
    let variant = variants ? variants[0] : '';
    const setPrice = () => {
      const up = unitPrice(p, variant);
      $('[data-pprice]').innerHTML = p.cp ? `<span class="sale">${money(up)}</span> <s>${money(p.cp)}</s>` : money(up);
      const sp = $('[data-sticky-price]'); if (sp) sp.textContent = money(up);
    };
    setPrice();
    const opt = $('[data-options]');
    if (variants) {
      opt.innerHTML = `<div class="opt"><div class="opt__label">${isFridge ? 'Door' : 'Set'}: <strong data-vname>${variant}</strong></div><div class="swatches">${variants.map((v, i) => `<button class="swatch ${i ? '' : 'is-active'}" data-v="${v}">${v}</button>`).join('')}</div></div>`;
      opt.addEventListener('click', (e) => { const b = e.target.closest('[data-v]'); if (!b) return; variant = b.dataset.v; $$('.swatch', opt).forEach((s) => s.classList.toggle('is-active', s === b)); $('[data-vname]').textContent = variant; setPrice(); });
    } else opt.remove();

    const qIn = $('[data-qty]');
    $$('[data-qd]').forEach((b) => b.addEventListener('click', () => { qIn.value = Math.max(1, (+qIn.value || 1) + +b.dataset.qd); }));
    const addNow = () => { Cart.add(p.id, Math.max(1, +qIn.value || 1), variant); openLayer($('#drawer-cart')); };
    $('[data-atc]').addEventListener('click', addNow);

    const specs = isFridge
      ? [['Capacity', `${p.bottles} bottles (Bordeaux 75cl)`], ['Temperature zones', p.zones], ['Installation', p.inst], ['Temperature range', '5–20°C'], ['Humidity control', 'Yes'], ['Door', 'UV-protected, lockable'], ['Dimensions', 'Placeholder'], ['Warranty', 'Placeholder']]
      : [['Brand', p.v], ['Material', 'Placeholder'], ['Dimensions', 'Placeholder'], ['Care', 'Placeholder']];
    $('[data-specs]').innerHTML = specs.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('');

    const bar = $('.sticky-atc');
    $('[data-sticky-img]').src = IMG(p.imgs[0]); $('[data-sticky-title]').textContent = p.t; setPrice();
    $('[data-sticky-add]').addEventListener('click', addNow);
    new IntersectionObserver(([e]) => bar.classList.toggle('is-on', !e.isIntersecting && e.boundingClientRect.top < 0)).observe($('[data-atc]'));

    // You may also like: same collection first, then accessories that pair well
    const pool = [...PRODUCTS.filter((x) => x.id !== p.id && x.c.includes(parent)), ...PRODUCTS.filter((x) => x.id !== p.id && x.c.includes('accessories'))];
    const related = [...new Map(pool.map((x) => [x.id, x])).values()].slice(0, 4);
    $('[data-related]').innerHTML = related.map((x) => cardHTML(x)).join('');
  }

  /* =========================================================
     PAGE: WINE EXPERIENCES
     ========================================================= */
  function initExperiences() {
    const st = openStatus(); const s = $('[data-status]');
    if (s) s.textContent = st.open ? `Open today ${st.sub}` : `${st.head}, ${st.sub}`;
    const today = capeNow().getDay();
    $$('[data-day]').forEach((r) => r.classList.toggle('is-today', r.dataset.day.split(',').includes(String(today))));
    const n = capeNow(); const add = (4 - n.getDay() + 7) % 7 || (n.getHours() >= 18 ? 7 : 0);
    const d = new Date(n); d.setDate(n.getDate() + add);
    const ne = $('[data-next-evening]');
    if (ne) ne.textContent = `Next wine evening: Thursday ${d.getDate()} ${d.toLocaleString('en-ZA', { month: 'long' })}, from 5:30pm`;

    const links = $$('.jumpnav a'); const map = new Map(links.map((a) => [a.getAttribute('href').slice(1), a]));
    const io = new IntersectionObserver((ents) => ents.forEach((en) => { if (en.isIntersecting) { links.forEach((l) => l.classList.remove('is-current')); map.get(en.target.id)?.classList.add('is-current'); } }), { rootMargin: '-45% 0px -50% 0px' });
    map.forEach((_, id) => { const el = document.getElementById(id); if (el) io.observe(el); });

    const tiles = $$('[data-lb]'); const items = tiles.map((t) => (t.dataset.lb.endsWith('.mp4') ? { video: t.dataset.lb } : { src: t.dataset.lb }));
    tiles.forEach((t, i) => { t.addEventListener('click', () => lightbox(items, i)); t.addEventListener('keydown', (e) => { if (e.key === 'Enter') t.click(); }); });
  }

  /* =========================================================
     BOOT
     ========================================================= */
  mountShell(); initAgeGate(); initHeader(); initLayers(); initSearch(); initCart(); initForms();
  const page = document.body.dataset.page;
  if (page === 'home') initHome();
  if (page === 'shop') initShop();
  if (page === 'collection') initCollection();
  if (page === 'product') initProduct();
  if (page === 'experiences') initExperiences();
  initReveal();
})();
