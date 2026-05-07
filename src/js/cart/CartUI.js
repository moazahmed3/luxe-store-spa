/**
 * cart/CartUI.js
 * Renders and updates the Cart offcanvas panel.
 */

import {
  getCart,
  removeFromCart,
  updateCartQty,
  getCartTotal,
  getCartCount,
} from '../storage/StorageService.js';
import { formatPrice } from '../ui/domHelpers.js';
import { showToast } from '../ui/toast.js';

// ── Badge update ──────────────────────────────────────────────

export const updateCartBadge = () => {
  const badge = document.getElementById('cart-badge');
  if (!badge) return;
  const count = getCartCount();
  badge.textContent = count;
  badge.style.display = count > 0 ? 'flex' : 'none';
};

// ── Render offcanvas body ─────────────────────────────────────

export const renderCartPanel = () => {
  const body   = document.getElementById('cart-offcanvas-body');
  const footer = document.getElementById('cart-footer');
  if (!body || !footer) return;

  const cart = getCart();

  if (cart.length === 0) {
    body.innerHTML = `
      <div class="empty-state">
        <i class="bi bi-bag text-mist"></i>
        <p>Your cart is empty.<br/>Start shopping to add items.</p>
      </div>`;
    footer.innerHTML = '';
    return;
  }

  body.innerHTML = cart.map(_renderCartItem).join('');
  footer.innerHTML = _renderCartFooter();

  // Bind cart item events
  body.querySelectorAll('[data-cart-action]').forEach((el) => {
    el.addEventListener('click', _handleCartAction);
  });
};

const _renderCartItem = ({ id, title, price, image, qty }) => /* html */ `
  <div class="cart-item" data-item-id="${id}">
    <img src="${image}" alt="${title}" class="cart-item-img"
      onerror="this.src='https://via.placeholder.com/64x64/F5F3EE/C9A84C?text=?'" />
    <div class="cart-item-info">
      <p class="cart-item-name">${title}</p>
      <div class="d-flex align-items-center gap-3 mt-2">
        <div class="qty-stepper">
          <button class="qty-btn" data-cart-action="dec" data-id="${id}" aria-label="Decrease">
            <i class="bi bi-dash"></i>
          </button>
          <span class="qty-value" id="qty-${id}">${qty}</span>
          <button class="qty-btn" data-cart-action="inc" data-id="${id}" aria-label="Increase">
            <i class="bi bi-plus"></i>
          </button>
        </div>
        <span class="cart-item-price">${formatPrice(price * qty)}</span>
      </div>
    </div>
    <button class="cart-item-remove" data-cart-action="remove" data-id="${id}" aria-label="Remove item">
      <i class="bi bi-trash3"></i>
    </button>
  </div>
`;

const _renderCartFooter = () => /* html */ `
  <div class="cart-total-row">
    <span class="cart-total-label">Total</span>
    <span class="cart-total-price" id="cart-total-price">${formatPrice(getCartTotal())}</span>
  </div>
  <button class="btn-checkout" onclick="alert('Checkout coming soon! 🛍️')">
    <i class="bi bi-lock-fill me-2"></i>Proceed to Checkout
  </button>
`;

// ── Event handler ─────────────────────────────────────────────

const _handleCartAction = (e) => {
  const btn    = e.currentTarget;
  const action = btn.dataset.cartAction;
  const id     = parseInt(btn.dataset.id, 10);

  switch (action) {
    case 'inc':
      updateCartQty(id, +1);
      break;
    case 'dec':
      updateCartQty(id, -1);
      break;
    case 'remove':
      removeFromCart(id);
      showToast({ title: 'Removed from cart', type: 'info' });
      break;
  }

  renderCartPanel();
  updateCartBadge();
};
