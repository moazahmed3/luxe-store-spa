/**
 * main.js — Application Entry Point
 * ─────────────────────────────────────────────────────────────
 * Bootstraps the SPA:
 *  1. Hides the page loader
 *  2. Registers all routes
 *  3. Starts the router (which resolves the current hash)
 *
 * This file intentionally has NO business logic — it is a 
 * pure composition root that wires together all modules.
 */

import { registerRoute, startRouter, ROUTES } from './router/Router.js';
import { renderLogin }    from './auth/LoginPage.js';
import { renderRegister } from './auth/RegisterPage.js';
import { renderHome }     from './pages/HomePage.js';

// ── 1. Hide page loader ───────────────────────────────────────

window.addEventListener('load', () => {
  const loader = document.getElementById('page-loader');
  if (loader) {
    // Small delay so the animation completes gracefully
    setTimeout(() => loader.classList.add('hidden'), 800);
  }
});

// ── 2. Register routes ────────────────────────────────────────

registerRoute(ROUTES.LOGIN,    renderLogin);
registerRoute(ROUTES.REGISTER, renderRegister);
registerRoute(ROUTES.HOME,     renderHome);

// ── 3. Start router ───────────────────────────────────────────

startRouter();

// ── 4. Global keyboard shortcut: Esc closes modals ───────────

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    const openModal = document.querySelector('.modal.show');
    if (openModal) {
      const instance = bootstrap.Modal.getInstance(openModal);
      instance?.hide();
    }
  }
});

// ── 5. Global error boundary ──────────────────────────────────

window.addEventListener('unhandledrejection', (e) => {
  console.error('[LUXE] Unhandled promise rejection:', e.reason);
});
