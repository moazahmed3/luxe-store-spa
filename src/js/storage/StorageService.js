/**
 * storage/StorageService.js
 * Centralized LocalStorage API — typed, safe, reactive-ready.
 * All data I/O flows through this module to keep concerns separated.
 */

const KEYS = {
  USERS:   'luxe_users',
  SESSION: 'luxe_session',
  CART:    'luxe_cart',
  WISHLIST:'luxe_wishlist',
};

// ── Generic helpers ──────────────────────────────────────────

const _get = (key) => {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
};

const _set = (key, value) => {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch {
    return false;
  }
};

const _remove = (key) => localStorage.removeItem(key);

// ── Users ────────────────────────────────────────────────────

export const getUsers = () => _get(KEYS.USERS) ?? [];

export const saveUser = (user) => {
  const users = getUsers();
  users.push(user);
  return _set(KEYS.USERS, users);
};

export const findUserByEmail = (email) =>
  getUsers().find((u) => u.email.toLowerCase() === email.toLowerCase()) ?? null;

export const emailExists = (email) => Boolean(findUserByEmail(email));

// ── Session ──────────────────────────────────────────────────

export const getSession = () => _get(KEYS.SESSION);

export const setSession = (user) =>
  _set(KEYS.SESSION, {
    email:    user.email,
    username: user.username,
    loggedAt: Date.now(),
  });

export const clearSession = () => _remove(KEYS.SESSION);

export const isLoggedIn = () => Boolean(getSession());

// ── Cart ─────────────────────────────────────────────────────

export const getCart = () => _get(KEYS.CART) ?? [];

export const saveCart = (cart) => _set(KEYS.CART, cart);

export const addToCart = (product) => {
  const cart = getCart();
  const existing = cart.find((item) => item.id === product.id);

  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ ...product, qty: 1 });
  }
  return _set(KEYS.CART, cart);
};

export const removeFromCart = (productId) => {
  const cart = getCart().filter((item) => item.id !== productId);
  return _set(KEYS.CART, cart);
};

export const updateCartQty = (productId, delta) => {
  const cart = getCart();
  const item = cart.find((i) => i.id === productId);
  if (!item) return false;

  item.qty += delta;
  if (item.qty <= 0) return removeFromCart(productId);
  return _set(KEYS.CART, cart);
};

export const getCartTotal = () =>
  getCart().reduce((sum, item) => sum + item.price * item.qty, 0);

export const getCartCount = () =>
  getCart().reduce((sum, item) => sum + item.qty, 0);

export const clearCart = () => _remove(KEYS.CART);

// ── Wishlist ─────────────────────────────────────────────────

export const getWishlist = () => _get(KEYS.WISHLIST) ?? [];

export const isWishlisted = (productId) =>
  getWishlist().some((item) => item.id === productId);

export const toggleWishlist = (product) => {
  const list = getWishlist();
  const idx = list.findIndex((item) => item.id === product.id);

  if (idx > -1) {
    list.splice(idx, 1);
  } else {
    list.push(product);
  }
  return _set(KEYS.WISHLIST, list);
};

export const removeFromWishlist = (productId) => {
  const list = getWishlist().filter((item) => item.id !== productId);
  return _set(KEYS.WISHLIST, list);
};
