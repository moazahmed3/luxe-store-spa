/**
 * auth/RegisterPage.js
 * Full registration form with comprehensive validation.
 */

import {
  emailExists,
  saveUser,
  setSession,
} from '../storage/StorageService.js';
import {
  validateUsername,
  validateEmail,
  validateAge,
  validatePhone,
  validatePassword,
  validateConfirmPassword,
  getPasswordStrength,
} from '../validation/validators.js';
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
      <div class="auth-brand-tagline">Join the Experience</div>
      <div class="auth-brand-divider"></div>
      <p class="auth-brand-desc">
        Create your free account today and unlock access to thousands 
        of premium products, exclusive deals, and a personalised shopping journey.
      </p>
      <ul class="auth-brand-features">
        <li><i class="bi bi-person-check"></i> Free account forever</li>
        <li><i class="bi bi-bag-heart"></i> Unlimited wishlist</li>
        <li><i class="bi bi-tag"></i> Member-only discounts</li>
        <li><i class="bi bi-bell"></i> Stock & price alerts</li>
      </ul>
    </div>
  </div>

  <!-- Right: Form Panel -->
  <div class="auth-form-panel">
    <div class="auth-form-container" style="max-width:520px">
      <div class="auth-form-header">
        <h1 class="auth-form-title">Create account</h1>
        <p class="auth-form-subtitle">Fill in your details to get started</p>
      </div>

      <div class="auth-card">
        <form id="register-form" novalidate autocomplete="off">

          <!-- Username -->
          <div class="mb-4">
            <label class="form-label" for="reg-username">Username</label>
            <div class="input-group-luxe">
              <i class="bi bi-person input-icon"></i>
              <input type="text" id="reg-username" class="form-control"
                placeholder="e.g. john_doe" autocomplete="username" required />
            </div>
            <div class="field-status idle" id="st-username"></div>
          </div>

          <!-- Email -->
          <div class="mb-4">
            <label class="form-label" for="reg-email">Email Address</label>
            <div class="input-group-luxe">
              <i class="bi bi-envelope input-icon"></i>
              <input type="email" id="reg-email" class="form-control"
                placeholder="you@example.com" autocomplete="email" required />
            </div>
            <div class="field-status idle" id="st-email"></div>
          </div>

          <!-- Age + Phone row -->
          <div class="row g-3 mb-4">
            <div class="col-6">
              <label class="form-label" for="reg-age">Age</label>
              <div class="input-group-luxe">
                <i class="bi bi-calendar3 input-icon"></i>
                <input type="number" id="reg-age" class="form-control"
                  placeholder="25" min="18" max="60" required />
              </div>
              <div class="field-status idle" id="st-age"></div>
            </div>
            <div class="col-6">
              <label class="form-label" for="reg-phone">Phone</label>
              <div class="input-group-luxe">
                <i class="bi bi-phone input-icon"></i>
                <input type="tel" id="reg-phone" class="form-control"
                  placeholder="01012345678" autocomplete="tel" required />
              </div>
              <div class="field-status idle" id="st-phone"></div>
            </div>
          </div>

          <!-- Password -->
          <div class="mb-2">
            <label class="form-label" for="reg-password">Password</label>
            <div class="input-group-luxe">
              <i class="bi bi-lock input-icon"></i>
              <input type="password" id="reg-password" class="form-control"
                placeholder="Min 8 chars" autocomplete="new-password" required />
              <button type="button" class="password-toggle" id="toggle-reg-pass" aria-label="Toggle">
                <i class="bi bi-eye" id="reg-pass-icon"></i>
              </button>
            </div>
          </div>

          <!-- Strength meter -->
          <div class="password-strength mb-3">
            <div class="strength-bar">
              <div class="strength-fill" id="strength-fill"></div>
            </div>
            <span class="strength-label" id="strength-label"></span>
          </div>
          <div class="field-status idle mb-4" id="st-password"></div>

          <!-- Confirm Password -->
          <div class="mb-5">
            <label class="form-label" for="reg-confirm">Confirm Password</label>
            <div class="input-group-luxe">
              <i class="bi bi-lock-fill input-icon"></i>
              <input type="password" id="reg-confirm" class="form-control"
                placeholder="Repeat password" autocomplete="new-password" required />
              <button type="button" class="password-toggle" id="toggle-reg-confirm" aria-label="Toggle">
                <i class="bi bi-eye" id="reg-confirm-icon"></i>
              </button>
            </div>
            <div class="field-status idle" id="st-confirm"></div>
          </div>

          <!-- Submit -->
          <button type="submit" class="btn-auth-primary" id="register-btn">
            <span class="btn-text">Create Account</span>
            <span class="btn-loader">
              <span class="luxe-spinner me-2"></span> Creating account…
            </span>
          </button>
        </form>
      </div>

      <div class="auth-link-row mt-4">
        Already have an account? <a href="#/login">Sign in here</a>
      </div>
    </div>
  </div>
</div>
`;

// ── Controller ────────────────────────────────────────────────

export const renderRegister = () => {
  const app = document.getElementById('app');
  app.innerHTML = template();
  app.className = 'page-enter';
  _bindEvents();
};

// ── Field references helper ──────────────────────────────────

const _fields = () => ({
  username:  document.getElementById('reg-username'),
  email:     document.getElementById('reg-email'),
  age:       document.getElementById('reg-age'),
  phone:     document.getElementById('reg-phone'),
  password:  document.getElementById('reg-password'),
  confirm:   document.getElementById('reg-confirm'),
  stUsername: document.getElementById('st-username'),
  stEmail:    document.getElementById('st-email'),
  stAge:      document.getElementById('st-age'),
  stPhone:    document.getElementById('st-phone'),
  stPassword: document.getElementById('st-password'),
  stConfirm:  document.getElementById('st-confirm'),
});

const _bindEvents = () => {
  const f = _fields();

  // Blur validation for each field
  f.username.addEventListener('blur', () => _validateField('username', f));
  f.email.addEventListener('blur',    () => _validateField('email', f));
  f.age.addEventListener('blur',      () => _validateField('age', f));
  f.phone.addEventListener('blur',    () => _validateField('phone', f));
  f.confirm.addEventListener('blur',  () => _validateField('confirm', f));

  // Password: live strength meter + validation
  f.password.addEventListener('input', () => {
    _updateStrengthMeter(f.password.value);
    if (f.password.value.length > 0) _validateField('password', f);
    // Re-validate confirm if already typed
    if (f.confirm.value.length > 0) _validateField('confirm', f);
  });
  f.password.addEventListener('blur', () => _validateField('password', f));

  // Password toggles
  _bindPasswordToggle('toggle-reg-pass', 'reg-password', 'reg-pass-icon');
  _bindPasswordToggle('toggle-reg-confirm', 'reg-confirm', 'reg-confirm-icon');

  // Form submit
  document.getElementById('register-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    await _handleRegister(f);
  });
};

const _bindPasswordToggle = (btnId, inputId, iconId) => {
  document.getElementById(btnId)?.addEventListener('click', () => {
    const input = document.getElementById(inputId);
    const icon  = document.getElementById(iconId);
    const hidden = input.type === 'password';
    input.type = hidden ? 'text' : 'password';
    icon.className = `bi ${hidden ? 'bi-eye-slash' : 'bi-eye'}`;
  });
};

// ── Individual field validator ────────────────────────────────

const _validateField = (name, f) => {
  let result;
  switch (name) {
    case 'username':
      result = validateUsername(f.username.value);
      setFieldState(f.username, f.stUsername, result.valid ? 'success' : 'error', result.message);
      break;
    case 'email': {
      result = validateEmail(f.email.value);
      if (!result.valid) {
        setFieldState(f.email, f.stEmail, 'error', result.message);
      } else if (emailExists(f.email.value.trim())) {
        setFieldState(f.email, f.stEmail, 'error', 'This email is already registered.');
        result = { valid: false };
      } else {
        setFieldState(f.email, f.stEmail, 'success', result.message);
      }
      break;
    }
    case 'age':
      result = validateAge(f.age.value);
      setFieldState(f.age, f.stAge, result.valid ? 'success' : 'error', result.message);
      break;
    case 'phone':
      result = validatePhone(f.phone.value);
      setFieldState(f.phone, f.stPhone, result.valid ? 'success' : 'error', result.message);
      break;
    case 'password':
      result = validatePassword(f.password.value);
      setFieldState(f.password, f.stPassword, result.valid ? 'success' : 'error', result.message);
      break;
    case 'confirm':
      result = validateConfirmPassword(f.confirm.value, f.password.value);
      setFieldState(f.confirm, f.stConfirm, result.valid ? 'success' : 'error', result.message);
      break;
  }
  return result?.valid ?? false;
};

// ── Strength meter ────────────────────────────────────────────

const _updateStrengthMeter = (password) => {
  const fill  = document.getElementById('strength-fill');
  const label = document.getElementById('strength-label');
  if (!fill || !label) return;

  const strength = getPasswordStrength(password);
  fill.className  = `strength-fill ${strength ?? ''}`;
  label.className = `strength-label ${strength ?? ''}`;

  const labels = { weak: 'Weak', fair: 'Fair', good: 'Good', strong: 'Strong' };
  label.textContent = strength ? labels[strength] : '';
};

// ── Submit handler ────────────────────────────────────────────

const _handleRegister = async (f) => {
  // Validate all fields
  const results = [
    _validateField('username', f),
    _validateField('email', f),
    _validateField('age', f),
    _validateField('phone', f),
    _validateField('password', f),
    _validateField('confirm', f),
  ];

  if (results.some((r) => r === false)) {
    showToast({
      title:   'Please fix the errors',
      message: 'Some fields need your attention.',
      type:    'warning',
    });
    return;
  }

  const btn = document.getElementById('register-btn');
  btn.classList.add('loading');
  btn.disabled = true;

  await _delay(900);

  const newUser = {
    username: f.username.value.trim(),
    email:    f.email.value.trim().toLowerCase(),
    age:      parseInt(f.age.value, 10),
    phone:    f.phone.value.trim(),
    password: f.password.value,
    createdAt: Date.now(),
  };

  saveUser(newUser);
  setSession(newUser);

  showToast({
    title:   `Welcome, ${newUser.username}!`,
    message: 'Your account has been created.',
    type:    'success',
    duration: 4000,
  });

  navigate(ROUTES.HOME);
};

const _delay = (ms) => new Promise((res) => setTimeout(res, ms));
