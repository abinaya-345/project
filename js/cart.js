// cart.js — FreshBite cart logic: add, update, remove, totals, coupon, rendering
import { getCart, setCart, addToCart, getProduct, Store, toast } from './app.js';

export const COUPONS = {
  FRESH50: { type: 'percent', value: 50, max: 100, label: '50% off (max ₹100)' },
  FREEDEL: { type: 'delivery', value: 0, label: 'Free delivery' },
  WELCOME125: { type: 'flat', value: 125, label: '₹125 off' },
};

export function cartSubtotal() {
  return getCart().reduce((sum, item) => {
    const p = getProduct(item.id);
    return p ? sum + p.price * item.qty : sum;
  }, 0);
}

export function applyCoupon(code) {
  const c = COUPONS[code.toUpperCase()];
  if (!c) return { ok: false, msg: 'Invalid coupon code' };
  Store.set('fb_coupon', code.toUpperCase());
  return { ok: true, msg: `Coupon applied: ${c.label}` };
}

export function getActiveCoupon() {
  return Store.get('fb_coupon', null);
}

export function clearCoupon() {
  Store.remove('fb_coupon');
}

export function cartTotals() {
  const subtotal = cartSubtotal();
  let delivery = subtotal >= 399 ? 0 : 40;
  let discount = 0;
  const code = getActiveCoupon();
  const coupon = code ? COUPONS[code] : null;
  if (coupon) {
    if (coupon.type === 'percent') discount = Math.min((subtotal * coupon.value) / 100, coupon.max);
    else if (coupon.type === 'flat') discount = coupon.value;
    else if (coupon.type === 'delivery') delivery = 0;
  }
  const total = Math.max(0, subtotal - discount + delivery);
  return { subtotal, delivery, discount, total, couponCode: code };
}

export function changeQty(id, delta) {
  const cart = getCart();
  const item = cart.find((c) => c.id === id);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) {
    const i = cart.indexOf(item);
    cart.splice(i, 1);
  }
  setCart(cart);
}

export function removeItem(id) {
  const cart = getCart().filter((c) => c.id !== id);
  setCart(cart);
  toast('Item removed');
}

export function clearCart() {
  setCart([]);
  clearCoupon();
}

// ---------- Render cart page ----------
export function renderCartPage() {
  const mount = document.getElementById('cartContent');
  if (!mount) return;
  const cart = getCart();

  if (cart.length === 0) {
    mount.innerHTML = `
      <div class="empty-state">
        <div class="empty-icon">🛒</div>
        <h3>Your cart is empty</h3>
        <p>Looks like you haven't added anything yet.</p>
        <a href="menu.html" class="btn btn-primary">Browse Menu</a>
      </div>`;
    return;
  }

  const items = cart
    .map((item) => {
      const p = getProduct(item.id);
      if (!p) return '';
      return `
      <div class="cart-item" data-id="${p.id}">
        <img src="${p.image}" alt="${p.name}" loading="lazy" />
        <div class="cart-item-info">
          <h4>${p.name}</h4>
          <p class="muted">${p.restaurant} · ₹${p.price}</p>
          <div class="cart-item-actions">
            <div class="qty-selector">
              <button class="qty-dec" data-id="${p.id}">−</button>
              <span>${item.qty}</span>
              <button class="qty-inc" data-id="${p.id}">+</button>
            </div>
            <button class="icon-btn remove-btn" data-id="${p.id}" aria-label="Remove">🗑️</button>
          </div>
        </div>
        <div class="cart-item-price">₹${p.price * item.qty}</div>
      </div>`;
    })
    .join('');

  const t = cartTotals();
  const couponBox = `
    <div class="coupon-box">
      <input type="text" id="couponInput" placeholder="Enter coupon code" />
      <button class="btn btn-dark btn-sm" id="applyCoupon">Apply</button>
    </div>
    ${t.couponCode ? `<p class="coupon-applied">✓ ${t.couponCode} applied · <a href="#" id="removeCoupon">remove</a></p>` : '<p class="muted" style="font-size:0.8rem;">Try FRESH50, FREEDEL, WELCOME125</p>'}
  `;

  mount.innerHTML = `
    <div class="cart-grid">
      <div class="cart-items">${items}
        <button class="btn btn-outline btn-sm" id="clearCart" style="margin-top:14px;">Clear Cart</button>
      </div>
      <aside class="cart-summary">
        <h3>Order Summary</h3>
        <div class="summary-row"><span>Subtotal</span><span>₹${t.subtotal}</span></div>
        <div class="summary-row"><span>Delivery</span><span>${t.delivery === 0 ? 'FREE' : '₹' + t.delivery}</span></div>
        ${t.discount > 0 ? `<div class="summary-row" style="color:var(--success)"><span>Discount</span><span>−₹${t.discount}</span></div>` : ''}
        ${couponBox}
        <div class="summary-row total"><span>Grand Total</span><span>₹${t.total}</span></div>
        <a href="checkout.html" class="btn btn-primary btn-block" style="margin-top:14px;">Proceed to Checkout</a>
        <div class="delivery-timer" style="margin-top:14px;">⏱️ Est. delivery in 30 min</div>
      </aside>
    </div>`;

  // Bind events
  mount.querySelectorAll('.qty-inc').forEach((b) => b.addEventListener('click', () => { changeQty(b.dataset.id, 1); renderCartPage(); }));
  mount.querySelectorAll('.qty-dec').forEach((b) => b.addEventListener('click', () => { changeQty(b.dataset.id, -1); renderCartPage(); }));
  mount.querySelectorAll('.remove-btn').forEach((b) => b.addEventListener('click', () => { removeItem(b.dataset.id); renderCartPage(); }));
  document.getElementById('clearCart')?.addEventListener('click', () => { clearCart(); renderCartPage(); });
  document.getElementById('applyCoupon')?.addEventListener('click', () => {
    const code = document.getElementById('couponInput').value.trim();
    if (!code) return;
    const r = applyCoupon(code);
    toast(r.msg);
    if (r.ok) renderCartPage();
  });
  document.getElementById('removeCoupon')?.addEventListener('click', (e) => {
    e.preventDefault();
    clearCoupon();
    renderCartPage();
  });
}
