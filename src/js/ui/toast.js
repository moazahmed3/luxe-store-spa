/**
 * ui/toast.js
 * Toast notification system — shows feedback for user actions.
 */

const ICONS = {
  success: 'bi-check-circle-fill',
  error:   'bi-x-circle-fill',
  warning: 'bi-exclamation-triangle-fill',
  info:    'bi-info-circle-fill',
  default: 'bi-bell-fill',
};

const DURATION = 3500; // ms before auto-dismiss

/**
 * @param {Object} options
 * @param {string} options.title   - Bold heading
 * @param {string} options.message - Body text
 * @param {'success'|'error'|'warning'|'info'} options.type
 * @param {number} [options.duration] - Override default duration
 */
export const showToast = ({ title, message = '', type = 'default', duration = DURATION }) => {
  const container = document.getElementById('toast-container');
  if (!container) return;

  const icon  = ICONS[type] ?? ICONS.default;
  const klass = type !== 'default' ? `toast-${type}` : '';

  const toast = document.createElement('div');
  toast.className = `luxe-toast ${klass} mb-2`;
  toast.setAttribute('role', 'alert');
  toast.innerHTML = `
    <i class="bi ${icon} toast-icon"></i>
    <div class="toast-content">
      <div class="toast-title">${title}</div>
      ${message ? `<div class="toast-message">${message}</div>` : ''}
    </div>
    <button class="toast-dismiss" aria-label="Dismiss"><i class="bi bi-x"></i></button>
  `;

  container.appendChild(toast);

  const dismiss = () => {
    toast.classList.add('dismissing');
    toast.addEventListener('animationend', () => toast.remove(), { once: true });
    // Fallback
    setTimeout(() => toast.remove(), 500);
  };

  toast.querySelector('.toast-dismiss').addEventListener('click', dismiss);
  setTimeout(dismiss, duration);
};
