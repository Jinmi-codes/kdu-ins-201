/**
 * theme.js
 * Day/Night mode toggle functionality
 * Handles theme switching with smooth transitions and localStorage persistence
 */

/**
 * Initialize the theme based on user preference or system preference
 * Loads saved preference from localStorage, or defaults to light mode
 */
function initTheme() {
    const savedTheme = localStorage.getItem('theme');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    
    // Use saved theme, or system preference, or default to light
    const theme = savedTheme || (prefersDark ? 'dark' : 'light');
    
    applyTheme(theme);
    updateThemeToggle(theme === 'dark');
}

/**
 * Apply the theme to the document
 * Adds/removes 'dark-mode' class from body and updates toggle button state
 * @param {string} theme - 'light' or 'dark'
 */
function applyTheme(theme) {
    const body = document.body;
    const isDark = theme === 'dark';
    
    if (isDark) {
        body.classList.add('dark-mode');
        body.classList.remove('light-mode');
    } else {
        body.classList.add('light-mode');
        body.classList.remove('dark-mode');
    }
    
    // Store preference in localStorage for persistence
    localStorage.setItem('theme', theme);
    
    // Update toggle button state
    updateThemeToggle(isDark);
}

/**
 * Update the theme toggle button appearance
 * Updates the button's aria-checked attribute for accessibility
 * @param {boolean} isDark - Whether dark mode is active
 */
function updateThemeToggle(isDark) {
    const toggleButton = document.getElementById('themeToggle');
    if (toggleButton) {
        toggleButton.setAttribute('aria-checked', isDark);
        toggleButton.setAttribute('aria-label', isDark ? 'Switch to light mode' : 'Switch to dark mode');
        
        // Update parent role="switch" aria-checked
        const switchElement = toggleButton.closest('[role="switch"]');
        if (switchElement) {
            switchElement.setAttribute('aria-checked', isDark);
        }
    }
}

/**
 * Toggle between light and dark mode
 * Called when the theme toggle button is clicked
 */
function toggleTheme() {
    const body = document.body;
    const isDark = body.classList.contains('dark-mode');
    const newTheme = isDark ? 'light' : 'dark';
    
    applyTheme(newTheme);
    
    // Provide feedback to screen readers
    const feedbackMessage = `Switched to ${newTheme} mode`;
    announceToScreenReader(feedbackMessage);
}

/**
 * Announce message to screen readers
 * Creates a temporary live region to announce theme changes
 * @param {string} message - Message to announce
 */
function announceToScreenReader(message) {
    // This is a utility function that could be used for accessibility announcements
    // The main feedback system in app.js handles most announcements
    const announcement = document.createElement('div');
    announcement.setAttribute('role', 'status');
    announcement.setAttribute('aria-live', 'polite');
    announcement.className = 'sr-only';
    announcement.textContent = message;
    document.body.appendChild(announcement);
    
    setTimeout(() => {
        document.body.removeChild(announcement);
    }, 1000);
}

// Initialize theme when DOM is loaded
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initTheme);
} else {
    initTheme();
}

// Set up theme toggle button event listener
document.addEventListener('DOMContentLoaded', function() {
    const toggleButton = document.getElementById('themeToggle');
    if (toggleButton) {
        toggleButton.addEventListener('click', toggleTheme);
    }
});
