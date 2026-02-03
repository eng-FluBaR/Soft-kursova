/**
 * Helpers
 * Utility functions for common tasks
 */

/**
 * Format currency to BGN
 * @param {number} amount - Amount to format
 * @returns {string}
 */
export const formatCurrency = (amount) => {
  return new Intl.NumberFormat('bg-BG', {
    style: 'currency',
    currency: 'BGN'
  }).format(amount);
};

/**
 * Format date
 * @param {Date|string} date - Date to format
 * @param {string} locale - Locale (default: bg-BG)
 * @returns {string}
 */
export const formatDate = (date, locale = 'bg-BG') => {
  const d = new Date(date);
  return new Intl.DateTimeFormat(locale, {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  }).format(d);
};

/**
 * Format time
 * @param {Date|string} date - Date to format
 * @returns {string}
 */
export const formatTime = (date) => {
  const d = new Date(date);
  return d.toLocaleTimeString('bg-BG', {
    hour: '2-digit',
    minute: '2-digit'
  });
};

/**
 * Format datetime
 * @param {Date|string} date - Date to format
 * @returns {string}
 */
export const formatDateTime = (date) => {
  return `${formatDate(date)} ${formatTime(date)}`;
};

/**
 * Truncate text
 * @param {string} text - Text to truncate
 * @param {number} length - Max length
 * @returns {string}
 */
export const truncateText = (text, length = 50) => {
  if (text.length <= length) return text;
  return text.substring(0, length) + '...';
};

/**
 * Convert object to query string
 * @param {Object} obj - Object to convert
 * @returns {string}
 */
export const objectToQueryString = (obj) => {
  return Object.keys(obj)
    .map(key => `${encodeURIComponent(key)}=${encodeURIComponent(obj[key])}`)
    .join('&');
};

/**
 * Debounce function
 * @param {Function} func - Function to debounce
 * @param {number} delay - Delay in ms
 * @returns {Function}
 */
export const debounce = (func, delay = 300) => {
  let timeoutId;
  return (...args) => {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => func(...args), delay);
  };
};

/**
 * Show toast notification
 * @param {string} message - Message to show
 * @param {string} type - Type (success, error, warning, info)
 */
export const showToast = (message, type = 'info') => {
  const toast = document.createElement('div');
  toast.className = `alert alert-${type === 'error' ? 'danger' : type} alert-dismissible fade show`;
  toast.role = 'alert';
  toast.innerHTML = `
    ${message}
    <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
  `;
  
  const container = document.querySelector('.container') || document.body;
  container.insertBefore(toast, container.firstChild);

  setTimeout(() => toast.remove(), 5000);
};

/**
 * Copy to clipboard
 * @param {string} text - Text to copy
 */
export const copyToClipboard = async (text) => {
  try {
    await navigator.clipboard.writeText(text);
    showToast('Копирано в клипборда', 'success');
  } catch (error) {
    console.error('Copy error:', error);
    showToast('Грешка при копиране', 'error');
  }
};

/**
 * Sleep function
 * @param {number} ms - Milliseconds
 * @returns {Promise}
 */
export const sleep = (ms) => {
  return new Promise(resolve => setTimeout(resolve, ms));
};
