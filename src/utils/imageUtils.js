/**
 * Utility functions for handling image URLs in the application
 * This centralizes the logic for determining image URLs, making it easier to update for production
 */

/**
 * Get the base URL for the current environment
 * @returns {string} - The base URL
 */
const getBaseUrl = () => {
  // Use the current domain for both development and production
  // This automatically works with localhost, IP addresses, and production domains
  return window.location.origin;
};

/**
 * Get the correct URL for an image path
 * @param {string} imagePath - The image path from the database
 * @param {string} defaultImage - The default image to use if no path is provided
 * @returns {string} - The complete URL to the image
 */
export const getImageUrl = (imagePath, defaultImage = '/images/default-avatar.png') => {
  // If no image path is provided, return the default image
  if (!imagePath) {
    return defaultImage;
  }

  // If it's already a full URL (starts with http:// or https://), use it as is
  if (imagePath.startsWith('http://') || imagePath.startsWith('https://')) {
    return imagePath;
  }

  // Get the current base URL (works for both development and production)
  const baseUrl = getBaseUrl();

  // Handle the case where the path might have a double slash
  // First, ensure the base URL doesn't end with a slash
  const cleanBaseUrl = baseUrl.endsWith('/') ? baseUrl.slice(0, -1) : baseUrl;

  // Then ensure the image path doesn't start with a slash
  const cleanPath = imagePath.startsWith('/') ? imagePath.substring(1) : imagePath;

  return `${cleanBaseUrl}/${cleanPath}`;
}

/**
 * Get the API endpoint for file uploads
 * @returns {string} - The URL for the upload endpoint
 */
export const getUploadEndpoint = () => {
  // Get the current base URL (works for both development and production)
  const baseUrl = getBaseUrl();

  // Ensure the base URL doesn't end with a slash
  const cleanBaseUrl = baseUrl.endsWith('/') ? baseUrl.slice(0, -1) : baseUrl;

  return `${cleanBaseUrl}/upload.php`;
}
