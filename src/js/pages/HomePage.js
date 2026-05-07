/**
 * pages/HomePage.js
 * Orchestrates the home view: navbar, products grid, search, filter, sort.
 * Acts as the controller layer — delegates rendering to specialized modules.
 */

import { getSession, clearSession, addToCart, getCart } from '../storage/StorageService.js';
import {
  fetchAllProducts,
  fetchCategories,
  filterBySearch,
  filterByCategory,
  sortProducts,
} from '../products/ProductService.js';
import {
  renderProductCard,
  renderSkeletons,
  renderProductModal,
} from '../products/ProductCard.js';
import { renderCartPanel, updateCartBadge } from '../cart/CartUI.js';
import { renderWishlistPanel, updateWishlistBadge, handleWishlistToggle } from '../wishlist/WishlistUI.js';
import { showToast } from '../ui/toast.js';
import { debounce, formatPrice } from '../ui/domHelpers.js';
import { navigate, ROUTES } from '../router/Router.js';

// ── Module state ──────────────────────────────────────────────
let _allProducts = [];
let _categories  = [];
let _searchQuery = '';
let _activeCategory = 'all';
let _sortMode    = 'default';
let _currentProduct = null; // product currently open in modal

// ── Entry point ───────────────────────────────────────────────

export const renderHome = async () => {
  const session = getSession();
  if (!session) { navigate(ROUTES.LOGIN); return; }

  const app = document.getElementById('app');
  app.innerHTML = _homeTemplate(session);
  app.className = 'page-enter';

  // Show skeletons immediately
  document.getElementById('products-grid').innerHTML = renderSkeletons(8);

  // Load data concurrently
  try {
    [_allProducts, _categories] = await Promise.all([
      fetchAllProducts(),
      fetchCategories(),
    ]);
  } catch (err) {
    _showFetchError();
    return;
  }

  _populateCategoryFilter();
  _renderProducts();
  _bindHomeEvents();

  // Init offcanvas panels
  updateCartBadge();
  updateWishlistBadge();
  renderCartPanel();
  renderWishlistPanel();
};

// ── Templates ─────────────────────────────────────────────────

const _homeTemplate = ({ username }) => /* html */ `
<!-- ── Navbar ───────────────────────────────────────────── -->
<nav class="luxe-navbar navbar">
  <div class="container-fluid px-4">
    <a class="navbar-brand" href="#/home">LUXE</a>

    <span class="nav-greeting d-none d-md-inline">
      Welcome, <strong>${username}</strong>
    </span>

    <div class="d-flex align-items-center gap-2 ms-auto">
      <!-- Wishlist -->
      <button class="nav-icon-btn"
        data-bs-toggle="offcanvas" data-bs-target="#wishlistOffcanvas"
        aria-label="Open wishlist" title="Wishlist">
        <i class="bi bi-heart"></i>
        <span class="badge" id="wishlist-badge" style="display:none">0</span>
      </button>

      <!-- Cart -->
      <button class="nav-icon-btn"
        data-bs-toggle="offcanvas" data-bs-target="#cartOffcanvas"
        aria-label="Open cart" title="Cart">
        <i class="bi bi-bag"></i>
        <span class="badge" id="cart-badge" style="display:none">0</span>
      </button>

      <!-- Logout -->
      <button class="btn-logout" id="logout-btn" aria-label="Logout">
        <i class="bi bi-box-arrow-right"></i>
        <span class="d-none d-sm-inline">Logout</span>
      </button>
    </div>
  </div>
</nav>

<!-- ── Hero ──────────────────────────────────────────────── -->
<section class="home-hero">
  <div class="container">
    <div class="hero-eyebrow">
      <i class="bi bi-lightning-charge-fill"></i>
      Curated Collections
    </div>
    <h1 class="hero-title">
      Shop the <span>Finest</span><br/>Selection
    </h1>
    <p class="hero-desc">
      From electronics to fashion — discover premium products 
      handpicked for discerning tastes.
    </p>
  </div>
</section>

<!-- ── Controls Bar ──────────────────────────────────────── -->
<div class="controls-bar">
  <div class="container">
    <div class="d-flex flex-wrap gap-3 align-items-center">
      <!-- Search -->
      <div class="search-field">
        <i class="bi bi-search search-icon"></i>
        <input
          type="search"
          id="search-input"
          class="form-control"
          placeholder="Search products…"
          aria-label="Search products"
          autocomplete="off"
        />
        <button class="clear-search" id="clear-search" aria-label="Clear search">
          <i class="bi bi-x-lg"></i>
        </button>
      </div>

      <!-- Category filter -->
      <select class="form-select filter-select" id="category-filter" aria-label="Filter by category">
        <option value="all">All Categories</option>
      </select>

      <!-- Sort -->
      <select class="form-select sort-select" id="sort-select" aria-label="Sort products">
        <option value="default">Default Order</option>
        <option value="price-asc">Price: Low → High</option>
        <option value="price-desc">Price: High → Low</option>
        <option value="rating">Top Rated</option>
      </select>

      <span class="results-count ms-auto d-none d-md-block" id="results-count"></span>
    </div>
  </div>
</div>

<!-- ── Products ───────────────────────────────────────────── -->
<section class="products-section">
  <div class="container">
    <div class="products-grid" id="products-grid">
      <!-- Products injected here -->
    </div>
  </div>
</section>

<!-- ── Footer ─────────────────────────────────────────────── -->
<footer class="luxe-footer">
  <p>© ${new Date().getFullYear()} <span>LUXE STORE</span> · All rights reserved · Powered by FakeStore API</p>
</footer>
`;

// ── Populate categories ───────────────────────────────────────

const _populateCategoryFilter = () => {
  const select = document.getElementById('category-filter');
  if (!select) return;

  _categories.forEach((cat) => {
    const opt = document.createElement('option');
    opt.value = cat;
    opt.textContent = cat.replace(/\b\w/g, (c) => c.toUpperCase());
    select.appendChild(opt);
  });
};

// ── Render / filter products ──────────────────────────────────

const _renderProducts = () => {
  const grid = document.getElementById('products-grid');
  if (!grid) return;

  let filtered = filterBySearch(_allProducts, _searchQuery);
  filtered = filterByCategory(filtered, _activeCategory);
  filtered = sortProducts(filtered, _sortMode);

  const countEl = document.getElementById('results-count');
  if (countEl) {
    countEl.innerHTML = `Showing <strong>${filtered.length}</strong> of ${_allProducts.length} products`;
  }

  if (filtered.length === 0) {
    grid.innerHTML = /* html */ `
      <div class="no-results">
        <i class="bi bi-search"></i>
        <h3>No products found</h3>
        <p>Try adjusting your search or filters.</p>
      </div>`;
    return;
  }

  grid.innerHTML = filtered.map(renderProductCard).join('');
};

// ── Event bindings ────────────────────────────────────────────

const _bindHomeEvents = () => {
  // Logout
  document.getElementById('logout-btn')?.addEventListener('click', _handleLogout);

  // Search (debounced)
  const searchInput = document.getElementById('search-input');
  const clearBtn    = document.getElementById('clear-search');

  searchInput?.addEventListener('input', debounce((e) => {
    _searchQuery = e.target.value;
    clearBtn?.classList.toggle('visible', _searchQuery.length > 0);
    _renderProducts();
  }, 300));

  clearBtn?.addEventListener('click', () => {
    searchInput.value = '';
    _searchQuery = '';
    clearBtn.classList.remove('visible');
    _renderProducts();
  });

  // Category filter
  document.getElementById('category-filter')?.addEventListener('change', (e) => {
    _activeCategory = e.target.value;
    _renderProducts();
  });

  // Sort
  document.getElementById('sort-select')?.addEventListener('change', (e) => {
    _sortMode = e.target.value;
    _renderProducts();
  });

  // Delegated click on product grid
  document.getElementById('products-grid')?.addEventListener('click', _handleGridClick);

  // Modal qty stepper + add to cart (using event delegation on document)
  document.addEventListener('click', _handleModalActions);

  // Offcanvas events — re-render panels on open
  document.getElementById('cartOffcanvas')?.addEventListener('show.bs.offcanvas', () => {
    renderCartPanel();
  });
  document.getElementById('wishlistOffcanvas')?.addEventListener('show.bs.offcanvas', () => {
    renderWishlistPanel();
  });
};

// ── Grid click delegation ────────────────────────────────────

const _handleGridClick = (e) => {
  const actionEl = e.target.closest('[data-action]');
  const cardEl   = e.target.closest('.product-card');

  if (!cardEl) return;

  const productId = parseInt(cardEl.dataset.id, 10);
  const product   = _allProducts.find((p) => p.id === productId);
  if (!product) return;

  if (!actionEl) {
    // Click on card (not on a button) → open detail modal
    _openProductModal(product);
    return;
  }

  const action = actionEl.dataset.action;

  if (action === 'add-cart') {
    e.stopPropagation(); // don't open modal
    _addProductToCart(product, actionEl);
  }

  if (action === 'wishlist') {
    e.stopPropagation();
    handleWishlistToggle(product);
  }
};

// ── Add to cart helper ────────────────────────────────────────

const _addProductToCart = (product, btn) => {
  addToCart(product);
  updateCartBadge();
  renderCartPanel();

  showToast({
    title:   'Added to cart!',
    message: product.title.slice(0, 40) + '…',
    type:    'success',
  });

  // Visual feedback on button
  const original = btn.innerHTML;
  btn.innerHTML = '<i class="bi bi-check2"></i> Added';
  btn.classList.add('added');
  btn.disabled = true;
  setTimeout(() => {
    btn.innerHTML = original;
    btn.classList.remove('added');
    btn.disabled = false;
  }, 1500);
};

// ── Product modal ─────────────────────────────────────────────

const _openProductModal = (product) => {
  _currentProduct = product;
  _modalQty = 1;

  const body = document.getElementById('product-modal-body');
  if (!body) return;

  body.innerHTML = renderProductModal(product);
  _updateModalQtyDisplay();

  const modal = new bootstrap.Modal(document.getElementById('productModal'));
  modal.show();
};

let _modalQty = 1;

const _handleModalActions = (e) => {
  const target = e.target.closest('[data-action]');
  if (!target || !_currentProduct) return;

  const action = target.dataset.action;

  if (action === 'modal-add-cart') {
    for (let i = 0; i < _modalQty; i++) addToCart(_currentProduct);
    updateCartBadge();
    renderCartPanel();
    showToast({ title: `${_modalQty}× added to cart!`, type: 'success' });
    bootstrap.Modal.getInstance(document.getElementById('productModal'))?.hide();
    _currentProduct = null;
  }

  if (action === 'modal-wishlist') {
    handleWishlistToggle(_currentProduct);
  }

  if (action === undefined) {
    const incBtn = e.target.closest('#modal-qty-inc');
    const decBtn = e.target.closest('#modal-qty-dec');
    if (incBtn) { _modalQty++; _updateModalQtyDisplay(); }
    if (decBtn && _modalQty > 1) { _modalQty--; _updateModalQtyDisplay(); }
  }
};

// Qty stepper uses IDs not data-action so separate binding
document.addEventListener('click', (e) => {
  if (e.target.closest('#modal-qty-inc')) {
    _modalQty++;
    _updateModalQtyDisplay();
  }
  if (e.target.closest('#modal-qty-dec') && _modalQty > 1) {
    _modalQty--;
    _updateModalQtyDisplay();
  }
});

const _updateModalQtyDisplay = () => {
  const el = document.getElementById('modal-qty-val');
  if (el) el.textContent = _modalQty;
};

// ── Logout ────────────────────────────────────────────────────

const _handleLogout = () => {
  clearSession();
  showToast({ title: 'Signed out successfully', type: 'info' });
  navigate(ROUTES.LOGIN);
};

// ── Error state ───────────────────────────────────────────────

const _showFetchError = () => {
  const grid = document.getElementById('products-grid');
  if (grid) {
    grid.innerHTML = /* html */ `
      <div class="no-results" style="grid-column:1/-1">
        <i class="bi bi-wifi-off" style="color:var(--clr-danger)"></i>
        <h3>Failed to load products</h3>
        <p>Check your internet connection and <a href="#/home" style="color:var(--clr-gold)">try again</a>.</p>
      </div>`;
  }
};
