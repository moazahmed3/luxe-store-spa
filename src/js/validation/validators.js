/**
 * validation/validators.js
 * Pure validation functions — no side effects, fully testable.
 * Each function returns { valid: boolean, message: string }
 */

// ── Username ─────────────────────────────────────────────────

export const validateUsername = (value) => {
  const v = value.trim();
  if (!v) return { valid: false, message: 'Username is required.' };
  if (v.length < 3) return { valid: false, message: 'At least 3 characters required.' };
  if (/^\d+$/.test(v)) return { valid: false, message: 'Username cannot be numbers only.' };
  return { valid: true, message: 'Looks good!' };
};

// ── Email ─────────────────────────────────────────────────────

const EMAIL_REGEX = /^[a-zA-Z0-9._%+\-]+@[a-zA-Z0-9.\-]+\.[a-zA-Z]{2,}$/;

export const validateEmail = (value) => {
  const v = value.trim();
  if (!v) return { valid: false, message: 'Email is required.' };
  if (!EMAIL_REGEX.test(v)) return { valid: false, message: 'Enter a valid email address.' };
  return { valid: true, message: 'Valid email!' };
};

// ── Age ──────────────────────────────────────────────────────

export const validateAge = (value) => {
  const v = value.trim();
  if (!v) return { valid: false, message: 'Age is required.' };
  if (!/^\d+$/.test(v)) return { valid: false, message: 'Age must be a number.' };
  const age = parseInt(v, 10);
  if (age < 18) return { valid: false, message: 'You must be at least 18 years old.' };
  if (age > 60) return { valid: false, message: 'Age must be 60 or below.' };
  return { valid: true, message: 'Valid age!' };
};

// ── Phone (Egyptian) ─────────────────────────────────────────

const EG_PHONE_REGEX = /^(010|011|012|015)\d{8}$/; //

export const validatePhone = (value) => {
  const v = value.trim().replace(/\s/g, '');
  if (!v) return { valid: false, message: 'Phone number is required.' };
  if (!EG_PHONE_REGEX.test(v))
    return { valid: false, message: 'Must be 11 digits starting with 010, 011, 012, or 015.' };
  return { valid: true, message: 'Valid Egyptian number!' };
};

// ── Password ─────────────────────────────────────────────────

export const validatePassword = (value) => {
  if (!value) return { valid: false, message: 'Password is required.' };
  if (value.length < 8) return { valid: false, message: 'At least 8 characters required.' };
  if (!/[A-Z]/.test(value)) return { valid: false, message: 'Add at least one uppercase letter.' };
  if (!/[a-z]/.test(value)) return { valid: false, message: 'Add at least one lowercase letter.' };
  if (!/\d/.test(value)) return { valid: false, message: 'Add at least one number.' };
  if (!/[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(value))
    return { valid: false, message: 'Add at least one special character (!@#$%^&*).' };
  return { valid: true, message: 'Strong password!' };
};

/**
 * Returns strength level: 'weak' | 'fair' | 'good' | 'strong'
 */
export const getPasswordStrength = (value) => {
  if (!value) return null;
  let score = 0;
  if (value.length >= 8) score++;
  if (/[A-Z]/.test(value)) score++;
  if (/[a-z]/.test(value)) score++;
  if (/\d/.test(value)) score++;
  if (/[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(value)) score++;

  if (score <= 1) return 'weak';
  if (score === 2) return 'fair';
  if (score === 3 || score === 4) return 'good';
  return 'strong';
};

// ── Confirm Password ─────────────────────────────────────────

export const validateConfirmPassword = (value, password) => {
  if (!value) return { valid: false, message: 'Please confirm your password.' };
  if (value !== password) return { valid: false, message: 'Passwords do not match.' };
  return { valid: true, message: 'Passwords match!' };
};

// ── Login fields ─────────────────────────────────────────────

export const validateLoginEmail = (value) => {
  const v = value.trim();
  if (!v) return { valid: false, message: 'Email is required.' };
  if (!EMAIL_REGEX.test(v)) return { valid: false, message: 'Enter a valid email address.' };
  return { valid: true, message: '' };
};

export const validateLoginPassword = (value) => {
  if (!value) return { valid: false, message: 'Password is required.' };
  return { valid: true, message: '' };
};
