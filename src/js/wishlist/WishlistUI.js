/**
 * wishlist/WishlistUI.js
 * Renders and updates the Wishlist offcanvas panel.
 */

import {
  getWishlist,
  toggleWishlist,
  removeFromWishlist,
  addToCart,
  isWishlisted,
  getCart,
} from '../storage/StorageService.js';
import { formatPrice } from '../ui/domHelpers.js';
import { showToast } from '../ui/toast.js';
import { updateCartBadge, renderCartPanel } from '../cart/CartUI.js';

// ── Badge update ──────────────────────────────────────────────

export const updateWishlistBadge = () => {
  const badge = document.getElementById('wishlist-badge');
  if (!badge) return;
  const count = getWishlist().length;
  badge.textContent = count;
  badge.style.display = count > 0 ? 'flex' : 'none';
};

// ── Render panel ──────────────────────────────────────────────

export const renderWishlistPanel = () => {
  const body = document.getElementById('wishlist-offcanvas-body');
  if (!body) return;

  const list = getWishlist();

  if (list.length === 0) {
    body.innerHTML = `
      <div class="empty-state">
        <i class="bi bi-heart text-mist"></i>
        <p>Your wishlist is empty.<br/>Save items you love!</p>
      </div>`;
    return;
  }

  body.innerHTML = list.map(_renderWishlistItem).join('');

  body.querySelectorAll('[data-wl-action]').forEach((el) => {
    el.addEventListener('click', _handleWishlistAction);
  });
};

const _renderWishlistItem = ({ id, title, price, image }) => /* html */ `
  <div class="wishlist-item" data-wl-id="${id}">
    <img src="${image}" alt="${title}" class="wishlist-item-img"
      onerror="this.src='https://via.placeholder.com/56x56/F5F3EE/C9A84C?text=?'" />
    <div class="wishlist-item-name">
      <p style="margin:0;font-size:0.8rem;color:var(--clr-silver)">${title}</p>
      <p style="margin:0;font-size:0.85rem;color:var(--clr-gold);font-weight:600;margin-top:4px">${formatPrice(price)}</p>
    </div>
    <div class="wishlist-item-actions">
      <button class="btn-wishlist-cart" data-wl-action="to-cart" data-id="${id}" title="Add to cart">
        <i class="bi bi-bag-plus"></i>
      </button>
      <button class="btn-wishlist-remove" data-wl-action="remove" data-id="${id}" title="Remove">
        <i class="bi bi-trash3"></i>
      </button>
    </div>
  </div>
`;

// ── Event handler ─────────────────────────────────────────────

const _handleWishlistAction = (e) => {
  const btn    = e.currentTarget;
  const action = btn.dataset.wlAction;
  const id     = parseInt(btn.dataset.id, 10);

  const list    = getWishlist();
  const product = list.find((p) => p.id === id);
  if (!product) return;

  switch (action) {
    case 'remove':
      removeFromWishlist(id);
      showToast({ title: 'Removed from wishlist', type: 'info' });
      _refreshCardWishlistBtn(id, false);
      break;
    case 'to-cart':
      addToCart(product);
      showToast({ title: 'Added to cart!', type: 'success' });
      updateCartBadge();
      renderCartPanel();
      break;
  }

  renderWishlistPanel();
  updateWishlistBadge();
};

// ── Toggle from product card ──────────────────────────────────

export const handleWishlistToggle = (product) => {
  toggleWishlist(product);
  const added = isWishlisted(product.id);

  showToast({
    title:   added ? 'Added to wishlist!' : 'Removed from wishlist',
    type:    added ? 'success' : 'info',
  });

  _refreshCardWishlistBtn(product.id, added);
  renderWishlistPanel();
  updateWishlistBadge();
};

// Refresh the wishlist heart button on the product card in the grid
const _refreshCardWishlistBtn = (id, wishlisted) => {
  const btn = document.querySelector(`.card-wishlist-btn[data-id="${id}"]`);
  if (!btn) return;
  const icon = btn.querySelector('i');

  btn.classList.toggle('wishlisted', wishlisted);
  btn.setAttribute('aria-label', wishlisted ? 'Remove from wishlist' : 'Add to wishlist');
  icon.className = `bi ${wishlisted ? 'bi-heart-fill' : 'bi-heart'}`;
};
