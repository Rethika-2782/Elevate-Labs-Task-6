/**
 * Contact Form — validate.js
 * Client-side validation using vanilla JS
 * Covers: non-empty checks, email regex, min-length, char counter
 */

'use strict';

// ── Selectors ────────────────────────────────────
const form        = document.getElementById('contactForm');
const formCard    = document.getElementById('formCard');
const successScreen = document.getElementById('successScreen');
const resetBtn    = document.getElementById('resetBtn');
const submitBtn   = document.getElementById('submitBtn');
const messageTA   = document.getElementById('message');
const charCount   = document.getElementById('charCount');

// ── Validation Rules ─────────────────────────────
const EMAIL_REGEX = /^[a-zA-Z0-9._%+\-]+@[a-zA-Z0-9.\-]+\.[a-zA-Z]{2,}$/;
const MIN_MSG_LENGTH = 10;

/**
 * Each rule: { id, validate: (val) => string|null }
 * Return a string = error message, null = valid
 */
const rules = [
  {
    id: 'name',
    validate(val) {
      if (!val.trim()) return 'Full name is required.';
      if (val.trim().length < 2) return 'Name must be at least 2 characters.';
      if (/[<>{}[\]\\]/.test(val)) return 'Name contains invalid characters.';
      return null;
    }
  },
  {
    id: 'email',
    validate(val) {
      if (!val.trim()) return 'Email address is required.';
      if (!EMAIL_REGEX.test(val.trim())) return 'Please enter a valid email (e.g. user@example.com).';
      return null;
    }
  },
  {
    id: 'subject',
    validate(val) {
      if (!val.trim()) return 'Subject is required.';
      if (val.trim().length < 3) return 'Subject must be at least 3 characters.';
      return null;
    }
  },
  {
    id: 'message',
    validate(val) {
      if (!val.trim()) return 'A message is required.';
      if (val.trim().length < MIN_MSG_LENGTH)
        return `Message must be at least ${MIN_MSG_LENGTH} characters.`;
      return null;
    }
  }
];

// ── Helper: Show Error ────────────────────────────
function showError(id, message) {
  const group = document.getElementById(`${id}Group`);
  const error = document.getElementById(`${id}Error`);
  if (!group || !error) return;

  group.classList.remove('is-valid');
  group.classList.add('is-error');
  error.textContent = message;

  // Shake the input
  const input = document.getElementById(id);
  if (input) {
    input.classList.remove('shake');
    void input.offsetWidth; // reflow to restart animation
    input.classList.add('shake');
    setTimeout(() => input.classList.remove('shake'), 400);
  }
}

// ── Helper: Show Valid ────────────────────────────
function showValid(id) {
  const group = document.getElementById(`${id}Group`);
  const error = document.getElementById(`${id}Error`);
  if (!group || !error) return;

  group.classList.remove('is-error');
  group.classList.add('is-valid');
  error.textContent = '';
}

// ── Helper: Clear State ───────────────────────────
function clearState(id) {
  const group = document.getElementById(`${id}Group`);
  const error = document.getElementById(`${id}Error`);
  if (!group || !error) return;

  group.classList.remove('is-error', 'is-valid');
  error.textContent = '';
}

// ── Validate Single Field ─────────────────────────
function validateField(id) {
  const rule = rules.find(r => r.id === id);
  if (!rule) return true;

  const input = document.getElementById(id);
  if (!input) return true;

  const error = rule.validate(input.value);
  if (error) {
    showError(id, error);
    return false;
  } else {
    showValid(id);
    return true;
  }
}

// ── Validate All Fields ───────────────────────────
function validateAll() {
  let allValid = true;
  rules.forEach(rule => {
    const valid = validateField(rule.id);
    if (!valid) allValid = false;
  });
  return allValid;
}

// ── Real-time (blur) Validation ───────────────────
rules.forEach(rule => {
  const input = document.getElementById(rule.id);
  if (!input) return;

  // Validate on blur
  input.addEventListener('blur', () => {
    if (input.value !== '') {
      validateField(rule.id);
    }
  });

  // Clear error while typing (after first validation)
  input.addEventListener('input', () => {
    const group = document.getElementById(`${rule.id}Group`);
    if (group && group.classList.contains('is-error')) {
      // Re-validate silently as user types
      const error = rule.validate(input.value);
      if (!error) showValid(rule.id);
    }
  });
});

// ── Character Counter ─────────────────────────────
if (messageTA && charCount) {
  messageTA.addEventListener('input', () => {
    const len  = messageTA.value.length;
    const max  = parseInt(messageTA.getAttribute('maxlength'), 10) || 500;
    charCount.textContent = `${len} / ${max}`;

    charCount.classList.remove('near-limit', 'at-limit');
    if (len >= max)          charCount.classList.add('at-limit');
    else if (len >= max * 0.8) charCount.classList.add('near-limit');
  });
}

// ── Form Submit ───────────────────────────────────
form.addEventListener('submit', function (event) {
  event.preventDefault();

  const isValid = validateAll();
  if (!isValid) {
    // Focus first invalid field
    const firstError = form.querySelector('.is-error input, .is-error textarea');
    if (firstError) firstError.focus();
    return;
  }

  // Simulate async submission
  submitBtn.disabled = true;
  submitBtn.classList.add('loading');

  setTimeout(() => {
    submitBtn.disabled = false;
    submitBtn.classList.remove('loading');
    showSuccess();
  }, 1500);
});

// ── Show Success State ────────────────────────────
function showSuccess() {
  form.hidden = true;
  successScreen.hidden = false;
  successScreen.focus?.();

  // Dispatch custom event (for any external listeners)
  document.dispatchEvent(new CustomEvent('formSubmitted', {
    detail: getFormData()
  }));
}

// ── Reset Form ────────────────────────────────────
if (resetBtn) {
  resetBtn.addEventListener('click', () => {
    form.reset();
    rules.forEach(r => clearState(r.id));

    if (charCount) charCount.textContent = '0 / 500';

    successScreen.hidden = true;
    form.hidden = false;

    // Focus first field
    const firstInput = form.querySelector('input');
    if (firstInput) firstInput.focus();
  });
}

// ── Collect Form Data (for debug/logging) ─────────
function getFormData() {
  return {
    name:    document.getElementById('name')?.value.trim()    || '',
    email:   document.getElementById('email')?.value.trim()   || '',
    subject: document.getElementById('subject')?.value.trim() || '',
    message: document.getElementById('message')?.value.trim() || '',
    timestamp: new Date().toISOString()
  };
}

// ── Prevent accidental tab on submit with Enter ───
form.addEventListener('keydown', function (e) {
  if (e.key === 'Enter' && e.target.tagName !== 'TEXTAREA') {
    // Allow enter to trigger submit naturally via the button
    const focused = document.activeElement;
    if (focused && focused !== submitBtn) {
      e.preventDefault();
      submitBtn.click();
    }
  }
});

// ── Log field interactions (dev/debugging) ────────
if (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') {
  document.addEventListener('formSubmitted', e => {
    console.groupCollapsed('%c[ContactForm] Submitted', 'color:#c8a05a;font-weight:bold');
    console.table(e.detail);
    console.groupEnd();
  });
}
