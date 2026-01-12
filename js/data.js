/**
 * data.js
 * Simulated data for the file upload application
 * This module provides mock file data and validation rules
 */

// Allowed file types for upload
const ALLOWED_FILE_TYPES = {
    'application/pdf': 'PDF Document',
    'application/msword': 'Word Document',
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document': 'Word Document',
    'image/jpeg': 'JPEG Image',
    'image/jpg': 'JPEG Image',
    'image/png': 'PNG Image',
    'image/gif': 'GIF Image',
    'text/plain': 'Text File',
    'text/csv': 'CSV File'
};

// Maximum file size in bytes (10MB)
const MAX_FILE_SIZE = 10 * 1024 * 1024;

/**
 * Get a human-readable file type description
 * @param {string} mimeType - The MIME type of the file
 * @returns {string} - Human-readable file type description
 */
function getFileTypeDescription(mimeType) {
    return ALLOWED_FILE_TYPES[mimeType] || 'Unknown File Type';
}

/**
 * Check if a file type is allowed
 * @param {string} mimeType - The MIME type to check
 * @returns {boolean} - True if the file type is allowed
 */
function isAllowedFileType(mimeType) {
    return mimeType in ALLOWED_FILE_TYPES;
}

/**
 * Format file size to human-readable format
 * @param {number} bytes - File size in bytes
 * @returns {string} - Formatted file size (e.g., "2.5 MB")
 */
function formatFileSize(bytes) {
    if (bytes === 0) return '0 Bytes';
    
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    
    return Math.round((bytes / Math.pow(k, i)) * 100) / 100 + ' ' + sizes[i];
}

/**
 * Format date to readable string
 * @param {Date} date - Date object
 * @returns {string} - Formatted date string
 */
function formatDate(date) {
    return date.toLocaleString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    });
}

/**
 * Get file icon emoji based on file type
 * @param {string} mimeType - The MIME type of the file
 * @returns {string} - Emoji icon for the file type
 */
function getFileIcon(mimeType) {
    if (mimeType.startsWith('image/')) return '🖼️';
    if (mimeType.startsWith('application/pdf')) return '📄';
    if (mimeType.includes('word') || mimeType.includes('document')) return '📝';
    if (mimeType.includes('text') || mimeType.includes('csv')) return '📋';
    return '📁';
}

/**
 * Simulated file data storage (since we're frontend-only)
 * In a real application, this would be stored on the server
 */
let submittedFileData = null;

/**
 * Store submitted file data (simulated)
 * @param {Object} fileData - File data object
 */
function storeSubmittedFile(fileData) {
    submittedFileData = fileData;
}

/**
 * Get submitted file data (simulated)
 * @returns {Object|null} - Stored file data or null
 */
function getSubmittedFile() {
    return submittedFileData;
}

/**
 * Clear submitted file data (simulated undo)
 */
function clearSubmittedFile() {
    submittedFileData = null;
}
