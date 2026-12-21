/* ==========================================================================
   KHIBZ — page renderers (one block per page, chosen by <body data-page>)
   ========================================================================== */
(function () {
  "use strict";
  const K = window.KHIBZ;
  const { S, PRODUCTS, COLLECTIONS, $, $$, esc, money, img, byId, collection, productsIn, card, Cart } = K;
  const MEDIA = window.KHIBZ_MEDIA;
  const params = new URLSearchParams(location.search);

  /* Fill <img data-media="hero" data-w="1100" data-ratio="1.4"> slots */
  function fillMedia(root = document) {
    $$("img[data-media]", root).forEach((el) => {
      const m = el.dataset.media.split(".").reduce((o, k) => (o ? o[k] : null), MEDIA);
      if (m) el.src = img(m, +el.dataset.w || 900, +el.dataset.ratio || 4 / 3);
    });
    $$("img[data-collection-img]", root).forEach((el) => {
      const c = collection(el.dataset.collectionImg);
      if (c) el.src = img(c, +el.dataset.w || 900, +el.dataset.ratio || 4 / 3);
    });
  }

  const SORTS = {
    featured: (a, b) => PRODUCTS.indexOf(a) - PRODUCTS.indexOf(b),
    newest: (a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0),
    "price-asc": (a, b) => a.price - b.price,
    "price-desc": (a, b) => b.price - a.price
  };
  const sortSelect = (id, val) => `
    <label class="visually-hidden" for="${id}">Sort by</label>
    <select class="select" id="${id}">
      <option value="featured"${val === "featured" ? " selected" : ""}>Featured</option>
      <option value="newest"${val === "newest" ? " selected" : ""}>New arrivals</option>
      <option value="price-asc"${val === "price-asc" ? " selected" : ""}>Price, low to high</option>
      <option value="price-desc"${val === "price-desc" ? " selected" : ""}>Price, high to low</option>
    </select>`;

  const EMPTY = `<div class="empty" style="grid-column:1/-1"><h3>Nothing matches these filters</h3><p class="muted">Clear a filter or two to see more pieces.</p><button class="btn btn--ghost" data-clear-filters>Clear filters</button></div>`;

  /* ======================= HOME ======================= */
  function home() {
    fillMedia();
    const na = $("[data-new-arrivals]");
    if (na) {
      const list = PRODUCTS.filter((p) => p.isNew).concat(PRODUCTS.filter((p) => !p.isNew)).slice(0, 4);
      na.innerHTML = list.map(card).join("");
    }
    const strip = $("[data-collection-strip]");
    if (strip) strip.innerHTML = COLLECTIONS.map((c) => `<a href="collection.html?c=${c.slug}">${esc(c.name)}</a>`).join("");
    const ig = $("[data-insta]");
    if (ig) ig.innerHTML = MEDIA.instagram.map((m, i) => `<a href="${esc(S.instagramUrl)}" target="_blank" rel="noopener" aria-label="View on Instagram, post ${i + 1}"><img src="${img(m, 420, 1)}" alt="" loading="lazy"></a>`).join("");
    $$("[data-ig-handle]").forEach((el) => { el.textContent = "@" + S.instagram; el.href = S.instagramUrl; });
  }

  /* ======================= SHOP ======================= */
  function shop() {
    const state = {
      cat: params.get("cat") || "all",
      q: params.get("q") || "",
      sort: params.get("sort") || "featured",
      sizes: new Set(),
      price: "all",
      inStock: false,
      sale: false
    };
    const head = $("[data-shop-head]");
    const chips = $("[data-chips]");
    const grid = $("[data-grid]");
    const count = $("[data-result-count]");
    const panel = $("[data-filters-panel]");

    chips.innerHTML = [`<button class="chip" data-cat="all">All</button>`]
      .concat(COLLECTIONS.map((c) => `<button class="chip" data-cat="${c.slug}">${esc(c.short)}</button>`)).join("");
    $("[data-sort]").innerHTML = sortSelect("sort", state.sort);

    panel.innerHTML = `
      <div><h4>Size</h4>${S.sizes.map((s) => `<label class="check"><input type="checkbox" value="${s}" data-f-size> ${s}</label>`).join("")}</div>
      <div><h4>Price</h4>
        ${[["all", "Any price"], ["0-5000", "Under Rs. 5,000"], ["5000-10000", "Rs. 5,000 – 10,000"], ["10000-20000", "Rs. 10,000 – 20,000"], ["20000-", "Above Rs. 20,000"]]
          .map(([v, l]) => `<label class="check"><input type="radio" name="price" value="${v}" data-f-price ${v === "all" ? "checked" : ""}> ${l}</label>`).join("")}
      </div>
      <div><h4>Availability</h4>
        <label class="check"><input type="checkbox" data-f-stock> In stock only</label>
        <label class="check"><input type="checkbox" data-f-sale> On sale</label>
      </div>`;

    function apply() {
      let list = PRODUCTS.slice();
      if (state.cat !== "all") list = list.filter((p) => p.collections.includes(state.cat));
      if (state.q) list = K.searchProducts(state.q).filter((p) => list.includes(p));
      if (state.sizes.size) list = list.filter((p) => [...state.sizes].some((s) => (p.stock?.[s] || 0) > 0));
      if (state.price !== "all") {
        const [lo, hi] = state.price.split("-").map((n) => (n === "" ? Infinity : +n));
        list = list.filter((p) => p.price >= lo && p.price < (hi || Infinity));
      }
      if (state.inStock) list = list.filter((p) => K.totalStock(p) > 0);
      if (state.sale) list = list.filter((p) => K.discountPct(p) > 0);
      list.sort(SORTS[state.sort] || SORTS.featured);

      const c = collection(state.cat);
      head.innerHTML = state.q
        ? `<h1>Results for “${esc(state.q)}”</h1><p><a class="link" href="shop.html">Clear search</a></p>`
        : `<h1>${c ? esc(c.name) : "Shop all"}</h1><p>${c ? esc(c.intro) : "Every piece in the current KHIBZ edit, from everyday kurtas to occasion wear."}</p>`;
      $$(".chip", chips).forEach((b) => b.setAttribute("aria-pressed", b.dataset.cat === state.cat));
      count.textContent = `${list.length} piece${list.length === 1 ? "" : "s"}`;
      grid.innerHTML = list.length ? list.map(card).join("") : EMPTY;

      const u = new URLSearchParams();
      if (state.cat !== "all") u.set("cat", state.cat);
      if (state.q) u.set("q", state.q);
      if (state.sort !== "featured") u.set("sort", state.sort);
      history.replaceState(null, "", "shop.html" + (u.toString() ? "?" + u : ""));
    }

    chips.addEventListener("click", (e) => { const b = e.target.closest("[data-cat]"); if (b) { state.cat = b.dataset.cat; apply(); } });
    $("#sort").addEventListener("change", (e) => { state.sort = e.target.value; apply(); });
    $("[data-toggle-filters]").addEventListener("click", (e) => {
      const open = panel.classList.toggle("is-open");
      e.currentTarget.setAttribute("aria-expanded", open);
    });
    panel.addEventListener("change", (e) => {
      const t = e.target;
      if (t.matches("[data-f-size]")) t.checked ? state.sizes.add(t.value) : state.sizes.delete(t.value);
      if (t.matches("[data-f-price]")) state.price = t.value;
      if (t.matches("[data-f-stock]")) state.inStock = t.checked;
      if (t.matches("[data-f-sale]")) state.sale = t.checked;
      apply();
    });
    grid.addEventListener("click", (e) => {
      if (!e.target.closest("[data-clear-filters]")) return;
      Object.assign(state, { cat: "all", q: "", sizes: new Set(), price: "all", inStock: false, sale: false });
      $$("input", panel).forEach((i) => (i.checked = i.value === "all" && i.type === "radio"));
      apply();
    });
    apply();
  }

  /* ======================= COLLECTIONS ======================= */
  function collections() {
    $("[data-coll-list]").innerHTML = COLLECTIONS.map((c) => {
      const n = productsIn(c.slug).length;
      return `
      <a class="coll-tile" href="collection.html?c=${c.slug}">
        <div class="arch"><div class="arch__img"><img src="${img(c, 700, 1.4)}" alt="${esc(c.name)}" loading="lazy"></div></div>
        <h3>${esc(c.name)}</h3>
        <p>${esc(c.intro)}</p>
        <span class="count">${n} piece${n === 1 ? "" : "s"}</span>
      </a>`;
    }).join("");
  }

  /* ======================= SINGLE COLLECTION ======================= */
  function collectionPage() {
    const c = collection(params.get("c")) || COLLECTIONS[0];
    document.title = `${c.name} — KHIBZ`;
    $("[data-coll-hero]").innerHTML = `
      <div>
        <nav class="crumbs" aria-label="Breadcrumb"><a href="index.html">Home</a><span>/</span><a href="collections.html">Collections</a><span>/</span><span>${esc(c.name)}</span></nav>
        <h1>${esc(c.name)}</h1>
        <p>${esc(c.intro)}</p>
      </div>
      <div class="arch arch--outlined"><div class="arch__img"><img src="${img(c, 720, 1.4)}" alt="${esc(c.name)}"></div></div>`;
    let sort = "featured";
    $("[data-sort]").innerHTML = sortSelect("sort", sort);
    const grid = $("[data-grid]");
    const draw = () => {
      const list = productsIn(c.slug).sort(SORTS[sort]);
      $("[data-result-count]").textContent = `${list.length} piece${list.length === 1 ? "" : "s"}`;
      grid.innerHTML = list.length ? list.map(card).join("") : `<div class="empty" style="grid-column:1/-1"><h3>New pieces are on the way</h3><p class="muted">This collection is being prepared.</p><a class="btn" href="shop.html">Shop all</a></div>`;
    };
    $("#sort").addEventListener("change", (e) => { sort = e.target.value; draw(); });
    $("[data-other-colls]").innerHTML = COLLECTIONS.filter((x) => x.slug !== c.slug).map((x) => `<a class="chip" href="collection.html?c=${x.slug}">${esc(x.name)}</a>`).join("");
    draw();
  }

  /* ======================= PRODUCT ======================= */
  function product() {
    const root = $("[data-pdp]");
    const p = byId(params.get("id"));
    if (!p) {
      root.innerHTML = `<div class="empty" style="grid-column:1/-1"><h3>We couldn't find that piece</h3><p class="muted">It may have been renamed or removed from the collection.</p><a class="btn" href="shop.html">Shop all</a></div>`;
      return;
    }
    document.title = `${p.name} — KHIBZ`;
    const c = collection(p.collections[0]);
    const state = { idx: 0, size: null, color: p.colors?.[0]?.name, qty: 1 };
    const wa = (msg) => `https://wa.me/${S.whatsapp}?text=${encodeURIComponent(msg)}`;

    function draw() {
      const st = K.stockInfo(p, state.size);
      const max = state.size ? p.stock[state.size] : 1;
      root.innerHTML = `
        <div class="gallery">
          <div class="gallery__thumbs">
            ${p.images.map((m, i) => `<button aria-label="Show image ${i + 1}" aria-current="${i === state.idx}" data-thumb="${i}"><img src="${img(m, 160)}" alt=""></button>`).join("")}
          </div>
          <div class="gallery__main"><img src="${img(p.images[state.idx], 1100)}" alt="${esc(p.name)}, image ${state.idx + 1} of ${p.images.length}"></div>
        </div>
        <div class="pdp__info">
          <nav class="crumbs" aria-label="Breadcrumb"><a href="index.html">Home</a><span>/</span><a href="shop.html">Shop</a>${c ? `<span>/</span><a href="collection.html?c=${c.slug}">${esc(c.short)}</a>` : ""}</nav>
          <h1>${esc(p.name)}</h1>
          ${K.priceHTML(p)}
          ${S.showSampleNotice ? `<p class="sample-note">Sample product for demonstration. Name, price, stock and details are placeholders.</p>` : ""}
          <p class="pdp__desc">${esc(p.description)}</p>
          ${p.colors?.length ? `
          <div class="opt">
            <div class="opt__label">Colour <span>${esc(state.color)}</span></div>
            <div class="colors">${p.colors.map((col) => `<button class="color" style="background:${col.hex}" aria-label="${esc(col.name)}" aria-pressed="${col.name === state.color}" data-color="${esc(col.name)}"></button>`).join("")}</div>
          </div>` : ""}
          <div class="opt">
            <div class="opt__label">Size <span>${state.size ? state.size : "Select a size"}</span></div>
            <div class="sizes">${S.sizes.map((s) => `<button class="size" data-size="${s}" aria-pressed="${s === state.size}" ${(p.stock?.[s] || 0) === 0 ? "disabled" : ""}>${s}</button>`).join("")}</div>
          </div>
          <p class="stock ${st.cls}" aria-live="polite">${st.text}</p>
          <div class="buy-row">
            <div class="qty"><button data-dec aria-label="Decrease quantity">−</button><input type="number" min="1" max="${max}" value="${state.qty}" data-qty aria-label="Quantity"><button data-inc aria-label="Increase quantity">+</button></div>
            <button class="btn" data-add-pdp ${K.totalStock(p) === 0 ? "disabled" : ""}>${K.totalStock(p) === 0 ? "Sold out" : "Add to bag"}</button>
          </div>
          <a class="wa-link" href="${wa(`Hi KHIBZ, I'd like to ask about the ${p.name}${state.size ? ` in size ${state.size}` : ""}.`)}" target="_blank" rel="noopener">${K.ICON.wa} Ask about this piece on WhatsApp</a>
          <div class="accordion">
            <details open><summary>Details</summary><div class="acc-body">${esc(p.description)}</div></details>
            <details><summary>Size guide</summary><div class="acc-body">
              <table class="size-table"><thead><tr><th>Size</th><th>Bust (in)</th><th>Waist (in)</th><th>Hip (in)</th></tr></thead>
              <tbody><tr><td>XS</td><td>32</td><td>26</td><td>35</td></tr><tr><td>S</td><td>34</td><td>28</td><td>37</td></tr><tr><td>M</td><td>36</td><td>30</td><td>39</td></tr><tr><td>L</td><td>38</td><td>32</td><td>41</td></tr><tr><td>XL</td><td>40</td><td>34</td><td>43</td></tr></tbody></table>
              <p style="margin-top:10px">Placeholder measurements. Replace with the KHIBZ size chart.</p></div></details>
            <details><summary>Delivery &amp; returns</summary><div class="acc-body">Delivery across Pakistan for ${money(S.deliveryFee)}${S.freeDeliveryFrom ? `, free on orders above ${money(S.freeDeliveryFrom)}` : ""}. Add your delivery times and returns policy here.</div></details>
          </div>
        </div>`;
    }

    root.addEventListener("click", (e) => {
      const t = e.target.closest("button");
      if (!t) return;
      if (t.dataset.thumb) { state.idx = +t.dataset.thumb; draw(); }
      else if (t.dataset.size) { state.size = t.dataset.size; state.qty = Math.min(state.qty, p.stock[state.size]); draw(); }
      else if (t.dataset.color) {
        state.color = t.dataset.color;
        const ci = p.colors.findIndex((x) => x.name === state.color);
        if (p.colors[ci]?.imageIndex != null) state.idx = p.colors[ci].imageIndex;
        draw();
      }
      else if (t.hasAttribute("data-dec")) { state.qty = Math.max(1, state.qty - 1); draw(); }
      else if (t.hasAttribute("data-inc")) {
        if (!state.size) { K.toast("Select a size first"); return; }
        state.qty = Math.min(p.stock[state.size], state.qty + 1); draw();
      }
      else if (t.hasAttribute("data-add-pdp")) {
        if (!state.size) {
          K.toast("Select a size to add this piece to your bag");
          root.querySelector(".size:not([disabled])")?.focus();
          return;
        }
        if (Cart.add(p.id, state.size, state.color, state.qty)) K.openCart();
      }
    });
    root.addEventListener("change", (e) => {
      if (e.target.matches("[data-qty]")) {
        const max = state.size ? p.stock[state.size] : 1;
        state.qty = Math.max(1, Math.min(max, parseInt(e.target.value, 10) || 1));
        draw();
      }
    });
    draw();

    // related: same collection first, then others
    const related = PRODUCTS.filter((x) => x.id !== p.id && x.collections.some((s) => p.collections.includes(s)))
      .concat(PRODUCTS.filter((x) => x.id !== p.id && !x.collections.some((s) => p.collections.includes(s))))
      .slice(0, 4);
    $("[data-related]").innerHTML = related.map(card).join("");
  }

  /* ======================= STORY ======================= */
  function story() { fillMedia(); }

  /* ======================= CONTACT ======================= */
  function contact() {
    $("[data-contact-list]").innerHTML = `
      <li><span>WhatsApp</span><a href="https://wa.me/${S.whatsapp}" target="_blank" rel="noopener">${esc(S.phone)}</a></li>
      <li><span>Email</span><a href="mailto:${esc(S.email)}">${esc(S.email)}</a></li>
      <li><span>Instagram</span><a href="${esc(S.instagramUrl)}" target="_blank" rel="noopener">@${esc(S.instagram)}</a></li>
      <li><span>Studio</span><strong>${esc(S.city)}</strong></li>`;
    const form = $("[data-contact-form]");
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      if (!validate(form)) return;
      const d = Object.fromEntries(new FormData(form));
      const msg = `Hi KHIBZ, this is ${d.name} (${d.email}).\n\n${d.message}`;
      // Placeholder: no server is connected, so the message is handed to WhatsApp or email.
      $("[data-contact-done]").innerHTML = `
        <h3 style="margin-bottom:10px">Your message is ready to send</h3>
        <p class="muted">Choose how you'd like to send it.</p>
        <div class="hero__ctas" style="margin-top:20px">
          <a class="btn" target="_blank" rel="noopener" href="https://wa.me/${S.whatsapp}?text=${encodeURIComponent(msg)}">Send on WhatsApp</a>
          <a class="btn btn--ghost" href="mailto:${esc(S.email)}?subject=${encodeURIComponent("Enquiry from " + d.name)}&body=${encodeURIComponent(d.message)}">Send by email</a>
        </div>`;
      form.hidden = true;
    });
  }

  /* ---------- form validation (contact + checkout) ---------- */
  function validate(form) {
    let ok = true, first = null;
    $$(".field", form).forEach((f) => {
      const input = f.querySelector("input, textarea, select");
      if (!input) return;
      let bad = input.required && !input.value.trim();
      if (!bad && input.type === "email" && input.value.trim()) bad = !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.value.trim());
      if (!bad && input.type === "tel" && input.value.trim()) bad = input.value.replace(/\D/g, "").length < 10;
      f.classList.toggle("has-error", bad);
      input.setAttribute("aria-invalid", bad);
      if (bad) { ok = false; first = first || input; }
    });
    first?.focus();
    return ok;
  }

  /* ======================= CHECKOUT ======================= */
  function checkout() {
    const root = $("[data-checkout]");
    const summary = () => {
      const lines = Cart.lines();
      const sub = Cart.subtotal(), del = Cart.delivery();
      $("[data-summary]").innerHTML = `
        <h2>Order summary</h2>
        ${lines.map((l) => `
          <div class="line">
            <div class="line__img"><img src="${img(l.product.images[0], 160)}" alt=""></div>
            <div><span class="line__name">${esc(l.product.name)}</span><div class="line__opts">Size ${esc(l.size)}${l.color ? ` / ${esc(l.color)}` : ""} · Qty ${l.qty}</div></div>
            <span class="small">${money(l.product.price * l.qty)}</span>
          </div>`).join("")}
        <div class="rows">
          <div class="row"><span>Subtotal</span><span>${money(sub)}</span></div>
          <div class="row"><span>Delivery</span><span>${del ? money(del) : "Free"}</span></div>
          <div class="row row--total"><span>Total payable</span><span>${money(sub + del)}</span></div>
        </div>
        <p class="small muted" style="margin-top:14px"><a class="link" href="#" data-open-cart>Edit bag</a></p>`;
    };

    if (!Cart.lines().length) {
      root.innerHTML = `<div class="confirm"><h1>Your bag is empty</h1><p>Add a piece or two before checking out.</p><div class="hero__ctas" style="margin-top:28px"><a class="btn" href="shop.html">Shop the collection</a></div></div>`;
      return;
    }
    summary();
    let placed = false;
    document.addEventListener("cart:change", () => { if (placed) return; if (!Cart.lines().length) location.reload(); else summary(); });

    const form = $("[data-checkout-form]");
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      if (!validate(form)) { K.toast("Check the highlighted fields"); return; }
      const d = Object.fromEntries(new FormData(form));
      const lines = Cart.lines();
      const order = {
        number: "KHZ-" + Date.now().toString(36).toUpperCase().slice(-6),
        date: new Date().toISOString(),
        customer: { name: d.name, phone: d.phone, email: d.email },
        address: { line: d.address, city: d.city, postcode: d.postcode },
        notes: d.notes || "",
        payment: d.payment,
        items: lines.map((l) => ({ id: l.id, name: l.product.name, size: l.size, color: l.color, qty: l.qty, price: l.product.price })),
        subtotal: Cart.subtotal(), delivery: Cart.delivery(), total: Cart.total()
      };
      // Placeholder: no payment gateway or order server is connected yet.
      // Orders are kept in this browser and can be sent to the store on WhatsApp.
      try { const all = JSON.parse(localStorage.getItem("khibz-orders") || "[]"); all.push(order); localStorage.setItem("khibz-orders", JSON.stringify(all)); } catch (err) {}
      placed = true;
      Cart.clear();

      const waText = [
        `New order ${order.number}`,
        ...order.items.map((i) => `• ${i.name} (${i.size}${i.color ? ", " + i.color : ""}) × ${i.qty} = ${money(i.price * i.qty)}`),
        `Subtotal: ${money(order.subtotal)}`, `Delivery: ${order.delivery ? money(order.delivery) : "Free"}`, `Total: ${money(order.total)}`,
        `Payment: ${order.payment}`,
        `Name: ${order.customer.name}`, `Phone: ${order.customer.phone}`, `Email: ${order.customer.email}`,
        `Address: ${order.address.line}, ${order.address.city} ${order.address.postcode || ""}`,
        order.notes ? `Notes: ${order.notes}` : ""
      ].filter(Boolean).join("\n");

      root.innerHTML = `
        <div class="confirm">
          <h1>Thank you, ${esc(order.customer.name.split(" ")[0])}</h1>
          <p>Your order has been placed. Send it to us on WhatsApp to confirm, and we'll be in touch about delivery.</p>
          <p class="order-no">Order ${order.number} · ${money(order.total)}</p>
          <div class="hero__ctas">
            <a class="btn" href="https://wa.me/${S.whatsapp}?text=${encodeURIComponent(waText)}" target="_blank" rel="noopener">Send order on WhatsApp</a>
            <a class="btn btn--ghost" href="shop.html">Continue shopping</a>
          </div>
        </div>`;
      window.scrollTo(0, 0);
    });
  }

  const ROUTES = { home, shop, collections, collection: collectionPage, product, story, contact, checkout };
  const run = ROUTES[document.body.dataset.page];
  if (run) run();
})();
