/**
 * auth/LoginPage.js
 * Renders the login view and handles authentication flow.
 */

import { findUserByEmail, setSession } from '../storage/StorageService.js';
import { validateLoginEmail, validateLoginPassword } from '../validation/validators.js';
import { setFieldState } from '../ui/domHelpers.js';
import { showToast } from '../ui/toast.js';
import { navigate, ROUTES } from '../router/Router.js';

// ── Template ──────────────────────────────────────────────────

const template = () => /* html */ `
<div class="auth-wrapper">

  <!-- Left: Branding Panel -->
  <div class="auth-brand-panel">
    <div class="auth-brand-content">
      <div class="auth-brand-logo">LUXE</div>
      <div class="auth-brand-tagline">Premium Shopping Experience</div>
      <div class="auth-brand-divider"></div>
      <p class="auth-brand-desc">
        Discover curated collections of premium products. 
        Quality meets elegance in every selection.
      </p>
      <ul class="auth-brand-features">
        <li><i class="bi bi-shield-check"></i> Secure & private shopping</li>
        <li><i class="bi bi-truck"></i> Fast worldwide delivery</li>
        <li><i class="bi bi-heart"></i> Personalised wishlist</li>
        <li><i class="bi bi-arrow-repeat"></i> Hassle-free returns</li>
      </ul>
    </div>
  </div>

  <!-- Right: Form Panel -->
  <div class="auth-form-panel">
    <div class="auth-form-container">
      <div class="auth-form-header">
        <h1 class="auth-form-title">Welcome back</h1>
        <p class="auth-form-subtitle">Sign in to your LUXE account</p>
      </div>

      <div class="auth-card">
        <form id="login-form" novalidate autocomplete="on">

          <!-- Email -->
          <div class="mb-4">
            <label class="form-label" for="login-email">Email Address</label>
            <div class="input-group-luxe">
              <i class="bi bi-envelope input-icon"></i>
              <input
                type="email"
                id="login-email"
                class="form-control"
                placeholder="you@example.com"
                autocomplete="email"
                required
              />
            </div>
            <div class="field-status idle" id="email-status"></div>
          </div>

          <!-- Password -->
          <div class="mb-5">
            <label class="form-label" for="login-password">Password</label>
            <div class="input-group-luxe">
              <i class="bi bi-lock input-icon"></i>
              <input
                type="password"
                id="login-password"
                class="form-control"
                placeholder="Your password"
                autocomplete="current-password"
                required
              />
              <button type="button" class="password-toggle" id="toggle-password" aria-label="Toggle password">
                <i class="bi bi-eye" id="toggle-icon"></i>
              </button>
            </div>
            <div class="field-status idle" id="password-status"></div>
          </div>

          <!-- Submit -->
          <button type="submit" class="btn-auth-primary" id="login-btn">
            <span class="btn-text">Sign In</span>
            <span class="btn-loader">
              <span class="luxe-spinner me-2"></span> Signing in…
            </span>
          </button>
        </form>
      </div>

      <div class="auth-link-row mt-4">
        Don't have an account? 
        <a href="#/register" id="go-register">Create one — it's free</a>
      </div>
    </div>
  </div>

</div>
`;

// ── Controller ────────────────────────────────────────────────

export const renderLogin = () => {
  const app = document.getElementById('app');
  app.innerHTML = template();
  app.className = 'page-enter';

  _bindEvents();
};

const _bindEvents = () => {
  const form       = document.getElementById('login-form');
  const emailEl    = document.getElementById('login-email');
  const passwordEl = document.getElementById('login-password');
  const emailSt    = document.getElementById('email-status');
  const passSt     = document.getElementById('password-status');
  const toggleBtn  = document.getElementById('toggle-password');
  const toggleIcon = document.getElementById('toggle-icon');
  const loginBtn   = document.getElementById('login-btn');

  // Real-time validation on blur
  emailEl.addEventListener('blur', () => {
    const { valid, message } = validateLoginEmail(emailEl.value);
    setFieldState(emailEl, emailSt, valid ? 'success' : 'error', message);
  });

  passwordEl.addEventListener('blur', () => {
    const { valid, message } = validateLoginPassword(passwordEl.value);
    setFieldState(passwordEl, passSt, valid ? 'success' : 'error', message);
  });

  // Toggle password visibility
  toggleBtn.addEventListener('click', () => {
    const isHidden = passwordEl.type === 'password';
    passwordEl.type = isHidden ? 'text' : 'password';
    toggleIcon.className = `bi ${isHidden ? 'bi-eye-slash' : 'bi-eye'}`;
  });

  // Submit
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    await _handleLogin(emailEl, passwordEl, emailSt, passSt, loginBtn);
  });
};

const _handleLogin = async (emailEl, passwordEl, emailSt, passSt, btn) => {
  const email    = emailEl.value.trim();
  const password = passwordEl.value;

  // Validate both fields
  const emailResult = validateLoginEmail(email);
  const passResult  = validateLoginPassword(password);

  setFieldState(emailEl, emailSt, emailResult.valid ? 'success' : 'error', emailResult.message);
  setFieldState(passwordEl, passSt, passResult.valid ? 'success' : 'error', passResult.message);

  if (!emailResult.valid || !passResult.valid) return;

  // Simulate async network check
  btn.classList.add('loading');
  btn.disabled = true;

  await _delay(800);

  const user = findUserByEmail(email);

  if (!user || user.password !== password) {
    btn.classList.remove('loading');
    btn.disabled = false;

    setFieldState(emailEl, emailSt, 'error', '');
    setFieldState(passwordEl, passSt, 'error', 'Invalid email or password.');

    showToast({
      title:   'Login Failed',
      message: 'No account found with these credentials.',
      type:    'error',
    });
    return;
  }

  setSession(user);

  showToast({
    title:   `Welcome back, ${user.username}!`,
    message: 'You are now signed in.',
    type:    'success',
  });

  navigate(ROUTES.HOME);
};

const _delay = (ms) => new Promise((res) => setTimeout(res, ms));
