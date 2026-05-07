/**
 * ui/domHelpers.js
 * Reusable DOM utility functions — keeps UI code DRY.
 */

/**
 * Set field visual state (valid / invalid / idle)
 * @param {HTMLElement} field
 * @param {HTMLElement} statusEl - .field-status div
 * @param {'success'|'error'|'idle'} state
 * @param {string} message
 */
export const setFieldState = (field, statusEl, state, message = '') => {
  field.classList.remove('is-valid', 'is-invalid');
  statusEl.className = `field-status ${state}`;

  if (state === 'success') {
    field.classList.add('is-valid');
    statusEl.innerHTML = `<i class="bi bi-check-circle-fill"></i> ${message}`;
  } else if (state === 'error') {
    field.classList.add('is-invalid');
    statusEl.innerHTML = `<i class="bi bi-exclamation-circle-fill"></i> ${message}`;
  } else {
    statusEl.innerHTML = '';
  }
};

/**
 * Generate star rating HTML
 * @param {number} rating - 0 to 5
 * @param {number} count
 */
export const renderStars = (rating, count) => {
  const full  = Math.floor(rating);
  const half  = rating % 1 >= 0.5;
  const empty = 5 - full - (half ? 1 : 0);

  const stars =
    '<i class="bi bi-star-fill"></i>'.repeat(full) +
    (half ? '<i class="bi bi-star-half"></i>' : '') +
    '<i class="bi bi-star"></i>'.repeat(Math.max(0, empty));

  return `<span class="stars">${stars}</span>
          <span class="rating-count">(${count ?? 0})</span>`;
};

/**
 * Format price to USD string
 */
export const formatPrice = (price) =>
  new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(price);

/**
 * Capitalize first letter of each word
 */
export const titleCase = (str) =>
  str.replace(/\b\w/g, (c) => c.toUpperCase());

/**
 * Truncate string to max length
 */
export const truncate = (str, max = 60) =>
  str.length > max ? str.slice(0, max).trimEnd() + '…' : str;

/**
 * Debounce function
 */
export const debounce = (fn, delay = 300) => {
  let timer;
  return (...args) => {
    clearTimeout(timer);
    timer = setTimeout(() => fn(...args), delay);
  };
};

/**
 * Get initials from name (for avatar)
 */
export const getInitials = (name = '') =>
  name.split(' ').slice(0, 2).map((w) => w[0]?.toUpperCase() ?? '').join('');
