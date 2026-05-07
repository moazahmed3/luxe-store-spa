/**
 * router/Router.js
 * Simple hash-based SPA router with route guards.
 * Uses window.location.hash → '#/login', '#/register', '#/home'
 */

import { isLoggedIn } from '../storage/StorageService.js';

/** Route definitions */
const ROUTES = {
  LOGIN:    '#/login',
  REGISTER: '#/register',
  HOME:     '#/home',
};

/** Guards: routes that require auth */
const PROTECTED = [ROUTES.HOME];
/** Routes only for unauthenticated users */
const GUEST_ONLY = [ROUTES.LOGIN, ROUTES.REGISTER];

// Registered page renderers
const _handlers = new Map();

/**
 * Register a route handler
 * @param {string} hash - e.g. '#/home'
 * @param {Function} renderFn - async function that returns HTML string or renders to #app
 */
export const registerRoute = (hash, renderFn) => {
  _handlers.set(hash, renderFn);
};

/**
 * Navigate programmatically
 */
export const navigate = (hash) => {
  window.location.hash = hash;
};

/**
 * Current route hash
 */
export const currentRoute = () => window.location.hash || ROUTES.LOGIN;

/**
 * Start the router — resolves the current hash and listens for changes
 */
export const startRouter = () => {
  const resolve = () => {
    const hash   = window.location.hash || ROUTES.LOGIN;
    const loggedIn = isLoggedIn();

    // Guard: redirect unauthenticated users away from protected routes
    if (PROTECTED.includes(hash) && !loggedIn) {
      navigate(ROUTES.LOGIN);
      return;
    }

    // Guard: redirect logged-in users away from guest-only routes
    if (GUEST_ONLY.includes(hash) && loggedIn) {
      navigate(ROUTES.HOME);
      return;
    }

    const handler = _handlers.get(hash);
    if (handler) {
      handler();
    } else {
      // Unknown route → redirect to login or home based on auth state
      navigate(loggedIn ? ROUTES.HOME : ROUTES.LOGIN);
    }
  };

  window.addEventListener('hashchange', resolve);
  resolve(); // resolve on initial load
};

export { ROUTES };
