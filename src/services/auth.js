/**
 * Authentication Service
 * Handles user login, registration, and session management
 */

import { supabase } from './supabase.js';

/**
 * Register new user
 * @param {string} email - User email
 * @param {string} password - User password
 * @param {Object} metadata - Additional user metadata
 * @returns {Promise<Object>}
 */
export const registerUser = async (email, password, metadata = {}) => {
  try {
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: { ...metadata, role: 'user' }
      }
    });
    
    if (error) throw error;
    return { success: true, data };
  } catch (error) {
    console.error('Registration error:', error.message);
    throw new Error(error.message);
  }
};

/**
 * Login user
 * @param {string} email - User email
 * @param {string} password - User password
 * @returns {Promise<Object>}
 */
export const loginUser = async (email, password) => {
  try {
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password
    });
    
    if (error) throw error;
    return { success: true, data };
  } catch (error) {
    console.error('Login error:', error.message);
    throw new Error(error.message);
  }
};

/**
 * Get current user session
 * @returns {Promise<Object>}
 */
export const getSession = async () => {
  try {
    const { data: { session } } = await supabase.auth.getSession();
    return session;
  } catch (error) {
    console.error('Session error:', error.message);
    return null;
  }
};

/**
 * Get current user with role
 * @returns {Promise<Object>}
 */
export const getCurrentUser = async () => {
  try {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return null;
    
    const role = user?.user_metadata?.role || 'user';
    return { ...user, role };
  } catch (error) {
    console.error('Get user error:', error.message);
    return null;
  }
};

/**
 * Logout user
 * @returns {Promise<Object>}
 */
export const logoutUser = async () => {
  try {
    const { error } = await supabase.auth.signOut();
    if (error) throw error;
    return { success: true };
  } catch (error) {
    console.error('Logout error:', error.message);
    throw new Error(error.message);
  }
};

/**
 * Check if user is authenticated
 * @returns {Promise<Boolean>}
 */
export const isAuthenticated = async () => {
  const session = await getSession();
  return session !== null;
};

/**
 * Check if user is admin
 * @returns {Promise<Boolean>}
 */
export const isAdmin = async () => {
  const user = await getCurrentUser();
  return user?.role === 'admin';
};
