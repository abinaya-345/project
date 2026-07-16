// checkout.js — FreshBite checkout form validation and order placement
import { cartTotals, clearCart } from './cart.js';
import { saveOrder } from './login.js';
import { Store, toast, getCart, getProduct } from './app.js';

export function validateField(input) {
  const val = input.value.trim();
  const group = input.closest('.form-group');
  let valid = true;
  const name = input.name;

  if (name === 'fullName') {
    valid = val.length >= 3;
  } else if (name === 'mobile') {
    valid = /^[6-9]\d{9}$/.test(val);
  } else if (name === 'address') {
    valid = val.length >= 10;
  } else if (name === 'landmark') {
    valid = val.length >= 2;
  } else if (name === 'pincode') {
    valid = /^\d{6}$/.test(val);
  } else if (name === 'payment') {
    valid = !!val;
  } else if (name === 'deliveryTime') {
    valid = !!val;
  }

  group.classList.toggle('invalid', !valid);
  return valid;
}

export function validateForm(form) {
  let ok = true;
  form.querySelectorAll('input, select').forEach((input) => {
    if (input.name) {
      if (!validateField(input)) ok = false;
    }
  });
  return ok;
}

export function generateOrderId() {
  const t = Date.now().toString().slice(-6);
  const r = Math.floor(Math.random() * 100).toString().padStart(2, '0');
  return `FB${t}${r}`;
}

export function placeOrder(form) {
  if (!validateForm(form)) {
    toast('Please fix the errors');
    return false;
  }
  const cart = getCart();
  if (cart.length === 0) {
    toast('Your cart is empty');
    return false;
  }

  const totals = cartTotals();
  const orderId = generateOrderId();
  const items = cart.map((c) => {
    const p = getProduct(c.id);
    return { name: p.name, price: p.price, qty: c.qty, image: p.image };
  });

  const order = {
    id: orderId,
    date: new Date().toISOString(),
    items,
    total: totals.total,
    delivery: totals.delivery,
    discount: totals.discount,
    customer: {
      fullName: form.fullName.value.trim(),
      mobile: form.mobile.value.trim(),
      address: form.address.value.trim(),
      landmark: form.landmark.value.trim(),
      pincode: form.pincode.value.trim(),
      payment: form.payment.value,
      deliveryTime: form.deliveryTime.value,
    },
  };

  saveOrder(order);
  Store.set('fb_last_order', order);
  clearCart();
  showSuccessModal(orderId);
  return true;
}

export function showSuccessModal(orderId) {
  const overlay = document.createElement('div');
  overlay.className = 'modal-overlay';
  overlay.innerHTML = `
    <div class="modal">
      <div class="success-icon">✓</div>
      <h3>Order Placed Successfully!</h3>
      <p>Thank you for ordering with FreshBite.</p>
      <p class="order-id">Order ID: ${orderId}</p>
      <p>Estimated delivery in 30 minutes.</p>
      <a href="account.html" class="btn btn-primary btn-block" style="margin-bottom:10px;">View My Orders</a>
      <a href="menu.html" class="btn btn-outline btn-block">Continue Shopping</a>
    </div>`;
  document.body.appendChild(overlay);
  requestAnimationFrame(() => overlay.classList.add('show'));
  overlay.addEventListener('click', (e) => {
    if (e.target === overlay || e.target.closest('a')) {
      setTimeout(() => overlay.remove(), 200);
      overlay.classList.remove('show');
    }
  });
}
