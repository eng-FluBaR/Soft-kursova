/**
 * Database Service
 * Handles CRUD operations for all database tables
 */

import { supabase } from './supabase.js';

// ===== PROFILES =====

/**
 * Get user profile
 * @param {string} userId - User ID (UUID)
 * @returns {Promise<Object>}
 */
export const getUserProfile = async (userId) => {
  try {
    const { data, error } = await supabase
      .from('profiles')
      .select('*')
      .eq('id', userId)
      .single();
    
    if (error) throw error;
    return data;
  } catch (error) {
    console.error('Get profile error:', error.message);
    throw new Error('Failed to fetch profile');
  }
};

/**
 * Update user profile
 * @param {string} userId - User ID
 * @param {Object} updates - Profile updates
 * @returns {Promise<Object>}
 */
export const updateUserProfile = async (userId, updates) => {
  try {
    const { data, error } = await supabase
      .from('profiles')
      .update(updates)
      .eq('id', userId)
      .select();
    
    if (error) throw error;
    return data[0];
  } catch (error) {
    console.error('Update profile error:', error.message);
    throw new Error('Failed to update profile');
  }
};

// ===== PROJECTS =====

/**
 * Get all projects for user
 * @param {string} userId - User ID
 * @returns {Promise<Array>}
 */
export const getUserProjects = async (userId) => {
  try {
    const { data, error } = await supabase
      .from('projects')
      .select('*')
      .eq('created_by', userId)
      .order('created_at', { ascending: false });
    
    if (error) throw error;
    return data || [];
  } catch (error) {
    console.error('Get projects error:', error.message);
    return [];
  }
};

/**
 * Create new project
 * @param {Object} projectData - Project data
 * @returns {Promise<Object>}
 */
export const createProject = async (projectData) => {
  try {
    const { data, error } = await supabase
      .from('projects')
      .insert([projectData])
      .select();
    
    if (error) throw error;
    return data[0];
  } catch (error) {
    console.error('Create project error:', error.message);
    throw new Error('Failed to create project');
  }
};

/**
 * Update project
 * @param {string} projectId - Project ID
 * @param {Object} updates - Project updates
 * @returns {Promise<Object>}
 */
export const updateProject = async (projectId, updates) => {
  try {
    const { data, error } = await supabase
      .from('projects')
      .update(updates)
      .eq('id', projectId)
      .select();
    
    if (error) throw error;
    return data[0];
  } catch (error) {
    console.error('Update project error:', error.message);
    throw new Error('Failed to update project');
  }
};

/**
 * Delete project
 * @param {string} projectId - Project ID
 * @returns {Promise<Boolean>}
 */
export const deleteProject = async (projectId) => {
  try {
    const { error } = await supabase
      .from('projects')
      .delete()
      .eq('id', projectId);
    
    if (error) throw error;
    return true;
  } catch (error) {
    console.error('Delete project error:', error.message);
    return false;
  }
};

// ===== ORDERS =====

/**
 * Get user orders
 * @param {string} userId - User ID
 * @returns {Promise<Array>}
 */
export const getUserOrders = async (userId) => {
  try {
    const { data, error } = await supabase
      .from('orders')
      .select('*, projects(title)')
      .eq('user_id', userId)
      .order('created_at', { ascending: false });
    
    if (error) throw error;
    return data || [];
  } catch (error) {
    console.error('Get orders error:', error.message);
    return [];
  }
};

// ===== REVIEWS =====

/**
 * Get project reviews
 * @param {string} projectId - Project ID
 * @returns {Promise<Array>}
 */
export const getProjectReviews = async (projectId) => {
  try {
    const { data, error } = await supabase
      .from('reviews')
      .select('*, profiles(full_name, avatar_url)')
      .eq('project_id', projectId)
      .order('created_at', { ascending: false });
    
    if (error) throw error;
    return data || [];
  } catch (error) {
    console.error('Get reviews error:', error.message);
    return [];
  }
};

/**
 * Add review
 * @param {Object} reviewData - Review data
 * @returns {Promise<Object>}
 */
export const addReview = async (reviewData) => {
  try {
    const { data, error } = await supabase
      .from('reviews')
      .insert([reviewData])
      .select();
    
    if (error) throw error;
    return data[0];
  } catch (error) {
    console.error('Add review error:', error.message);
    throw new Error('Failed to add review');
  }
};

// ===== ADMIN FUNCTIONS =====

/**
 * Get all users (admin only)
 * @returns {Promise<Array>}
 */
export const getAllUsers = async () => {
  try {
    const { data, error } = await supabase
      .from('profiles')
      .select('*')
      .order('created_at', { ascending: false });
    
    if (error) throw error;
    return data || [];
  } catch (error) {
    console.error('Get all users error:', error.message);
    return [];
  }
};

/**
 * Get all projects (admin only)
 * @returns {Promise<Array>}
 */
export const getAllProjects = async () => {
  try {
    const { data, error } = await supabase
      .from('projects')
      .select('*, profiles(full_name)')
      .order('created_at', { ascending: false });
    
    if (error) throw error;
    return data || [];
  } catch (error) {
    console.error('Get all projects error:', error.message);
    return [];
  }
};
