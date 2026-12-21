/* ==========================================================================
   KHIBZ — shared site logic
   Header/footer, cart (saved in the browser), search, quick view, cards.
   Store data lives in catalog.js.
   ========================================================================== */
(function () {
  "use strict";

  const S = window.KHIBZ_SETTINGS;
  const PRODUCTS = window.KHIBZ_PRODUCTS;
  const COLLECTIONS = window.KHIBZ_COLLECTIONS.filter((c) => PRODUCTS.some((p) => p.collections.includes(c.slug)));
  const CART_KEY = "khibz-cart-v1";

  /* ---------------- helpers ---------------- */
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const money = (n) => `${S.currency} ${Math.round(n).toLocaleString(S.locale || "en-PK")}`;

  /** Build an image URL from a catalogue media entry. ratio = height / width */
  function img(m, w = 800, ratio = 4 / 3) {
    if (!m || !m.img) return "";
    const src = m.img;
    if (/^(https?:|\/|\.|assets\/|data:)/.test(src)) return src;
    const h = Math.round(w * ratio);
    const p = new URLSearchParams({
      auto: "format", fit: "crop", crop: "focalpoint",
      "fp-x": m.fx ?? 0.5, "fp-y": m.fy ?? 0.5, "fp-z": m.z ?? 1,
      w, h, q: 72
    });
    return `https://images.unsplash.com/photo-${src}?${p}`;
  }

  const byId = (id) => PRODUCTS.find((p) => p.id === id);
  const collection = (slug) => COLLECTIONS.find((c) => c.slug === slug);
  const productsIn = (slug) => PRODUCTS.filter((p) => p.collections.includes(slug));
  const totalStock = (p) => Object.values(p.stock || {}).reduce((a, b) => a + b, 0);
  const discountPct = (p) => (p.compareAt && p.compareAt > p.price ? Math.round((1 - p.price / p.compareAt) * 100) : 0);
  const firstAvailableSize = (p) => S.sizes.find((s) => (p.stock?.[s] || 0) > 0);

  function priceHTML(p) {
    const off = discountPct(p);
    if (!off) return `<div class="price"><span>${money(p.price)}</span></div>`;
    return `<div class="price"><span class="price__now--sale">${money(p.price)}</span><del>${money(p.compareAt)}</del><span class="price__off">${off}% off</span></div>`;
  }

  function stockInfo(p, size) {
    if (!size) {
      const t = totalStock(p);
      if (t === 0) return { cls: "stock--out", text: "Sold out" };
      return { cls: "", text: "In stock" };
    }
    const n = p.stock?.[size] || 0;
    if (n === 0) return { cls: "stock--out", text: `Size ${size} is sold out` };
    if (n <= 2) return { cls: "stock--low", text: `Only ${n} left in size ${size}` };
    return { cls: "", text: `In stock in size ${size}` };
  }

  /* ---------------- icons ---------------- */
  const ICON = {
    search: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5L21 21"/></svg>',
    bag: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 8h14l-1 13H6L5 8z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/></svg>',
    menu: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 8h18M3 16h18"/></svg>',
    close: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 5l14 14M19 5L5 19"/></svg>',
    wa: '<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.3"><path d="M4 20l1.3-4A8 8 0 1 1 8.4 19z"/><path d="M9 9.5c.3 2 2 3.8 4.5 4.6l1.2-1.2 1.8.8-.4 1.6c-3.6.3-7.6-3.4-7.6-7l1.6-.4.8 1.8z"/></svg>'
  };

  /* ---------------- header / footer ---------------- */
  const page = document.body.dataset.page || "";
  const NAV = [
    { href: "shop.html", label: "Shop", key: "shop" },
    { href: "collections.html", label: "Collections", key: "collections" },
    { href: "story.html", label: "Our Story", key: "story" },
    { href: "contact.html", label: "Contact", key: "contact" }
  ];
  const isCurrent = (k) => k === page || (k === "collections" && page === "collection") || (k === "shop" && page === "product");

  function renderChrome() {
    const head = $("#site-header");
    if (head) {
      head.outerHTML = `
      ${S.announcement ? `<div class="announce">${esc(S.announcement)}</div>` : ""}
      <header class="header" id="header">
        <div class="wrap header__inner">
          <nav class="nav" aria-label="Main">
            ${NAV.map((n) => `<a href="${n.href}"${isCurrent(n.key) ? ' aria-current="page"' : ""}>${n.label}</a>`).join("")}
          </nav>
          <button class="icon-btn menu-btn" data-open-menu aria-label="Open menu">${ICON.menu}</button>
          <a href="index.html" class="logo" aria-label="KHIBZ home">KHIBZ</a>
          <div class="header__tools">
            <button class="icon-btn" data-open-search aria-label="Search">${ICON.search}</button>
            <button class="icon-btn" data-open-cart aria-label="Open shopping bag">${ICON.bag}<span class="cart-count" data-count="0">0</span></button>
          </div>
        </div>
      </header>
      <div class="mobile-menu" id="mobile-menu" aria-hidden="true">
        <div class="mobile-menu__top">
          <span class="logo">KHIBZ</span>
          <button class="icon-btn" data-close-menu aria-label="Close menu">${ICON.close}</button>
        </div>
        <nav aria-label="Mobile">
          <a href="index.html">Home</a>
          ${NAV.map((n) => `<a href="${n.href}">${n.label}</a>`).join("")}
        </nav>
        <div class="mobile-menu__foot">
          <p>${esc(S.tagline)}</p>
          <p><a href="https://wa.me/${S.whatsapp}" target="_blank" rel="noopener">WhatsApp ${esc(S.phone)}</a><br>@${esc(S.instagram)}</p>
        </div>
      </div>`;
    }

    const foot = $("#site-footer");
    if (foot) {
      foot.outerHTML = `
      <section class="newsletter section" aria-labelledby="nl-title">
        <div class="wrap newsletter__grid">
          <div>
            <h2 id="nl-title">Letters from KHIBZ</h2>
            <p class="muted" style="margin-top:14px;max-width:40ch">New collections, studio notes and early access, sent occasionally.</p>
          </div>
          <div>
            <form class="newsletter__form" data-newsletter novalidate>
              <label class="visually-hidden" for="nl-email">Email address</label>
              <input id="nl-email" type="email" name="email" placeholder="Your email address" autocomplete="email" required>
              <button type="submit">Subscribe</button>
            </form>
            <p class="newsletter__note" aria-live="polite"></p>
          </div>
        </div>
      </section>
      <footer class="footer">
        <div class="wrap">
          <div class="footer__top">
            <div class="footer__brand">
              <a href="index.html" class="logo">KHIBZ</a>
              <p>${esc(S.tagline)} Contemporary modest wear, rooted in Pakistani heritage.</p>
            </div>
            <div>
              <h4>Shop</h4>
              <ul>
                <li><a href="shop.html">Shop all</a></li>
                ${COLLECTIONS.slice(0, 5).map((c) => `<li><a href="collection.html?c=${c.slug}">${esc(c.short)}</a></li>`).join("")}
              </ul>
            </div>
            <div>
              <h4>House</h4>
              <ul>
                <li><a href="story.html">Our story</a></li>
                <li><a href="collections.html">Collections</a></li>
                <li><a href="contact.html">Contact</a></li>
                <li><a href="checkout.html">Checkout</a></li>
              </ul>
            </div>
            <div>
              <h4>Contact</h4>
              <ul>
                <li><a href="https://wa.me/${S.whatsapp}" target="_blank" rel="noopener">WhatsApp</a></li>
                <li><a href="mailto:${esc(S.email)}">${esc(S.email)}</a></li>
                <li><a href="${esc(S.instagramUrl)}" target="_blank" rel="noopener">Instagram @${esc(S.instagram)}</a></li>
                <li><span style="color:rgba(227,216,200,.55)">${esc(S.city)}</span></li>
              </ul>
            </div>
          </div>
          <div class="footer__bottom">
            <span>© ${new Date().getFullYear()} KHIBZ. All rights reserved.</span>
            <span>Some editorial photography via Unsplash.</span>
          </div>
        </div>
      </footer>`;
    }

    // overlays
    document.body.insertAdjacentHTML("beforeend", `
      <div class="scrim" data-scrim></div>
      <aside class="drawer" id="cart-drawer" aria-label="Shopping bag" aria-hidden="true" tabindex="-1">
        <div class="drawer__head"><h2>Your bag</h2><button class="icon-btn" data-close-cart aria-label="Close bag">${ICON.close}</button></div>
        <div class="drawer__body" data-cart-lines></div>
        <div class="drawer__foot" data-cart-foot></div>
      </aside>
      <div class="modal" id="quick-view" role="dialog" aria-modal="true" aria-label="Quick view" aria-hidden="true">
        <div class="modal__box" data-qv-box></div>
      </div>
      <div class="search" id="search" role="dialog" aria-modal="true" aria-label="Search" aria-hidden="true">
        <div class="wrap">
          <form class="search__bar" action="shop.html" role="search">
            <label class="visually-hidden" for="search-input">Search products</label>
            <input id="search-input" name="q" type="search" placeholder="Search kurtas, co-ords, colours…" autocomplete="off">
            <button type="button" class="icon-btn" data-close-search aria-label="Close search">${ICON.close}</button>
          </form>
          <div class="search__suggest">
            ${COLLECTIONS.map((c) => `<a class="chip" href="collection.html?c=${c.slug}">${esc(c.short)}</a>`).join("")}
          </div>
          <div class="search__results" data-search-results></div>
        </div>
      </div>
      <div class="toast" role="status" aria-live="polite"></div>`);
  }

  /* ---------------- product card ---------------- */
  function card(p) {
    const off = discountPct(p);
    const out = totalStock(p) === 0;
    const a = p.images[0], b = p.images[1] || p.images[0];
    return `
    <article class="card" data-product="${p.id}">
      <div class="card__top">
      <a href="product.html?id=${p.id}" class="card__media" aria-label="${esc(p.name)}">
        <img src="${img(a, 640)}" alt="${esc(p.name)}" loading="lazy">
        ${b !== a ? `<img src="${img(b, 640)}" alt="" loading="lazy" aria-hidden="true">` : ""}
        <span class="card__badges">
          ${out ? '<span class="badge badge--out">Sold out</span>' : ""}
          ${!out && off ? `<span class="badge badge--sale">−${off}%</span>` : ""}
          ${!out && p.isNew ? '<span class="badge">New</span>' : ""}
        </span>
      </a>
      <div class="card__actions">
        <button class="card__btn" data-quick="${p.id}">Quick view</button>
        <button class="card__btn card__btn--dark" data-pick-size="${p.id}" ${out ? "disabled" : ""}>${out ? "Sold out" : "Add to bag"}</button>
      </div>
      <div class="card__sizes" data-sizes-for="${p.id}">
        <p><span>Select a size</span><button data-close-sizes aria-label="Close size picker">✕</button></p>
        <div class="sizes">
          ${S.sizes.map((s) => `<button class="size" data-add="${p.id}" data-size="${s}" ${(p.stock?.[s] || 0) === 0 ? "disabled" : ""}>${s}</button>`).join("")}
        </div>
      </div>
      </div>
      <div class="card__body">
        <h3 class="card__name"><a href="product.html?id=${p.id}">${esc(p.name)}</a></h3>
        <div class="card__meta">
          ${priceHTML(p)}
          ${p.colors && p.colors.length > 1 ? `<span class="swatches" aria-label="${p.colors.length} colours">${p.colors.map((c) => `<span class="swatch-dot" style="background:${c.hex}" title="${esc(c.name)}"></span>`).join("")}</span>` : ""}
        </div>
      </div>
    </article>`;
  }

  /* ---------------- cart store ---------------- */
  const Cart = {
    items: [],
    load() {
      try { this.items = JSON.parse(localStorage.getItem(CART_KEY)) || []; } catch (e) { this.items = []; }
      // drop items whose product no longer exists
      this.items = this.items.filter((i) => byId(i.id));
    },
    save() {
      try { localStorage.setItem(CART_KEY, JSON.stringify(this.items)); } catch (e) { /* storage unavailable */ }
      document.dispatchEvent(new CustomEvent("cart:change"));
    },
    key: (id, size, color) => `${id}|${size}|${color || ""}`,
    add(id, size, color, qty = 1) {
      const p = byId(id);
      if (!p) return false;
      color = color || p.colors?.[0]?.name || "";
      const max = p.stock?.[size] || 0;
      const k = this.key(id, size, color);
      const line = this.items.find((i) => i.key === k);
      const current = line ? line.qty : 0;
      const next = Math.min(max, current + qty);
      if (next <= current) { toast(max === 0 ? `Size ${size} is sold out` : `Only ${max} available in size ${size}`); return false; }
      if (line) line.qty = next; else this.items.push({ key: k, id, size, color, qty: next });
      this.save();
      return true;
    },
    setQty(k, qty) {
      const line = this.items.find((i) => i.key === k);
      if (!line) return;
      const max = byId(line.id)?.stock?.[line.size] || 0;
      if (qty > max) toast(`Only ${max} available in size ${line.size}`);
      line.qty = Math.max(1, Math.min(max, qty));
      this.save();
    },
    remove(k) { this.items = this.items.filter((i) => i.key !== k); this.save(); },
    clear() { this.items = []; this.save(); },
    count() { return this.items.reduce((a, i) => a + i.qty, 0); },
    lines() { return this.items.map((i) => ({ ...i, product: byId(i.id) })).filter((l) => l.product); },
    subtotal() { return this.lines().reduce((a, l) => a + l.product.price * l.qty, 0); },
    delivery() {
      const sub = this.subtotal();
      if (!sub) return 0;
      return S.freeDeliveryFrom && sub >= S.freeDeliveryFrom ? 0 : S.deliveryFee;
    },
    total() { return this.subtotal() + this.delivery(); }
  };

  function lineHTML(l, editable = true) {
    const p = l.product;
    return `
    <div class="line">
      <a href="product.html?id=${p.id}" class="line__img"><img src="${img(p.images[0], 200)}" alt="${esc(p.name)}"></a>
      <div>
        <a href="product.html?id=${p.id}" class="line__name">${esc(p.name)}</a>
        <div class="line__opts">Size ${esc(l.size)}${l.color ? ` / ${esc(l.color)}` : ""}</div>
        <div class="line__row">
          ${editable ? `
          <div class="qty qty--sm">
            <button data-line-dec="${esc(l.key)}" aria-label="Decrease quantity">−</button>
            <input type="number" min="1" value="${l.qty}" data-line-qty="${esc(l.key)}" aria-label="Quantity">
            <button data-line-inc="${esc(l.key)}" aria-label="Increase quantity">+</button>
          </div>` : `<span class="small muted">Qty ${l.qty}</span>`}
          <span>${money(p.price * l.qty)}</span>
        </div>
        ${editable ? `<button class="line__remove" data-line-remove="${esc(l.key)}">Remove</button>` : ""}
      </div>
    </div>`;
  }

  function renderCart() {
    $$(".cart-count").forEach((el) => { const n = Cart.count(); el.textContent = n; el.dataset.count = n; });
    const body = $("[data-cart-lines]"), foot = $("[data-cart-foot]");
    if (!body) return;
    const lines = Cart.lines();
    if (!lines.length) {
      body.innerHTML = `<div class="cart-empty"><h3>Your bag is empty</h3><p>Browse the collections and add a piece you love.</p><a href="shop.html" class="btn">Shop the collection</a></div>`;
      foot.innerHTML = "";
      return;
    }
    body.innerHTML = lines.map((l) => lineHTML(l)).join("");
    const sub = Cart.subtotal(), del = Cart.delivery();
    const remain = S.freeDeliveryFrom ? Math.max(0, S.freeDeliveryFrom - sub) : 0;
    const pct = S.freeDeliveryFrom ? Math.min(100, (sub / S.freeDeliveryFrom) * 100) : 100;
    foot.innerHTML = `
      ${S.freeDeliveryFrom ? `<p class="delivery-hint">${remain ? `Add ${money(remain)} more for free delivery.` : "Your order qualifies for free delivery."}</p><div class="progress"><span style="width:${pct}%"></span></div>` : ""}
      <div class="row"><span>Subtotal</span><span>${money(sub)}</span></div>
      <div class="row"><span>Delivery</span><span>${del ? money(del) : "Free"}</span></div>
      <div class="row row--total"><span>Total</span><span>${money(sub + del)}</span></div>
      <a href="checkout.html" class="btn btn--block">Checkout</a>
      <button class="btn btn--ghost btn--block" data-close-cart>Continue shopping</button>`;
  }

  /* ---------------- overlays ---------------- */
  let lastFocus = null;
  const scrim = () => $("[data-scrim]");
  function openLayer(el, focusEl) {
    closeAll();
    lastFocus = document.activeElement;
    el.classList.add("is-open");
    el.setAttribute("aria-hidden", "false");
    if (el.id !== "search" && el.id !== "mobile-menu") scrim().classList.add("is-open");
    document.documentElement.style.overflow = "hidden";
    setTimeout(() => (focusEl || el).focus?.(), 60);
  }
  function closeAll() {
    $$(".drawer.is-open, .modal.is-open, .search.is-open, .mobile-menu.is-open").forEach((el) => { el.classList.remove("is-open"); el.setAttribute("aria-hidden", "true"); });
    scrim()?.classList.remove("is-open");
    document.documentElement.style.overflow = "";
    if (lastFocus && document.contains(lastFocus)) lastFocus.focus?.();
    lastFocus = null;
  }
  const openCart = () => { renderCart(); openLayer($("#cart-drawer")); };

  /* ---------------- quick view ---------------- */
  function openQuickView(id) {
    const p = byId(id);
    if (!p) return;
    const box = $("[data-qv-box]");
    const state = { size: firstAvailableSize(p), color: p.colors?.[0]?.name, qty: 1 };
    const draw = () => {
      const st = stockInfo(p, state.size);
      box.innerHTML = `
        <button class="icon-btn modal__close" data-close-modal aria-label="Close quick view">${ICON.close}</button>
        <div class="modal__media"><img src="${img(p.images[0], 800)}" alt="${esc(p.name)}"></div>
        <div class="modal__info">
          <h2>${esc(p.name)}</h2>
          ${priceHTML(p)}
          ${p.colors?.length ? `<div class="opt"><div class="opt__label">Colour <span>${esc(state.color)}</span></div><div class="colors">${p.colors.map((c) => `<button class="color" style="background:${c.hex}" aria-label="${esc(c.name)}" aria-pressed="${c.name === state.color}" data-qv-color="${esc(c.name)}"></button>`).join("")}</div></div>` : ""}
          <div class="opt"><div class="opt__label">Size <span>${state.size || "Sold out"}</span></div>
            <div class="sizes">${S.sizes.map((s) => `<button class="size" data-qv-size="${s}" aria-pressed="${s === state.size}" ${(p.stock?.[s] || 0) === 0 ? "disabled" : ""}>${s}</button>`).join("")}</div>
          </div>
          <p class="stock ${st.cls}">${st.text}</p>
          <div class="buy-row">
            <div class="qty"><button data-qv-dec aria-label="Decrease quantity">−</button><input type="number" value="${state.qty}" min="1" data-qv-qty aria-label="Quantity"><button data-qv-inc aria-label="Increase quantity">+</button></div>
            <button class="btn" data-qv-add ${state.size ? "" : "disabled"}>Add to bag</button>
          </div>
          <a class="link" href="product.html?id=${p.id}">View full details</a>
        </div>`;
    };
    box.onclick = (e) => {
      const t = e.target.closest("button");
      if (!t) return;
      const max = p.stock?.[state.size] || 1;
      if (t.dataset.qvSize) { state.size = t.dataset.qvSize; state.qty = Math.min(state.qty, p.stock[state.size]); draw(); }
      else if (t.dataset.qvColor) { state.color = t.dataset.qvColor; draw(); }
      else if (t.hasAttribute("data-qv-dec")) { state.qty = Math.max(1, state.qty - 1); draw(); }
      else if (t.hasAttribute("data-qv-inc")) { state.qty = Math.min(max, state.qty + 1); draw(); }
      else if (t.hasAttribute("data-qv-add")) {
        if (Cart.add(p.id, state.size, state.color, state.qty)) { closeAll(); openCart(); }
      }
    };
    box.onchange = (e) => {
      if (e.target.matches("[data-qv-qty]")) { state.qty = Math.max(1, Math.min(p.stock?.[state.size] || 1, parseInt(e.target.value, 10) || 1)); draw(); }
    };
    draw();
    openLayer($("#quick-view"), box.querySelector("[data-close-modal]"));
  }

  /* ---------------- search ---------------- */
  function searchProducts(q) {
    q = q.trim().toLowerCase();
    if (!q) return [];
    const words = q.split(/\s+/);
    return PRODUCTS.filter((p) => {
      const hay = [p.name, p.description, ...(p.colors || []).map((c) => c.name), ...p.collections.map((s) => collection(s)?.name || "")].join(" ").toLowerCase();
      return words.every((w) => hay.includes(w));
    });
  }
  function renderSearch(q) {
    const box = $("[data-search-results]");
    if (!q.trim()) { box.innerHTML = ""; return; }
    const hits = searchProducts(q);
    box.innerHTML = hits.length
      ? hits.slice(0, 6).map((p) => `<a class="search-hit" href="product.html?id=${p.id}"><img src="${img(p.images[0], 120)}" alt=""><span class="card__name">${esc(p.name)}</span>${priceHTML(p)}</a>`).join("") +
        `<p style="margin-top:22px"><a class="link" href="shop.html?q=${encodeURIComponent(q)}">See all ${hits.length} result${hits.length === 1 ? "" : "s"}</a></p>`
      : `<p class="muted">No pieces match “${esc(q)}”. Try a colour, or a style such as kurta or co-ord.</p>`;
  }

  /* ---------------- toast ---------------- */
  let toastT;
  function toast(msg) {
    const t = $(".toast");
    if (!t) return;
    t.textContent = msg;
    t.classList.add("is-on");
    clearTimeout(toastT);
    toastT = setTimeout(() => t.classList.remove("is-on"), 2600);
  }

  /* ---------------- global events ---------------- */
  function bind() {
    document.addEventListener("click", (e) => {
      const t = e.target.closest("button, a, [data-scrim]");
      if (!t) return;
      const d = t.dataset;
      if (t.hasAttribute("data-open-cart")) { e.preventDefault(); openCart(); }
      else if (t.hasAttribute("data-close-cart") || t.hasAttribute("data-close-modal") || t.hasAttribute("data-scrim") || t.hasAttribute("data-close-search") || t.hasAttribute("data-close-menu")) { closeAll(); }
      else if (t.hasAttribute("data-open-search")) { openLayer($("#search"), $("#search-input")); }
      else if (t.hasAttribute("data-open-menu")) { openLayer($("#mobile-menu"), $("#mobile-menu [data-close-menu]")); }
      else if (d.quick) { openQuickView(d.quick); }
      else if (d.pickSize) {
        $$(".card__sizes.is-open").forEach((el) => el.classList.remove("is-open"));
        const panel = $(`[data-sizes-for="${d.pickSize}"]`, t.closest(".card"));
        panel?.classList.add("is-open");
        panel?.querySelector(".size:not([disabled])")?.focus();
      }
      else if (t.hasAttribute("data-close-sizes")) { t.closest(".card__sizes")?.classList.remove("is-open"); }
      else if (d.add) {
        if (Cart.add(d.add, d.size, null, 1)) {
          t.closest(".card__sizes")?.classList.remove("is-open");
          toast(`Added ${byId(d.add).name}, size ${d.size}`);
          openCart();
        }
      }
      else if (d.lineInc) { const l = Cart.items.find((i) => i.key === d.lineInc); if (l) Cart.setQty(l.key, l.qty + 1); }
      else if (d.lineDec) { const l = Cart.items.find((i) => i.key === d.lineDec); if (l) Cart.setQty(l.key, l.qty - 1); }
      else if (d.lineRemove) { Cart.remove(d.lineRemove); }
    });
    document.addEventListener("change", (e) => {
      const k = e.target.dataset?.lineQty;
      if (k) Cart.setQty(k, parseInt(e.target.value, 10) || 1);
    });
    document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeAll(); });
    document.addEventListener("cart:change", renderCart);
    // keep carts in sync across tabs
    window.addEventListener("storage", (e) => { if (e.key === CART_KEY) { Cart.load(); renderCart(); } });

    const si = $("#search-input");
    si?.addEventListener("input", () => renderSearch(si.value));

    $$("[data-newsletter]").forEach((f) => f.addEventListener("submit", (e) => {
      e.preventDefault();
      const input = f.querySelector("input"), note = f.parentElement.querySelector(".newsletter__note");
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.value.trim())) { note.textContent = "Enter a valid email address, such as name@example.com."; return; }
      // Placeholder: connect to Mailchimp, Klaviyo, etc. here.
      try { const list = JSON.parse(localStorage.getItem("khibz-newsletter") || "[]"); list.push(input.value.trim()); localStorage.setItem("khibz-newsletter", JSON.stringify(list)); } catch (err) {}
      note.textContent = "Thank you — you're subscribed.";
      input.value = "";
    }));

    const header = $("#header");
    const onScroll = () => header?.classList.toggle("is-scrolled", window.scrollY > 8);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  /* ---------------- boot ---------------- */
  renderChrome();
  Cart.load();
  bind();
  renderCart();

  window.KHIBZ = { S, PRODUCTS, COLLECTIONS, $, $$, esc, money, img, byId, collection, productsIn, totalStock, discountPct, firstAvailableSize, priceHTML, stockInfo, card, Cart, lineHTML, openCart, openQuickView, searchProducts, toast, ICON };
})();
