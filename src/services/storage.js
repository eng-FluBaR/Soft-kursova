/**
 * Storage Service
 * Handles file uploads and downloads via Supabase Storage
 */

import { supabase } from './supabase.js';

const AVATARS_BUCKET = 'avatars';
const PROJECTS_BUCKET = 'projects';

/**
 * Upload avatar file
 * @param {string} userId - User ID
 * @param {File} file - File to upload
 * @returns {Promise<string>} - Public URL
 */
export const uploadAvatar = async (userId, file) => {
  try {
    const timestamp = Date.now();
    const filename = `${timestamp}_${file.name}`;
    const path = `${userId}/${filename}`;

    const { data, error } = await supabase.storage
      .from(AVATARS_BUCKET)
      .upload(path, file, { upsert: true });

    if (error) throw error;

    const { data: { publicUrl } } = supabase.storage
      .from(AVATARS_BUCKET)
      .getPublicUrl(path);

    return publicUrl;
  } catch (error) {
    console.error('Avatar upload error:', error.message);
    throw new Error('Failed to upload avatar');
  }
};

/**
 * Upload project file
 * @param {string} projectId - Project ID
 * @param {File} file - File to upload
 * @returns {Promise<string>} - Public URL
 */
export const uploadProjectFile = async (projectId, file) => {
  try {
    const timestamp = Date.now();
    const filename = `${timestamp}_${file.name}`;
    const path = `${projectId}/${filename}`;

    const { data, error } = await supabase.storage
      .from(PROJECTS_BUCKET)
      .upload(path, file);

    if (error) throw error;

    const { data: { publicUrl } } = supabase.storage
      .from(PROJECTS_BUCKET)
      .getPublicUrl(path);

    return publicUrl;
  } catch (error) {
    console.error('Project file upload error:', error.message);
    throw new Error('Failed to upload project file');
  }
};

/**
 * Delete file from storage
 * @param {string} bucket - Bucket name
 * @param {string} path - File path
 * @returns {Promise<Boolean>}
 */
export const deleteFile = async (bucket, path) => {
  try {
    const { error } = await supabase.storage
      .from(bucket)
      .remove([path]);

    if (error) throw error;
    return true;
  } catch (error) {
    console.error('Delete file error:', error.message);
    return false;
  }
};

/**
 * Get public URL for a file
 * @param {string} bucket - Bucket name
 * @param {string} path - File path
 * @returns {string} - Public URL
 */
export const getPublicUrl = (bucket, path) => {
  const { data: { publicUrl } } = supabase.storage
    .from(bucket)
    .getPublicUrl(path);
  
  return publicUrl;
};
