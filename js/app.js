// app.js — FreshBite core: shared utilities, navbar, theme, scroll-to-top, render helpers
import { RESTAURANTS, CATEGORIES, PRODUCTS, OFFERS, TESTIMONIALS, TEAM } from './data.js';

// ---------- Storage helpers ----------
export const Store = {
  get(key, fallback) {
    try {
      const v = localStorage.getItem(key);
      return v ? JSON.parse(v) : fallback;
    } catch {
      return fallback;
    }
  },
  set(key, value) {
    localStorage.setItem(key, JSON.stringify(value));
  },
  remove(key) {
    localStorage.removeItem(key);
  },
};

// ---------- Cart state (shared across pages) ----------
export function getCart() {
  return Store.get('fb_cart', []);
}
export function setCart(cart) {
  Store.set('fb_cart', cart);
  updateCartBadge();
  window.dispatchEvent(new CustomEvent('cart:changed'));
}
export function addToCart(productId, qty = 1) {
  const cart = getCart();
  const existing = cart.find((c) => c.id === productId);
  if (existing) existing.qty += qty;
  else cart.push({ id: productId, qty });
  setCart(cart);
}
export function getProduct(id) {
  return PRODUCTS.find((p) => p.id === id);
}

// ---------- Wishlist ----------
export function getWishlist() {
  return Store.get('fb_wishlist', []);
}
export function toggleWishlist(productId) {
  const w = getWishlist();
  const i = w.indexOf(productId);
  if (i >= 0) w.splice(i, 1);
  else w.push(productId);
  Store.set('fb_wishlist', w);
  window.dispatchEvent(new CustomEvent('wishlist:changed'));
  return i < 0; // true if added
}
export function isWishlisted(productId) {
  return getWishlist().includes(productId);
}

// ---------- Auth (simulated) ----------
export function getCurrentUser() {
  return Store.get('fb_user', null);
}
export function logout() {
  Store.remove('fb_user');
  window.dispatchEvent(new CustomEvent('auth:changed'));
}

// ---------- Theme (dark mode) ----------
function applyTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  Store.set('fb_theme', theme);
  const icon = document.getElementById('themeIcon');
  if (icon) icon.textContent = theme === 'dark' ? '☀️' : '🌙';
}
export function initTheme() {
  const saved = Store.get('fb_theme', 'light');
  applyTheme(saved);
  const toggle = document.getElementById('themeToggle');
  if (toggle) {
    toggle.addEventListener('click', () => {
      const next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      applyTheme(next);
    });
  }
}

// ---------- Navbar ----------
export function renderNavbar(active) {
  const links = [
    { href: 'index.html', label: 'Home', key: 'home' },
    { href: 'restaurants.html', label: 'Restaurants', key: 'restaurants' },
    { href: 'menu.html', label: 'Menu', key: 'menu' },
    { href: 'about.html', label: 'About', key: 'about' },
    { href: 'contact.html', label: 'Contact', key: 'contact' },
  ];
  const user = getCurrentUser();
  const accountLink = user
    ? `<a href="account.html" class="nav-account">Hi, ${user.name.split(' ')[0]}</a>`
    : `<a href="login.html" class="nav-account">Login</a>`;
  const wishLink = `<a href="wishlist.html" class="icon-btn" aria-label="Wishlist"><span>♥</span></a>`;

  return `
  <header class="navbar" id="navbar">
    <div class="container nav-inner">
      <a href="index.html" class="brand"><span class="brand-dot"></span>FreshBite</a>
      <nav class="nav-links" id="navLinks">
        ${links.map((l) => `<a href="${l.href}" class="${active === l.key ? 'active' : ''}">${l.label}</a>`).join('')}
      </nav>
      <div class="nav-actions">
        <button class="icon-btn" id="themeToggle" aria-label="Toggle theme"><span id="themeIcon">🌙</span></button>
        ${wishLink}
        <a href="cart.html" class="icon-btn cart-btn" aria-label="Cart">
          <span>🛒</span><span class="cart-badge" id="cartBadge">0</span>
        </a>
        ${accountLink}
        <button class="hamburger" id="hamburger" aria-label="Menu"><span></span><span></span><span></span></button>
      </div>
    </div>
  </header>`;
}

export function initNavbar(active) {
  const mount = document.getElementById('navbar-mount');
  if (mount) mount.innerHTML = renderNavbar(active);
  initTheme();

  // Mobile menu toggle
  const ham = document.getElementById('hamburger');
  const links = document.getElementById('navLinks');
  if (ham && links) {
    ham.addEventListener('click', () => {
      links.classList.toggle('open');
      ham.classList.toggle('active');
    });
    // Close menu when a nav link is clicked
    links.querySelectorAll('a').forEach((a) =>
      a.addEventListener('click', () => {
        links.classList.remove('open');
        ham.classList.remove('active');
      })
    );
  }
  // Sticky shadow on scroll
  const navbar = document.getElementById('navbar');
  if (navbar) {
    window.addEventListener('scroll', () => {
      navbar.classList.toggle('scrolled', window.scrollY > 20);
    });
  }
  updateCartBadge();
}

export function updateCartBadge() {
  const badge = document.getElementById('cartBadge');
  if (!badge) return;
  const count = getCart().reduce((s, c) => s + c.qty, 0);
  badge.textContent = count;
  badge.style.display = count > 0 ? 'flex' : 'none';
}

// ---------- Footer ----------
export function renderFooter() {
  const year = new Date().getFullYear();
  return `
  <footer class="footer">
    <div class="container footer-grid">
      <div class="footer-col">
        <a href="index.html" class="brand light"><span class="brand-dot"></span>FreshBite</a>
        <p class="footer-tag">Fresh food, delivered fast. Your favourite restaurants, one tap away.</p>
        <div class="socials">
          <a href="#" aria-label="Twitter">𝕏</a><a href="#" aria-label="Instagram">📷</a><a href="#" aria-label="Facebook">📘</a>
        </div>
      </div>
      <div class="footer-col">
        <h4>Company</h4>
        <a href="about.html">About Us</a><a href="contact.html">Contact</a><a href="restaurants.html">Restaurants</a>
      </div>
      <div class="footer-col">
        <h4>Account</h4>
        <a href="login.html">Login</a><a href="account.html">My Profile</a><a href="wishlist.html">Wishlist</a><a href="cart.html">Cart</a>
      </div>
      <div class="footer-col">
        <h4>Contact</h4>
        <p>support@freshbite.com</p><p>+91 98765 43210</p><p>Mumbai, India</p>
      </div>
    </div>
    <div class="footer-bottom"><p>© ${year} FreshBite. Built for a Web Development Internship task.</p></div>
  </footer>`;
}

export function initFooter() {
  const mount = document.getElementById('footer-mount');
  if (mount) mount.innerHTML = renderFooter();
}

// ---------- Scroll to top ----------
export function initScrollToTop() {
  const btn = document.createElement('button');
  btn.className = 'scroll-top';
  btn.id = 'scrollTop';
  btn.innerHTML = '↑';
  btn.setAttribute('aria-label', 'Scroll to top');
  document.body.appendChild(btn);
  btn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  window.addEventListener('scroll', () => {
    btn.classList.toggle('show', window.scrollY > 400);
  });
}

// ---------- Loading animation ----------
export function showLoader() {
  const l = document.createElement('div');
  l.className = 'page-loader';
  l.id = 'pageLoader';
  l.innerHTML = '<div class="loader-spinner"></div><p>FreshBite</p>';
  document.body.appendChild(l);
}
export function hideLoader() {
  const l = document.getElementById('pageLoader');
  if (l) l.classList.add('hidden');
  setTimeout(() => l?.remove(), 400);
}

// ---------- Reveal on scroll ----------
export function initReveal() {
  const els = document.querySelectorAll('[data-reveal]');
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add('revealed');
          io.unobserve(e.target);
        }
      });
    },
    { threshold: 0.12 }
  );
  els.forEach((el) => io.observe(el));
}

// ---------- Toast ----------
export function toast(msg) {
  const t = document.createElement('div');
  t.className = 'toast';
  t.textContent = msg;
  document.body.appendChild(t);
  requestAnimationFrame(() => t.classList.add('show'));
  setTimeout(() => {
    t.classList.remove('show');
    setTimeout(() => t.remove(), 300);
  }, 2200);
}

// ---------- Star rating helper ----------
export function stars(rating) {
  const full = Math.floor(rating);
  const half = rating - full >= 0.5;
  let s = '';
  for (let i = 0; i < full; i++) s += '★';
  if (half) s += '☆';
  while (s.length < 5) s += '☆';
  return s;
}

// ---------- Shared init for every page ----------
export function initPage(active) {
  showLoader();
  initNavbar(active);
  initFooter();
  initScrollToTop();
  window.addEventListener('load', () => {
    initReveal();
    hideLoader();
  });
  // Re-run reveal when content is dynamically injected
  window.addEventListener('content:rendered', initReveal);
}

// Expose data for pages
export { RESTAURANTS, CATEGORIES, PRODUCTS, OFFERS, TESTIMONIALS, TEAM };
