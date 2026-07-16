// wishlist.js — FreshBite wishlist rendering and toggle
import { getWishlist, toggleWishlist, isWishlisted, getProduct, toast } from './app.js';

export function renderWishlistPage() {
  const mount = document.getElementById('wishlistContent');
  if (!mount) return;
  const ids = getWishlist();
  if (ids.length === 0) {
    mount.innerHTML = `
      <div class="empty-state">
        <div class="empty-icon">💝</div>
        <h3>Your wishlist is empty</h3>
        <p>Tap the heart on any dish to save it here.</p>
        <a href="menu.html" class="btn btn-primary">Browse Menu</a>
      </div>`;
    return;
  }
  const cards = ids
    .map((id) => {
      const p = getProduct(id);
      if (!p) return '';
      return `
      <div class="dish-card" data-id="${p.id}">
        <div class="card-img">
          <img src="${p.image}" alt="${p.name}" loading="lazy" />
          <button class="fav-btn active" data-wish="${p.id}"><span>♥</span></button>
        </div>
        <div class="card-body">
          <div class="card-title">${p.name}</div>
          <div class="card-meta">
            <span class="veg-dot ${p.veg ? '' : 'nonveg'}"></span>
            <span>${p.restaurant}</span>
            <span class="rating-pill">★ ${p.rating}</span>
          </div>
          <div class="card-foot">
            <span class="card-price">₹${p.price}</span>
            <a href="product.html?id=${p.id}" class="btn btn-primary btn-sm">View</a>
          </div>
        </div>
      </div>`;
    })
    .join('');
  mount.innerHTML = `<div class="grid-4">${cards}</div>`;
  mount.querySelectorAll('[data-wish]').forEach((b) =>
    b.addEventListener('click', () => {
      toggleWishlist(b.dataset.wish);
      toast('Removed from wishlist');
      renderWishlistPage();
    })
  );
}

// Heart toggle used across pages
export function wishButton(product) {
  const active = isWishlisted(product.id);
  return `<button class="fav-btn ${active ? 'active' : ''}" data-wish="${product.id}" aria-label="Wishlist"><span>${active ? '♥' : '♡'}</span></button>`;
}

export function bindWishButtons(scope = document) {
  scope.querySelectorAll('[data-wish]').forEach((b) => {
    if (b.dataset.bound) return;
    b.dataset.bound = '1';
    b.addEventListener('click', (e) => {
      e.preventDefault();
      const added = toggleWishlist(b.dataset.wish);
      toast(added ? 'Added to wishlist' : 'Removed from wishlist');
      const active = isWishlisted(b.dataset.wish);
      b.classList.toggle('active', active);
      b.querySelector('span').textContent = active ? '♥' : '♡';
    });
  });
}
