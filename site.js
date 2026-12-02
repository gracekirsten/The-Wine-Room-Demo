/* The Wine Room — shared header, mega menu, footer and interactions.
   Menu items for pages not built yet are shown but not clickable. */

(function () {
  "use strict";

  // ---------- Icons ----------
  const I = {
    search: '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/></svg>',
    account: '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8.5" r="3.75"/><path d="M4.5 20c1.2-3.6 4-5.5 7.5-5.5s6.3 1.9 7.5 5.5"/></svg>',
    cart: '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 8h14l-1 12H6L5 8z"/><path d="M9 8V6.5a3 3 0 016 0V8"/></svg>',
    menu: '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M3.5 7h17M3.5 12h17M3.5 17h17"/></svg>',
    close: '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M5.5 5.5l13 13M18.5 5.5l-13 13"/></svg>',
    chev: '<svg class="icon chev" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>'
  };
  window.TWR_ICONS = I;

  // A link if the page exists, otherwise a non-clickable item.
  function L(label, href, cls) {
    cls = cls || "";
    if (href) return '<a href="' + href + '" class="' + cls + '">' + label + "</a>";
    return '<span class="soon ' + cls + '" role="link" aria-disabled="true" tabindex="0">' + label + "</span>";
  }
  const list = (items) => "<ul>" + items.map((i) => "<li>" + L(i[0], i[1]) + "</li>").join("") + "</ul>";

  // ---------- Site structure (from the client outline) ----------
  const SHOP = {
    wine: [["Wine", null], ["Wine displays", null]],
    appliances: [
      ["Wine fridges", "collection.html"], ["Beverage fridges", null],
      ["Preservation and dispensing", null], ["Wine bottle coolers", null],
      ["Glassware washers", null], ["Ice machines", null], ["Humidors", null], ["Climate control", null]
    ],
    accessories: [
      ["Gift sets", null], ["Wine stemware", null], ["Bar stemware", null], ["Decanters", null],
      ["Corkscrews and openers", null], ["Preservation and stoppers", null],
      ["Pourers and aerators", null], ["Wine bags", null], ["Cleaning supplies", null]
    ],
    brands: [["[Brand one]", null], ["[Brand two]", null], ["[Brand three]", null], ["[Brand four]", null], ["[Brand five]", null]]
  };
  const CELLARS = [
    ["Custom wine cellars", null], ["Modular wine displays", null], ["Spiral cellars", null],
    ["Climate control", null], ["Trade program", null], ["Wine cellar gallery", null]
  ];
  const SMALL = [["Our brochures", null], ["Terms and conditions", null], ["My account", null], ["Contact us", null]];

  const page = document.body.dataset.page || "";
  const cur = (p) => (page === p ? " is-current" : "");

  // ---------- Header ----------
  const header =
    '<div class="announce-bar">Our online wine shop is coming soon. <a href="#newsletter">Sign up to be the first to know</a></div>' +
    '<header class="site-header" id="top">' +
      '<div class="header-inner">' +
        '<nav class="main-nav" aria-label="Main">' +
          '<a class="nav-link' + cur("experiences") + '" href="wine-experiences.html">Wine experiences</a>' +
          '<button class="nav-link' + cur("cellars") + '" type="button" aria-expanded="false" aria-controls="mega-cellars" data-mega="mega-cellars">Wine cellars ' + I.chev + "</button>" +
          '<a class="nav-link' + cur("shop") + '" href="shop.html" aria-expanded="false" aria-controls="mega-shop" data-mega="mega-shop">Shop ' + I.chev + "</a>" +
        "</nav>" +
        '<a class="logo" href="index.html" aria-label="The Wine Room home"><img src="assets/twr-wordmark.png" alt="The Wine Room"></a>' +
        '<div class="header-tools">' +
          '<span class="nav-link soon" role="link" aria-disabled="true" tabindex="0">Contact us</span>' +
          '<span class="icon-btn soon hide-sm" role="link" aria-disabled="true" tabindex="0" aria-label="Search">' + I.search + "</span>" +
          '<span class="icon-btn soon hide-sm" role="link" aria-disabled="true" tabindex="0" aria-label="My account">' + I.account + "</span>" +
          '<button class="icon-btn cart-open" type="button" aria-label="Open cart" aria-controls="cart-drawer" aria-expanded="false">' + I.cart + '<span class="cart-count">0</span></button>' +
          '<button class="icon-btn menu-toggle" type="button" aria-label="Open menu" aria-controls="mobile-panel" aria-expanded="false">' + I.menu + "</button>" +
        "</div>" +
      "</div>" +

      // Mega: Wine cellars
      '<div class="mega mega--cellars" id="mega-cellars" role="region" aria-label="Wine cellars menu">' +
        '<div class="mega-inner">' +
          '<div class="mega-col">' +
            "<h3>" + L("Wine cellars", null) + "</h3>" + list(CELLARS) +
            "<h3>Resources</h3>" + list([["Our brochures", null], ["Book a showroom visit", "mailto:info@thewineroom.co.za?subject=Showroom%20visit"]]) +
          "</div>" +
          '<a class="mega-feature mega-feature--tall soon" role="link" aria-disabled="true" tabindex="0"><img src="assets/custom-cellar.jpg" alt="Custom timber wine cellar with diagonal racking and a granite tasting table"><span class="eyebrow">Custom wine cellars</span><p>Designed and built around your collection and your space.</p></a>' +
          '<a class="mega-feature mega-feature--tall soon" role="link" aria-disabled="true" tabindex="0"><img src="assets/spiral-cellar.jpg" alt="Open spiral cellar hatch set into a kitchen floor"><span class="eyebrow">Spiral cellars</span><p>A full cellar beneath the floor, wherever you have the room.</p></a>' +
          '<a class="mega-feature mega-feature--tall soon" role="link" aria-disabled="true" tabindex="0"><img src="assets/glass-cellar-lounge.jpg" alt="Glass-fronted wine wall in a lounge at dusk"><span class="eyebrow">Wine cellar gallery</span><p>Projects we’ve designed and installed.</p></a>' +
        "</div>" +
      "</div>" +

      // Mega: Shop
      '<div class="mega mega--shop" id="mega-shop" role="region" aria-label="Shop menu">' +
        '<div class="mega-inner">' +
          '<div class="mega-col"><h3>' + L("Wine", null) + "</h3>" + list(SHOP.wine) + L("Shop home", "shop.html", "text-link") + "</div>" +
          '<div class="mega-col"><h3>' + L("Appliances", "collection.html") + "</h3>" + list(SHOP.appliances) + "</div>" +
          '<div class="mega-col"><h3>' + L("Accessories", null) + "</h3>" + list(SHOP.accessories) + "</div>" +
          '<div class="mega-col"><h3>Shop by brand</h3>' + list(SHOP.brands) + L("All brands", null, "text-link") + "</div>" +
          '<a class="mega-feature" href="collection.html"><img src="assets/bottles-fridge.png" alt="Bottles of red wine being drawn from a wine fridge shelf"><span class="eyebrow">Appliances</span><p>Wine fridges for every collection, from a single shelf to a full wall.</p></a>' +
        "</div>" +
      "</div>" +
    "</header>" +
    '<div class="mega-scrim" aria-hidden="true"></div>';

  // ---------- Mobile panel ----------
  const msub = (title, items) => "<h4>" + title + "</h4>" + list(items);
  const mobile =
    '<div class="mobile-panel" id="mobile-panel" role="dialog" aria-modal="true" aria-label="Menu">' +
      '<div class="mobile-panel-top"><a class="logo" href="index.html"><img src="assets/twr-wordmark.png" alt="The Wine Room"></a>' +
      '<button class="icon-btn menu-close" type="button" aria-label="Close menu">' + I.close + "</button></div>" +
      '<ul class="m-nav">' +
        '<li><a href="index.html">Home</a></li>' +
        '<li><a href="wine-experiences.html">Wine experiences</a></li>' +
        '<li><details><summary>Wine cellars ' + I.chev + '</summary><div class="m-sub">' + list(CELLARS) + "</div></details></li>" +
        '<li><details><summary>Shop ' + I.chev + '</summary><div class="m-sub">' + '<ul><li><a href="shop.html">Shop home</a></li></ul>' +
          msub("Wine", SHOP.wine) + msub("Appliances", SHOP.appliances) + msub("Accessories", SHOP.accessories) + msub("Shop by brand", SHOP.brands) +
        "</div></details></li>" +
      "</ul>" +
      '<ul class="m-secondary">' + SMALL.map((i) => "<li>" + L(i[0], i[1]) + "</li>").join("") + "</ul>" +
    "</div>";

  // ---------- Footer ----------
  const footer =
    '<footer class="site-footer"><div class="container">' +
      '<div class="footer-top">' +
        '<div class="footer-brand"><img src="assets/twr-lockup-ivory.png" alt="The Wine Room — premium wines, cellars and accessories"><p>Taste, collect and display. A showroom for wine lovers, with tastings, bespoke cellars and everything for the table.</p></div>' +
        '<div class="footer-cols">' +
          "<div><h3>Shop</h3>" + list([["Wine", null], ["Wine displays", null], ["Appliances", "collection.html"], ["Accessories", null], ["Shop by brand", null]]) + "</div>" +
          "<div><h3>Wine cellars</h3>" + list(CELLARS) + "</div>" +
          "<div><h3>Visit</h3>" + list([["Wine experiences", "wine-experiences.html"], ["[Showroom address]", null], ["[Opening hours]", null]]) + "</div>" +
          "<div><h3>Help</h3>" + list(SMALL) + "</div>" +
        "</div>" +
      "</div>" +
      '<div class="footer-bottom"><span>&copy; 2026 The Wine Room</span>' +
        "<ul>" + SMALL.map((i) => "<li>" + L(i[0], i[1]) + "</li>").join("") + "</ul></div>" +
    "</div></footer>" +
    '<div class="toast" role="status" aria-live="polite"></div>';

  // ---------- Newsletter band (above the footer on every page except home) ----------
  // Applies automatically to every new page that loads site.js (Wine cellars, each
  // cellar page, etc.). The home page keeps its own newsletter + WhatsApp section.
  const newsletter =
    '<section class="nl-band" id="newsletter" aria-labelledby="nl-title"><div class="container center">' +
      '<p class="nl-line" id="nl-title">' + (document.body.dataset.nlLine || "Be the first to know about tastings, wine evenings and new releases.") + '</p>' +
      '<form class="nl-form" data-demo>' +
        '<label class="visually-hidden" for="nl-name">Name</label><input class="input" id="nl-name" type="text" autocomplete="name" placeholder="Name">' +
        '<label class="visually-hidden" for="nl-email">Email address</label><input class="input" id="nl-email" type="email" autocomplete="email" placeholder="Email address" required>' +
        '<button class="btn btn--secondary" type="submit">Subscribe</button>' +
      "</form>" +
      '<p class="caption nl-fine">By subscribing, you agree to receive marketing communications from The Wine Room. Prefer WhatsApp? <a href="https://chat.whatsapp.com/K4YyiPBtMH00wcnxkJLRa4" target="_blank" rel="noopener">Join our community</a>.</p>' +
    "</div></section>";

  document.getElementById("site-header").outerHTML = header + mobile;
  document.getElementById("site-footer").outerHTML = (page === "home" || document.body.dataset.nl === "off" ? "" : newsletter) + footer;

  // ---------- Mega menu behaviour ----------
  const triggers = document.querySelectorAll("[data-mega]");
  const scrim = document.querySelector(".mega-scrim");
  let closeTimer;

  function closeAll() {
    triggers.forEach((t) => {
      t.setAttribute("aria-expanded", "false");
      document.getElementById(t.dataset.mega).classList.remove("is-open");
    });
    scrim.classList.remove("is-open");
  }
  function open(t) {
    clearTimeout(closeTimer);
    triggers.forEach((o) => {
      if (o !== t) {
        o.setAttribute("aria-expanded", "false");
        document.getElementById(o.dataset.mega).classList.remove("is-open");
      }
    });
    t.setAttribute("aria-expanded", "true");
    document.getElementById(t.dataset.mega).classList.add("is-open");
    scrim.classList.add("is-open");
  }
  const hoverable = window.matchMedia("(hover: hover)").matches;

  triggers.forEach((t) => {
    const panel = document.getElementById(t.dataset.mega);
    t.addEventListener("click", (e) => {
      // "Shop" is a real link: on mouse devices a click goes to the shop home (hover opens the menu);
      // on touch screens the first tap opens the menu and a second tap follows the link.
      if (t.tagName === "A" && (hoverable || t.getAttribute("aria-expanded") === "true")) return;
      e.preventDefault();
      t.getAttribute("aria-expanded") === "true" ? closeAll() : open(t);
    });
    if (hoverable) {
      t.addEventListener("mouseenter", () => open(t));
      [t, panel].forEach((el) => {
        el.addEventListener("mouseleave", () => { closeTimer = setTimeout(closeAll, 180); });
        el.addEventListener("mouseenter", () => clearTimeout(closeTimer));
      });
    }
  });
  document.querySelectorAll(".main-nav > a:not([data-mega]), .logo, .header-tools > *").forEach((el) => {
    if (hoverable) el.addEventListener("mouseenter", () => { closeTimer = setTimeout(closeAll, 120); });
  });
  scrim.addEventListener("click", closeAll);
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") { closeAll(); closeMobile(); } });

  // ---------- Mobile menu ----------
  const panel = document.getElementById("mobile-panel");
  const toggle = document.querySelector(".menu-toggle");
  function closeMobile() {
    panel.classList.remove("is-open");
    toggle.setAttribute("aria-expanded", "false");
    document.body.style.overflow = "";
  }
  toggle.addEventListener("click", () => {
    panel.classList.add("is-open");
    toggle.setAttribute("aria-expanded", "true");
    document.body.style.overflow = "hidden";
    panel.querySelector(".menu-close").focus();
  });
  panel.querySelector(".menu-close").addEventListener("click", () => { closeMobile(); toggle.focus(); });

  // ---------- Links to pages not built yet: do nothing on click ----------
  const toast = document.querySelector(".toast");
  let toastTimer;
  function soon(e) {
    const el = e.target.closest(".soon");
    if (!el) return;
    if (e.type === "keydown" && e.key !== "Enter" && e.key !== " ") return;
    e.preventDefault();
  }
  document.addEventListener("click", soon);
  document.addEventListener("keydown", soon);

  // ---------- Forms (mockup only: show a thank-you note) ----------
  document.querySelectorAll("form[data-demo]").forEach((f) => {
    f.addEventListener("submit", (e) => {
      e.preventDefault();
      const ok = f.querySelector(".form-success") || f.parentElement.querySelector(".form-success");
      if (ok) { ok.classList.add("is-shown"); ok.focus && ok.focus(); }
      else {
        toast.textContent = "Thank you — you’re on the list.";
        toast.classList.add("is-shown");
        clearTimeout(toastTimer);
        toastTimer = setTimeout(() => toast.classList.remove("is-shown"), 2600);
      }
      f.reset();
    });
  });

  // ---------- Small page helpers ----------
  // Single-choice option buttons (product options, gallery thumbs)
  document.querySelectorAll("[data-choice]").forEach((group) => {
    const attr = group.dataset.choice; // "aria-pressed" or "aria-current"
    group.addEventListener("click", (e) => {
      const b = e.target.closest("button");
      if (!b) return;
      group.querySelectorAll("button").forEach((x) => x.setAttribute(attr, "false"));
      b.setAttribute(attr, "true");
      const out = document.getElementById(group.dataset.output || "");
      if (out) out.textContent = b.dataset.value || b.textContent;
    });
  });

  // Quantity stepper
  document.querySelectorAll(".qty").forEach((q) => {
    const input = q.querySelector("input");
    q.addEventListener("click", (e) => {
      const b = e.target.closest("button");
      if (!b) return;
      const v = Math.max(1, (parseInt(input.value, 10) || 1) + (b.dataset.step === "up" ? 1 : -1));
      input.value = v;
    });
  });

  // Mobile filter toggle on collection page
  const ft = document.querySelector(".filter-toggle");
  if (ft) {
    const filters = document.getElementById(ft.getAttribute("aria-controls"));
    ft.addEventListener("click", () => {
      const openNow = filters.classList.toggle("is-open");
      ft.setAttribute("aria-expanded", String(openNow));
      ft.textContent = openNow ? "Hide filters" : "Filter";
    });
  }

  // ---------- Cart drawer (mock-up: stored in the browser so it carries across pages) ----------
  const fmt = (n) => "R " + Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, " ");
  const toNum = (t) => parseInt(String(t).replace(/[^\d–-]/g, " ").trim().split(/\s+/).join("").split(/[–-]/)[0], 10) || 0;
  const KEY = "twr-cart";
  let cart;
  try { cart = JSON.parse(localStorage.getItem(KEY)); } catch (e) { cart = null; }
  if (!Array.isArray(cart)) {
    cart = [
      { name: "Riedel Sommelier Bordeaux Grand Cru", price: 1495, img: "assets/products/riedel-sommelier-bordeaux-grand-cru.jpg", qty: 1 },
      { name: "Coravin Aerator", price: 1600, img: "assets/products/coravin-aerator.jpg", qty: 1 }
    ];
  }
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(cart)); } catch (e) {} };

  document.body.insertAdjacentHTML("beforeend",
    '<div class="drawer-scrim" data-drawer-close></div>' +
    '<aside class="drawer" id="cart-drawer" role="dialog" aria-modal="true" aria-labelledby="cart-title">' +
      '<div class="drawer-head"><h2 id="cart-title">Your cart <span class="cart-title-n"></span></h2>' +
      '<button class="drawer-close" type="button" aria-label="Close cart" data-drawer-close><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5.5 5.5l13 13M18.5 5.5l-13 13"/></svg></button></div>' +
      '<div class="drawer-body cart-body"></div>' +
      '<div class="drawer-foot cart-foot">' +
        '<p class="cart-sub"><span>Subtotal</span><span class="cart-subtotal"></span></p>' +
        '<p class="cart-note">VAT included. Delivery calculated at checkout.</p>' +
        '<div class="cart-foot-btns"><button class="dbtn dbtn--solid" type="button">Checkout</button>' +
        '<button class="drawer-link" type="button" data-drawer-close>Continue shopping</button></div>' +
      "</div>" +
    "</aside>");

  const drawerScrim = document.querySelector(".drawer-scrim");
  const cartDrawer = document.getElementById("cart-drawer");
  const cartBody = cartDrawer.querySelector(".cart-body");
  const cartFoot = cartDrawer.querySelector(".cart-foot");
  const cartBtn = document.querySelector(".cart-open");
  let openDrawer = null, lastFocus = null;

  function renderCart() {
    const count = cart.reduce((n, l) => n + l.qty, 0);
    document.querySelectorAll(".cart-count").forEach((c) => { c.textContent = count; c.hidden = count === 0; });
    cartBtn.setAttribute("aria-label", "Open cart, " + count + (count === 1 ? " item" : " items"));
    cartDrawer.querySelector(".cart-title-n").textContent = count ? "(" + count + ")" : "";
    if (!cart.length) {
      cartBody.innerHTML = '<div class="cart-empty"><p>Your cart is empty.</p><a class="dbtn dbtn--outline" href="shop.html">Shop now</a></div>';
      cartFoot.hidden = true;
      return;
    }
    cartFoot.hidden = false;
    cartBody.innerHTML = cart.map((l, i) =>
      '<div class="cart-line">' +
        '<img src="' + l.img + '" alt="">' +
        '<div><p class="cart-line-name">' + l.name + '</p><p class="cart-line-unit">' + fmt(l.price) + "</p>" +
          '<div class="cart-line-qty"><button type="button" data-q="-1" data-i="' + i + '" aria-label="Decrease quantity of ' + l.name + '">&minus;</button>' +
          '<span aria-live="polite">' + l.qty + '</span><button type="button" data-q="1" data-i="' + i + '" aria-label="Increase quantity of ' + l.name + '">+</button></div></div>' +
        '<div class="cart-line-right"><p class="cart-line-total">' + fmt(l.price * l.qty) + '</p><button class="cart-line-remove" type="button" data-rm="' + i + '">Remove</button></div>' +
      "</div>").join("");
    cartDrawer.querySelector(".cart-subtotal").textContent = fmt(cart.reduce((n, l) => n + l.price * l.qty, 0));
  }

  function openDrawerEl(d, from) {
    closeAll();
    lastFocus = from || document.activeElement;
    openDrawer = d;
    d.classList.add("is-open"); drawerScrim.classList.add("is-open");
    document.body.style.overflow = "hidden";
    if (d === cartDrawer) cartBtn.setAttribute("aria-expanded", "true");
    setTimeout(() => d.querySelector(".drawer-close").focus(), 50);
  }
  function closeDrawer() {
    if (!openDrawer) return;
    openDrawer.classList.remove("is-open"); drawerScrim.classList.remove("is-open");
    document.body.style.overflow = "";
    cartBtn.setAttribute("aria-expanded", "false");
    openDrawer = null;
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }
  window.TWR_DRAWER = { open: openDrawerEl, close: closeDrawer };

  cartBtn.addEventListener("click", () => openDrawerEl(cartDrawer, cartBtn));
  document.addEventListener("click", (e) => { if (e.target.closest("[data-drawer-close]")) closeDrawer(); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeDrawer(); });

  cartBody.addEventListener("click", (e) => {
    const q = e.target.closest("[data-q]"), rm = e.target.closest("[data-rm]");
    if (q) { const l = cart[+q.dataset.i]; l.qty += +q.dataset.q; if (l.qty < 1) cart.splice(+q.dataset.i, 1); }
    else if (rm) cart.splice(+rm.dataset.rm, 1);
    else return;
    save(); renderCart();
  });

  function addToCart(item, from) {
    const hit = cart.find((l) => l.name === item.name);
    if (hit) hit.qty += item.qty; else cart.push(item);
    save(); renderCart(); openDrawerEl(cartDrawer, from);
  }
  window.TWR_CART = { add: addToCart };

  // "+ Add" on product cards
  document.querySelectorAll("[data-add]").forEach((b) => {
    b.addEventListener("click", () => {
      const card = b.closest(".sp-card, .product");
      if (!card) return;
      const name = (card.querySelector(".sp-card-name, .product-name") || {}).textContent || "Product";
      addToCart({
        name: name.trim(),
        price: toNum((card.querySelector(".sp-card-price, .price") || {}).textContent || "0"),
        img: (card.querySelector("img") || {}).getAttribute ? card.querySelector("img").getAttribute("src") : "",
        qty: 1
      }, b);
    });
  });

  renderCart();
})();
