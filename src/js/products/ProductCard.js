/**
 * products/ProductCard.js
 * Pure render functions for product cards and the detail modal.
 */

import { renderStars, formatPrice, truncate } from '../ui/domHelpers.js';
import { isWishlisted } from '../storage/StorageService.js';

/**
 * Render a single product card HTML string
 * @param {Object} product - FakeStore product object
 * @returns {string} HTML
 */
export const renderProductCard = (product) => {
  const { id, title, price, image, category, rating } = product;
  const wishlisted = isWishlisted(id);

  return /* html */ `
    <div class="product-card" data-id="${id}" role="article" tabindex="0" aria-label="${title}">
      <div class="card-image-wrapper">
        <img
          src="${image}"
          alt="${title}"
          loading="lazy"
          onerror="this.src='https://via.placeholder.com/300x300/1A1D24/C9A84C?text=LUXE'"
        />
        <span class="card-category-tag">${_formatCategory(category)}</span>
        <button
          class="card-wishlist-btn ${wishlisted ? 'wishlisted' : ''}"
          data-action="wishlist"
          data-id="${id}"
          aria-label="${wishlisted ? 'Remove from wishlist' : 'Add to wishlist'}"
          title="${wishlisted ? 'Remove from wishlist' : 'Add to wishlist'}"
        >
          <i class="bi ${wishlisted ? 'bi-heart-fill' : 'bi-heart'}"></i>
        </button>
      </div>

      <div class="card-body-content">
        <p class="card-title-text">${title}</p>
        <div class="card-rating">
          ${renderStars(rating.rate, rating.count)}
        </div>
        <div class="card-footer-row">
          <span class="card-price">${formatPrice(price)}</span>
          <button
            class="btn-add-cart"
            data-action="add-cart"
            data-id="${id}"
            aria-label="Add ${truncate(title, 30)} to cart"
          >
            <i class="bi bi-bag-plus"></i>
            Add
          </button>
        </div>
      </div>
    </div>
  `;
};

/**
 * Render skeleton loader cards (shown while fetching)
 * @param {number} count
 */
export const renderSkeletons = (count = 8) =>
  Array.from({ length: count })
    .map(() => /* html */ `
      <div class="skeleton-card">
        <div class="skeleton skeleton-img"></div>
        <div class="skeleton skeleton-line mt-3"></div>
        <div class="skeleton skeleton-line short"></div>
        <div class="skeleton skeleton-line price mb-3"></div>
      </div>
    `)
    .join('');

/**
 * Render the product detail modal body
 * @param {Object} product
 */
export const renderProductModal = (product) => {
  const { title, price, image, category, description, rating } = product;

  return /* html */ `
    <button class="modal-close-btn" data-bs-dismiss="modal" aria-label="Close">
      <i class="bi bi-x-lg"></i>
    </button>
    <div class="row g-0">
      <div class="col-lg-5">
        <div class="modal-product-img-wrap">
          <img
            src="${image}"
            alt="${title}"
            class="modal-product-img"
            onerror="this.src='https://via.placeholder.com/400x400/F5F3EE/C9A84C?text=LUXE'"
          />
        </div>
      </div>
      <div class="col-lg-7">
        <div class="modal-product-info">
          <p class="modal-product-category">${_formatCategory(category)}</p>
          <h2 class="modal-product-title">${title}</h2>

          <div class="d-flex align-items-center gap-3">
            ${renderStars(rating.rate, rating.count)}
            <span class="text-mist" style="font-size:0.8rem">${rating.rate}/5</span>
          </div>

          <p class="modal-product-price">${formatPrice(price)}</p>

          <p class="modal-product-desc">${description}</p>

          <div class="d-flex align-items-center gap-4 flex-wrap">
            <div class="qty-stepper" id="modal-qty-stepper">
              <button class="qty-btn" id="modal-qty-dec" aria-label="Decrease">
                <i class="bi bi-dash"></i>
              </button>
              <span class="qty-value" id="modal-qty-val">1</span>
              <button class="qty-btn" id="modal-qty-inc" aria-label="Increase">
                <i class="bi bi-plus"></i>
              </button>
            </div>
            <button class="btn-add-cart flex-grow-1"
              style="padding:.75rem 1.5rem;font-size:1rem;"
              id="modal-add-cart"
              data-action="modal-add-cart"
            >
              <i class="bi bi-bag-plus me-2"></i>Add to Cart
            </button>
          </div>

          <button class="btn w-100 mt-2"
            style="background:transparent;border:1px solid rgba(201,168,76,0.3);color:var(--clr-gold);padding:.6rem;border-radius:8px;font-size:.85rem;cursor:pointer;"
            data-action="modal-wishlist"
          >
            <i class="bi bi-heart me-2"></i>Save to Wishlist
          </button>
        </div>
      </div>
    </div>
  `;
};

// ── Helpers ───────────────────────────────────────────────────

const _formatCategory = (cat) =>
  cat.split(' ').map((w) => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');
