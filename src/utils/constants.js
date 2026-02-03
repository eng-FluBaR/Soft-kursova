/**
 * Constants
 * Application-wide constants and configuration
 */

// API Configuration
export const API_CONFIG = {
  supabaseUrl: import.meta.env.VITE_SUPABASE_URL,
  supabaseKey: import.meta.env.VITE_SUPABASE_ANON_KEY,
};

// Project Status
export const PROJECT_STATUS = {
  PENDING: 'pending',
  IN_PROGRESS: 'in_progress',
  COMPLETED: 'completed',
  CANCELLED: 'cancelled'
};

// User Roles
export const USER_ROLES = {
  USER: 'user',
  ADMIN: 'admin'
};

// File Upload Limits
export const FILE_LIMITS = {
  AVATAR_MAX_MB: 5,
  PROJECT_FILE_MAX_MB: 50,
  ALLOWED_IMAGE_TYPES: ['image/jpeg', 'image/png', 'image/webp']
};

// Pagination
export const PAGINATION = {
  DEFAULT_PAGE_SIZE: 10,
  MAX_PAGE_SIZE: 100
};

// Messages
export const MESSAGES = {
  SUCCESS: {
    LOGIN: 'Успешно влизане',
    REGISTER: 'Профилът е създаден успешно',
    PROFILE_UPDATE: 'Профилът е актуализиран',
    PROJECT_CREATE: 'Проектът е създаден успешно',
    PROJECT_UPDATE: 'Проектът е актуализиран',
    PROJECT_DELETE: 'Проектът е изтрит',
    FILE_UPLOAD: 'Файлът е качен успешно'
  },
  ERROR: {
    INVALID_EMAIL: 'Невалидна email адреса',
    INVALID_PASSWORD: 'Невалидна парола',
    USER_NOT_FOUND: 'Потребителят не е намерен',
    UNAUTHORIZED: 'Нямаш право на достъп',
    SERVER_ERROR: 'Сървърна грешка. Опитай по-късно',
    FILE_TOO_LARGE: 'Файлът е твърде голям',
    FILE_INVALID_TYPE: 'Невалидна файлов тип'
  }
};

// Routes
export const ROUTES = {
  HOME: '/',
  LOGIN: '/pages/login.html',
  REGISTER: '/pages/register.html',
  DASHBOARD: '/pages/dashboard.html',
  PROFILE: '/pages/profile.html',
  ADMIN_PANEL: '/pages/admin-panel.html'
};
