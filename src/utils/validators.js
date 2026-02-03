/**
 * Validators
 * Input validation functions for forms and data
 */

/**
 * Validate email format
 * @param {string} email - Email to validate
 * @returns {Boolean}
 */
export const validateEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

/**
 * Validate password strength
 * @param {string} password - Password to validate
 * @returns {Object} - { valid, errors }
 */
export const validatePassword = (password) => {
  const errors = [];
  
  if (password.length < 8) {
    errors.push('Паролата трябва да бъде най-малко 8 символа');
  }
  if (!/[A-Z]/.test(password)) {
    errors.push('Паролата трябва да съдържа поне един главен букв');
  }
  if (!/[a-z]/.test(password)) {
    errors.push('Паролата трябва да съдържа поне един малък букв');
  }
  if (!/[0-9]/.test(password)) {
    errors.push('Паролата трябва да съдържа поне една цифра');
  }

  return {
    valid: errors.length === 0,
    errors
  };
};

/**
 * Validate form field
 * @param {string} fieldName - Field name
 * @param {string} value - Field value
 * @returns {Object} - { valid, error }
 */
export const validateField = (fieldName, value) => {
  if (!value || value.trim() === '') {
    return { valid: false, error: 'Това поле е задължително' };
  }

  switch (fieldName) {
    case 'email':
      if (!validateEmail(value)) {
        return { valid: false, error: 'Невалидна email адреса' };
      }
      break;
    case 'fullName':
      if (value.trim().split(' ').length < 2) {
        return { valid: false, error: 'Въведи пълното си име' };
      }
      break;
    case 'phone':
      if (!/^[0-9+\-\s()]+$/.test(value)) {
        return { valid: false, error: 'Невалидна телефонна номер' };
      }
      break;
  }

  return { valid: true, error: null };
};

/**
 * Validate URL
 * @param {string} url - URL to validate
 * @returns {Boolean}
 */
export const validateURL = (url) => {
  try {
    new URL(url);
    return true;
  } catch {
    return false;
  }
};

/**
 * Validate file size
 * @param {File} file - File to validate
 * @param {number} maxSizeMB - Maximum size in MB
 * @returns {Boolean}
 */
export const validateFileSize = (file, maxSizeMB = 10) => {
  return file.size <= maxSizeMB * 1024 * 1024;
};

/**
 * Validate file type
 * @param {File} file - File to validate
 * @param {Array<string>} allowedTypes - Allowed MIME types
 * @returns {Boolean}
 */
export const validateFileType = (file, allowedTypes = ['image/jpeg', 'image/png', 'image/webp']) => {
  return allowedTypes.includes(file.type);
};
