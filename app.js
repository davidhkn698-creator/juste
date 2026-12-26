/* ===================================================
   JUST A BITE — Avant-Garde Interactive Engine
   =================================================== */

const SIZES = [
  { key: 's', label: '120g', multiplier: 1 },
  { key: 'm', label: '350g', multiplier: 1.72 },
  { key: 'l', label: '700g', multiplier: 2.65 },
];

const FREE_SHIPPING_THRESHOLD = 35;
const STANDARD_SHIPPING = 4.9;
const PROMO_CODES = { POP15: 0.15 };

const PRODUCTS = [
  {
    id: 'caramel-choco',
    num: '01',
    name: 'Caramel & Chocolat Coulant',
    category: 'sucre',
    categoryLabel: 'Sucré • Signature',
    badge: 'BEST-SELLER',
    basePrice: 6.9,
    img: 'assets/hero-just-a-bite.jpg',
    imgClass: '',
    imgPosition: 'center 22%',
    desc: 'Caramel ambré cuit au chaudron en cuivre et nappage généreux au chocolat noir grand cru 70%.',
    meters: { Croquant: 95, Douceur: 88, Caractère: 84 },
  },
  {
    id: 'beurre-bleu',
    num: '02',
    name: 'Beurre & Fleur de Sel',
    category: 'sale',
    categoryLabel: 'Salé • Seau Collector',
    badge: 'ÉDITION BLEUE',
    basePrice: 6.4,
    img: 'assets/bucket-blue.jpg',
    imgClass: '',
    imgPosition: 'center 72%',
    desc: 'Grains papillons aériens enrobés de beurre baratté français et cristaux de fleur de sel de Guérande.',
    meters: { Croquant: 98, Douceur: 28, Caractère: 76 },
  },
  {
    id: 'or-caramel',
    num: '03',
    name: 'Caramel Beurre Salé Pur',
    category: 'sucre',
    categoryLabel: 'Sucré • Classique',
    badge: 'FAVORI ATELIER',
    basePrice: 6.2,
    img: 'assets/macro-kernel.jpg',
    imgClass: 'img-macro-clean',
    imgPosition: 'center',
    desc: 'Le croquant doré à l’état pur. Un enrobage fin, brillant et craquant au caramel beurre salé.',
    meters: { Croquant: 99, Douceur: 80, Caractère: 78 },
  },
  {
    id: 'nuit-cacao',
    num: '04',
    name: 'Chocolat Noir & Café',
    category: 'edition',
    categoryLabel: 'Édition Limitée',
    badge: 'NOUVEAU',
    basePrice: 7.4,
    img: 'assets/macro-kernel.jpg',
    imgClass: 'img-macro-clean img-dark-choco',
    imgPosition: 'center',
    desc: 'Alliance intense d’un cacao corsé 72% et d’une touche d’espresso fraîchement torréfié.',
    meters: { Croquant: 94, Douceur: 60, Caractère: 96 },
  },
  {
    id: 'piment-miel',
    num: '05',
    name: 'Miel Doré & Piment Doux',
    category: 'edition',
    categoryLabel: 'Sucré-Salé • Limitée',
    badge: 'ÉPICÉ',
    basePrice: 7.2,
    img: 'assets/pop-explosion.jpg',
    imgClass: 'img-spicy-ember',
    imgPosition: 'center 62%',
    desc: 'Rencontre addictive entre un miel toutes fleurs caramélisé et un voile de piment d’Espelette AOP.',
    meters: { Croquant: 93, Douceur: 68, Caractère: 92 },
  },
  {
    id: 'truffe-noir',
    num: '06',
    name: 'Truffe Noire & Parmesan',
    category: 'sale',
    categoryLabel: 'Salé • Prestige',
    badge: 'PRESTIGE',
    basePrice: 7.9,
    img: 'assets/pop-explosion.jpg',
    imgClass: 'img-truffle-noir',
    imgPosition: 'center 36%',
    desc: 'Parfumé à l’huile de truffe noire du Périgord et parmesan affiné 24 mois.',
    meters: { Croquant: 91, Douceur: 18, Caractère: 99 },
  },
];

// State
let activeFilter = 'all';
let activeProductId = PRODUCTS[0].id;
let activeSize = 'm';
let cart = loadCart();
let appliedPromo = null;
let bundleSelection = [];

// Helpers
const formatPrice = (n) => n.toFixed(2).replace('.', ',') + '€';

function getPrice(product, sizeKey) {
  const s = SIZES.find((item) => item.key === sizeKey) || SIZES[1];
  return Math.round(product.basePrice * s.multiplier * 10) / 10;
}

function loadCart() {
  try {
    const raw = localStorage.getItem('justabite_cart_v2');
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function saveCart() {
  try {
    localStorage.setItem('justabite_cart_v2', JSON.stringify(cart));
  } catch {}
}

function showToast(msg) {
  const stack = document.getElementById('toastContainer');
  const el = document.createElement('div');
  el.className = 'toast';
  el.textContent = msg;
  stack.appendChild(el);
  setTimeout(() => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(10px)';
    el.style.transition = '0.28s ease';
    setTimeout(() => el.remove(), 300);
  }, 2400);
}

/* ===================================================
   INTERACTIVE FLAVOR STAGE & INDEX MENU
   =================================================== */
function getFilteredProducts() {
  return activeFilter === 'all'
    ? PRODUCTS
    : PRODUCTS.filter((p) => p.category === activeFilter);
}

function updateLiveStage(productId, animate = true) {
  const product = PRODUCTS.find((p) => p.id === productId);
  if (!product) return;
  activeProductId = product.id;

  const img = document.getElementById('stageImg');
  const swap = () => {
    img.src = product.img;
    img.alt = product.name;
    img.className = product.imgClass;
    img.style.objectPosition = product.imgPosition;
    img.classList.remove('swapping');
  };

  if (animate) {
    img.classList.add('swapping');
    setTimeout(swap, 140);
  } else {
    swap();
  }

  document.getElementById('stageNum').textContent = product.num;
  document.getElementById('stageBadge').textContent = product.badge;
  document.getElementById('stageCat').textContent = product.categoryLabel.toUpperCase();
  document.getElementById('stageTitle').textContent = product.name;
  document.getElementById('stageDesc').textContent = product.desc;
  document.getElementById('stagePrice').textContent = formatPrice(getPrice(product, activeSize));

  document.getElementById('stageBars').innerHTML = Object.entries(product.meters)
    .map(([label, val]) => `
      <div class="s-bar-row">
        <span>${label}</span>
        <div class="s-bar-track"><div class="s-bar-fill" style="width:${val}%"></div></div>
        <span>${val}</span>
      </div>
    `)
    .join('');

  document.querySelectorAll('.index-row').forEach((row) => {
    row.classList.toggle('active', row.dataset.selectId === activeProductId);
  });
}

function renderIndexMenu() {
  const list = getFilteredProducts();
  if (!list.some((p) => p.id === activeProductId)) {
    activeProductId = list[0].id;
  }

  const menu = document.getElementById('indexMenu');
  menu.innerHTML = list.map((p) => `
    <div class="index-row ${p.id === activeProductId ? 'active' : ''}" data-select-id="${p.id}" role="button" tabindex="0">
      <span class="row-num">${p.num}</span>
      <div class="row-main">
        <strong>${p.name}</strong>
        <small>${p.categoryLabel}</small>
      </div>
      <span class="row-price">${formatPrice(getPrice(p, activeSize))}</span>
      <button type="button" class="row-quick-add" data-quick-add="${p.id}" aria-label="Ajouter ${p.name}">+</button>
    </div>
  `).join('');

  updateLiveStage(activeProductId, false);
}

/* ===================================================
   CINEMA TICKET BOX BUILDER
   =================================================== */
function renderBundle() {
  const picker = document.getElementById('bundlePicker');
  picker.innerHTML = PRODUCTS.map((p) => {
    const count = bundleSelection.filter((id) => id === p.id).length;
    return `
      <button type="button" class="t-option ${count > 0 ? 'selected' : ''}" data-bundle-pick="${p.id}">
        <div class="t-opt-thumb">
          <img src="${p.img}" alt="${p.name}" class="${p.imgClass}" style="object-position:${p.imgPosition}" />
        </div>
        <div class="t-opt-text">
          <strong>${p.name}</strong>
          <small>${p.categoryLabel}</small>
        </div>
        <span class="t-opt-check">${count > 0 ? (count > 1 ? count : '✓') : ''}</span>
      </button>
    `;
  }).join('');

  const slots = document.getElementById('bundleSlots');
  slots.innerHTML = [0, 1, 2].map((i) => {
    const id = bundleSelection[i];
    if (!id) {
      return `<div class="seat empty"><span>SIÈGE 0${i + 1}</span><em>Libre</em></div>`;
    }
    const p = PRODUCTS.find((item) => item.id === id);
    return `
      <div class="seat filled">
        <span>0${i + 1}</span>
        <div>
          <strong>${p.name}</strong>
          <button type="button" class="seat-rm" data-bundle-remove="${i}" aria-label="Retirer ${p.name}">✕</button>
        </div>
      </div>
    `;
  }).join('');

  document.getElementById('bundleCount').textContent = `${bundleSelection.length} / 3`;
  const btn = document.getElementById('addBundleBtn');
  const rem = 3 - bundleSelection.length;
  if (rem === 0) {
    btn.disabled = false;
    btn.textContent = 'Réserver la Box — 29,90€ ↗';
  } else {
    btn.disabled = true;
    btn.textContent = `Choisir encore ${rem} saveur${rem > 1 ? 's' : ''}`;
  }
}

/* ===================================================
   CART ENGINE
   =================================================== */
function addToCart(item) {
  const existing = cart.find((c) => c.uid === item.uid);
  if (existing) existing.qty += 1;
  else cart.push({ ...item, qty: 1 });
  saveCart();
  renderCart();
  const btn = document.getElementById('cartTrigger');
  btn.classList.remove('bump');
  void btn.offsetWidth;
  btn.classList.add('bump');
  showToast(`🍿 ${item.name} ajouté`);
}

function addProductById(productId, sizeKey) {
  const p = PRODUCTS.find((item) => item.id === productId);
  if (!p) return;
  const sKey = sizeKey || activeSize;
  const sObj = SIZES.find((s) => s.key === sKey) || SIZES[1];
  addToCart({
    uid: `${p.id}-${sKey}`,
    name: p.name,
    meta: `Format ${sObj.label}`,
    price: getPrice(p, sKey),
    img: p.img,
    imgClass: p.imgClass,
    imgPosition: p.imgPosition,
  });
}

function getTotals() {
  const subtotal = cart.reduce((s, i) => s + i.price * i.qty, 0);
  const discountRate = appliedPromo ? PROMO_CODES[appliedPromo] || 0 : 0;
  const discount = subtotal * discountRate;
  const after = Math.max(0, subtotal - discount);
  const shipping = subtotal === 0 || after >= FREE_SHIPPING_THRESHOLD ? 0 : STANDARD_SHIPPING;
  return { subtotal, discount, after, shipping, total: after + shipping };
}

function renderCart() {
  const qty = cart.reduce((s, i) => s + i.qty, 0);
  document.getElementById('cartBadge').textContent = qty;
  document.getElementById('cartSubtitle').textContent = `${qty} article${qty > 1 ? 's' : ''}`;

  const container = document.getElementById('cartItems');
  const footer = document.getElementById('cartFooter');

  if (cart.length === 0) {
    container.innerHTML = `
      <div class="cart-empty">
        <div style="font-size:2.6rem;margin-bottom:10px;">🍿</div>
        <strong>Votre sélection est vide</strong>
        <p style="margin-top:6px;font-size:0.84rem;">Explorez la carte et ajoutez vos saveurs.</p>
      </div>
    `;
    footer.style.display = 'none';
  } else {
    footer.style.display = 'block';
    container.innerHTML = cart.map((item) => `
      <div class="cart-item">
        <div class="c-img">
          <img src="${item.img}" alt="${item.name}" class="${item.imgClass || ''}" style="object-position:${item.imgPosition || 'center'}" />
        </div>
        <div class="c-info">
          <strong>${item.name}</strong>
          <small>${item.meta}</small>
          <div class="c-ctrl">
            <div class="qty-pill">
              <button type="button" data-dec="${item.uid}" aria-label="Moins">−</button>
              <span>${item.qty}</span>
              <button type="button" data-inc="${item.uid}" aria-label="Plus">+</button>
            </div>
            <span class="c-price">${formatPrice(item.price * item.qty)}</span>
          </div>
        </div>
        <button type="button" class="c-rm" data-rm="${item.uid}" aria-label="Supprimer">✕</button>
      </div>
    `).join('');
  }

  const { subtotal, discount, after, shipping, total } = getTotals();
  document.getElementById('cartSubtotal').textContent = formatPrice(subtotal);
  document.getElementById('cartShipping').textContent = shipping === 0 ? (subtotal === 0 ? '—' : 'Offerte') : formatPrice(shipping);
  document.getElementById('cartTotal').textContent = formatPrice(total);

  const dRow = document.getElementById('discountRow');
  if (discount > 0) {
    dRow.hidden = false;
    document.getElementById('cartDiscount').textContent = `-${formatPrice(discount)}`;
  } else {
    dRow.hidden = true;
  }

  const pct = Math.min(100, (after / FREE_SHIPPING_THRESHOLD) * 100);
  document.getElementById('shippingFill').style.width = `${pct}%`;
  const sText = document.getElementById('shippingText');
  if (after >= FREE_SHIPPING_THRESHOLD) {
    sText.innerHTML = '🎉 <strong>Livraison offerte débloquée</strong>';
  } else {
    sText.innerHTML = `Plus que <strong>${formatPrice(FREE_SHIPPING_THRESHOLD - after)}</strong> pour la livraison offerte`;
  }
}

function openCart() {
  document.getElementById('cartDrawer').classList.add('open');
  document.getElementById('cartBackdrop').classList.add('open');
  document.getElementById('cartDrawer').setAttribute('aria-hidden', 'false');
}

function closeCart() {
  document.getElementById('cartDrawer').classList.remove('open');
  document.getElementById('cartBackdrop').classList.remove('open');
  document.getElementById('cartDrawer').setAttribute('aria-hidden', 'true');
}

/* ===================================================
   EVENT DELEGATION
   =================================================== */
document.addEventListener('click', (e) => {
  const filter = e.target.closest('[data-filter]');
  if (filter) {
    activeFilter = filter.dataset.filter;
    document.querySelectorAll('.s-filter').forEach((b) => b.classList.toggle('active', b === filter));
    renderIndexMenu();
    return;
  }

  const quickAdd = e.target.closest('[data-quick-add]');
  if (quickAdd) {
    e.stopPropagation();
    addProductById(quickAdd.dataset.quickAdd, 'm');
    openCart();
    return;
  }

  const row = e.target.closest('[data-select-id]');
  if (row) {
    updateLiveStage(row.dataset.selectId, true);
    return;
  }

  const fmt = e.target.closest('[data-size]');
  if (fmt) {
    activeSize = fmt.dataset.size;
    document.querySelectorAll('.fmt-btn').forEach((b) => b.classList.toggle('active', b === fmt));
    renderIndexMenu();
    return;
  }

  const pick = e.target.closest('[data-bundle-pick]');
  if (pick) {
    if (bundleSelection.length >= 3) {
      showToast('Votre billet contient déjà 3 saveurs.');
      return;
    }
    bundleSelection.push(pick.dataset.bundlePick);
    renderBundle();
    return;
  }

  const bRm = e.target.closest('[data-bundle-remove]');
  if (bRm) {
    bundleSelection.splice(Number(bRm.dataset.bundleRemove), 1);
    renderBundle();
    return;
  }

  const inc = e.target.closest('[data-inc]');
  if (inc) {
    const it = cart.find((c) => c.uid === inc.dataset.inc);
    if (it) { it.qty += 1; saveCart(); renderCart(); }
    return;
  }

  const dec = e.target.closest('[data-dec]');
  if (dec) {
    const it = cart.find((c) => c.uid === dec.dataset.dec);
    if (it) {
      it.qty -= 1;
      if (it.qty <= 0) cart = cart.filter((c) => c.uid !== it.uid);
      saveCart();
      renderCart();
    }
    return;
  }

  const rm = e.target.closest('[data-rm]');
  if (rm) {
    cart = cart.filter((c) => c.uid !== rm.dataset.rm);
    saveCart();
    renderCart();
  }
});

// Hover preview on desktop index rows
document.getElementById('indexMenu').addEventListener('pointerover', (e) => {
  const row = e.target.closest('[data-select-id]');
  if (row && row.dataset.selectId !== activeProductId) {
    updateLiveStage(row.dataset.selectId, true);
  }
});

// Stage Add Button
document.getElementById('stageAddBtn').addEventListener('click', () => {
  addProductById(activeProductId, activeSize);
  openCart();
});

// Bundle Add Button
document.getElementById('addBundleBtn').addEventListener('click', () => {
  if (bundleSelection.length !== 3) return;
  const names = bundleSelection.map((id) => PRODUCTS.find((p) => p.id === id).name);
  addToCart({
    uid: `trio-${bundleSelection.slice().sort().join('-')}`,
    name: 'Box Ciné Trio (3 × 200g)',
    meta: names.join(' • '),
    price: 29.9,
    img: 'assets/hero-just-a-bite.jpg',
    imgClass: '',
    imgPosition: 'center 22%',
  });
  bundleSelection = [];
  renderBundle();
  openCart();
});

// Cart Drawer Controls
document.getElementById('cartTrigger').addEventListener('click', openCart);
document.getElementById('closeCartBtn').addEventListener('click', closeCart);
document.getElementById('cartBackdrop').addEventListener('click', closeCart);

// Promo Code
document.getElementById('promoForm').addEventListener('submit', (e) => {
  e.preventDefault();
  const code = document.getElementById('promoInput').value.trim().toUpperCase();
  const msg = document.getElementById('promoMsg');
  if (PROMO_CODES[code]) {
    appliedPromo = code;
    msg.textContent = `✓ Code ${code} appliqué (−15%)`;
    msg.style.color = '#82f0b2';
    renderCart();
  } else {
    msg.textContent = 'Code invalide. Essayez POP15.';
    msg.style.color = '#ff9d7a';
  }
});

// Checkout Modal
document.getElementById('checkoutBtn').addEventListener('click', () => {
  if (!cart.length) return;
  document.getElementById('checkoutTotalAmount').textContent = formatPrice(getTotals().total);
  closeCart();
  document.getElementById('checkoutModalBackdrop').hidden = false;
});
document.getElementById('closeCheckoutModal').addEventListener('click', () => {
  document.getElementById('checkoutModalBackdrop').hidden = true;
});
document.getElementById('checkoutModalBackdrop').addEventListener('click', (e) => {
  if (e.target.id === 'checkoutModalBackdrop') e.target.hidden = true;
});
document.getElementById('checkoutForm').addEventListener('submit', (e) => {
  e.preventDefault();
  const num = 'JB-' + Math.floor(100000 + Math.random() * 899999);
  document.getElementById('checkoutContent').innerHTML = `
    <div class="order-ok">
      <div style="font-size:3rem;">🎉</div>
      <h3>Commande #${num} confirmée</h3>
      <p>Nos grains seront éclatés dès demain matin pour un croquant absolu à la réception.</p>
      <button type="button" class="cta-pill" onclick="location.reload()">Retour à la maison</button>
    </div>
  `;
  cart = [];
  saveCart();
  renderCart();
});

// Newsletter
document.getElementById('newsletterForm').addEventListener('submit', (e) => {
  e.preventDefault();
  const input = document.getElementById('newsletterEmail');
  const fb = document.getElementById('newsletterFeedback');
  if (!input.value || !input.value.includes('@')) {
    fb.textContent = 'Veuillez saisir une adresse e-mail valide.';
    return;
  }
  fb.textContent = 'Bienvenue au Club — utilisez POP15 dans votre panier pour −15%.';
  input.value = '';
});

// Mobile Menu
const mobileBtn = document.getElementById('mobileMenuBtn');
const mobileNav = document.getElementById('mobileNav');
mobileBtn.addEventListener('click', () => {
  const open = mobileNav.classList.toggle('open');
  mobileBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
  mobileNav.setAttribute('aria-hidden', open ? 'false' : 'true');
});
mobileNav.querySelectorAll('a').forEach((a) => {
  a.addEventListener('click', () => mobileNav.classList.remove('open'));
});

// Header scroll & spotlight cursor
const header = document.getElementById('siteHeader');
window.addEventListener('scroll', () => {
  header.classList.toggle('scrolled', window.scrollY > 36);
}, { passive: true });

const spot = document.getElementById('spotlightCursor');
window.addEventListener('pointermove', (e) => {
  spot.style.left = `${e.clientX}px`;
  spot.style.top = `${e.clientY}px`;
}, { passive: true });

// Subtle 3D Tilt on Hero Poster & Macro Kernel
function bindTilt(id, strength = 10) {
  const el = document.getElementById(id);
  if (!el) return;
  el.addEventListener('pointermove', (e) => {
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    el.style.transform = `perspective(900px) rotateY(${x * strength}deg) rotateX(${-y * strength}deg)`;
  });
  el.addEventListener('pointerleave', () => {
    el.style.transform = '';
  });
}
bindTilt('heroPoster', 10);
bindTilt('macroTilt', 8);

// Ambient Golden Dust Canvas
(function initDust() {
  const canvas = document.getElementById('dustCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let w, h, particles;

  function resize() {
    w = canvas.width = canvas.offsetWidth;
    h = canvas.height = canvas.offsetHeight;
    particles = Array.from({ length: 34 }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      r: Math.random() * 2 + 0.6,
      vx: (Math.random() - 0.5) * 0.25,
      vy: -(Math.random() * 0.35 + 0.1),
      a: Math.random() * 0.55 + 0.15,
    }));
  }

  function tick() {
    ctx.clearRect(0, 0, w, h);
    for (const p of particles) {
      p.x += p.vx;
      p.y += p.vy;
      if (p.y < -10) { p.y = h + 10; p.x = Math.random() * w; }
      if (p.x < -10) p.x = w + 10;
      if (p.x > w + 10) p.x = -10;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(255, 217, 125, ${p.a})`;
      ctx.fill();
    }
    requestAnimationFrame(tick);
  }

  resize();
  window.addEventListener('resize', resize);
  tick();
})();

// Scroll Reveal
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });
document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));

// Escape closes overlays
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    closeCart();
    document.getElementById('checkoutModalBackdrop').hidden = true;
    mobileNav.classList.remove('open');
  }
});

// Init
renderIndexMenu();
renderBundle();
renderCart();
