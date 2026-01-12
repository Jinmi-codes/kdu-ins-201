/**
 * app.js
 * Main application logic for the multi-step file upload interface
 * Implements explain-as-you-go feedback, error handling, and step management
 */

// Application state
const appState = {
    currentStep: 1,
    selectedFile: null,
    submittedFile: null
};

/**
 * Initialize the application
 * Sets up event listeners and initial UI state
 */
function initApp() {
    setupFileInput();
    setupStepButtons();
    updateProgressIndicator();
    showFeedback('info', '👋 Welcome! Start by selecting a file to upload. We\'ll guide you through each step.');
}

/**
 * Set up file input event listener
 * Handles file selection with validation and immediate feedback
 */
function setupFileInput() {
    const fileInput = document.getElementById('fileInput');
    const nextButton = document.getElementById('nextToStep2');
    
    fileInput.addEventListener('change', function(event) {
        const file = event.target.files[0];
        
        if (!file) {
            // No file selected
            appState.selectedFile = null;
            nextButton.disabled = true;
            updateFilePreview(null);
            updateFileInputHelp('');
            return;
        }
        
        // Validate file
        const validationResult = validateFile(file);
        
        if (!validationResult.valid) {
            // File validation failed - show error feedback
            showFeedback('error', validationResult.message);
            updateFileInputHelp(validationResult.helpText || '');
            nextButton.disabled = true;
            appState.selectedFile = null;
            updateFilePreview(null);
            
            // Clear the input so user can try again
            fileInput.value = '';
            return;
        }
        
        // File is valid - store it and show success feedback
        appState.selectedFile = file;
        showFeedback('success', `✅ Great! "${file.name}" is ready. Click "Continue to Review" to see the file details.`);
        updateFileInputHelp(`Selected: ${file.name} (${formatFileSize(file.size)})`);
        nextButton.disabled = false;
        updateFilePreview(file);
    });
}

/**
 * Validate the selected file
 * Checks file type and size according to application rules
 * @param {File} file - The file to validate
 * @returns {Object} - Validation result with 'valid' boolean and 'message' string
 */
function validateFile(file) {
    // Check file type
    if (!isAllowedFileType(file.type)) {
        return {
            valid: false,
            message: `⚠️ File type not supported. Please select a PDF, Word document, or image file (JPG, PNG, GIF).`,
            helpText: `Supported formats: PDF, DOCX, JPG, PNG, GIF, TXT, CSV`
        };
    }
    
    // Check file size
    if (file.size > MAX_FILE_SIZE) {
        return {
            valid: false,
            message: `⚠️ File is too large. Please select a file smaller than 10MB. This file is ${formatFileSize(file.size)}.`,
            helpText: `Maximum file size: 10MB`
        };
    }
    
    // File is valid
    return {
        valid: true,
        message: `✅ File validated successfully!`
    };
}

/**
 * Update file preview display
 * Shows file information in a preview card
 * @param {File|null} file - The file to preview, or null to hide preview
 */
function updateFilePreview(file) {
    const previewDiv = document.getElementById('filePreview');
    
    if (!file) {
        previewDiv.classList.remove('file-preview--visible');
        previewDiv.innerHTML = '';
        return;
    }
    
    const icon = getFileIcon(file.type);
    const size = formatFileSize(file.size);
    const type = getFileTypeDescription(file.type);
    
    previewDiv.innerHTML = `
        <div class="file-preview__info">
            <div class="file-preview__icon">${icon}</div>
            <div class="file-preview__details">
                <div class="file-preview__name">${escapeHtml(file.name)}</div>
                <div class="file-preview__meta">${type} • ${size}</div>
            </div>
        </div>
    `;
    previewDiv.classList.add('file-preview--visible');
}

/**
 * Update file input help text
 * Provides contextual help below the file input
 * @param {string} text - Help text to display
 */
function updateFileInputHelp(text) {
    const helpDiv = document.getElementById('fileInputHelp');
    helpDiv.textContent = text;
}

/**
 * Set up step navigation buttons
 * Configures event listeners for all step transition buttons
 */
function setupStepButtons() {
    // Step 1 → Step 2
    const nextToStep2 = document.getElementById('nextToStep2');
    nextToStep2.addEventListener('click', function() {
        if (appState.selectedFile) {
            goToStep(2);
            populateReviewSection();
            showFeedback('info', '📋 Please review the file information. Click "Confirm Submission" when you\'re ready to proceed.');
        }
    });
    
    // Step 2 → Step 1 (Back)
    const backToStep1 = document.getElementById('backToStep1');
    backToStep1.addEventListener('click', function() {
        goToStep(1);
        showFeedback('info', 'You can select a different file if needed.');
    });
    
    // Step 2 → Step 3 (Confirm)
    const confirmSubmission = document.getElementById('confirmSubmission');
    confirmSubmission.addEventListener('click', function() {
        if (appState.selectedFile) {
            // Simulate processing with loading feedback
            showFeedback('info', '⏳ Processing your submission...');
            confirmSubmission.disabled = true;
            
            // Simulate brief processing delay for realistic feedback
            setTimeout(function() {
                submitFile();
            }, 800);
        }
    });
    
    // Step 3 → Step 2 (Undo)
    const undoSubmission = document.getElementById('undoSubmission');
    undoSubmission.addEventListener('click', function() {
        clearSubmittedFile();
        appState.submittedFile = null;
        goToStep(2);
        showFeedback('success', '↶ Submission undone. You can make changes or submit again.');
        const confirmBtn = document.getElementById('confirmSubmission');
        if (confirmBtn) confirmBtn.disabled = false;
    });
    
    // Step 3 → Step 1 (Start Over)
    const startOver = document.getElementById('startOver');
    startOver.addEventListener('click', function() {
        resetApp();
        goToStep(1);
        showFeedback('info', '🔄 Starting fresh! Select a new file to begin.');
    });
}

/**
 * Populate the review section with file information
 * Displays file details in Step 2 for user review
 */
function populateReviewSection() {
    if (!appState.selectedFile) return;
    
    const file = appState.selectedFile;
    
    document.getElementById('reviewFileName').textContent = file.name;
    document.getElementById('reviewFileType').textContent = getFileTypeDescription(file.type);
    document.getElementById('reviewFileSize').textContent = formatFileSize(file.size);
    document.getElementById('reviewFileDate').textContent = formatDate(new Date(file.lastModified));
}

/**
 * Submit the file (simulated)
 * Handles file submission, updates state, and moves to confirmation step
 */
function submitFile() {
    if (!appState.selectedFile) return;
    
    const file = appState.selectedFile;
    
    // Store submitted file data (simulated)
    const fileData = {
        name: file.name,
        type: file.type,
        size: file.size,
        submittedAt: new Date()
    };
    
    storeSubmittedFile(fileData);
    appState.submittedFile = fileData;
    
    // Update confirmation section
    document.getElementById('confirmFileName').textContent = file.name;
    document.getElementById('confirmTime').textContent = formatDate(new Date());
    
    // Move to step 3
    goToStep(3);
    
    // Show success feedback
    showFeedback('success', '🎉 Your file has been successfully submitted! You can undo this action or start over with a new file.');
}

/**
 * Navigate to a specific step
 * Updates UI to show the appropriate step and hides others
 * @param {number} stepNumber - The step number (1, 2, or 3)
 */
function goToStep(stepNumber) {
    // Validate step number
    if (stepNumber < 1 || stepNumber > 3) return;
    
    // Hide all steps
    document.querySelectorAll('.step').forEach(step => {
        step.classList.remove('step--active');
    });
    
    // Show target step
    const targetStep = document.getElementById(`step${stepNumber}`);
    if (targetStep) {
        targetStep.classList.add('step--active');
    }
    
    // Update state
    appState.currentStep = stepNumber;
    
    // Update progress indicator
    updateProgressIndicator();
}

/**
 * Update the progress indicator
 * Highlights current step and updates progress bar
 */
function updateProgressIndicator() {
    const currentStep = appState.currentStep;
    
    // Update step indicators
    document.querySelectorAll('.progress__step').forEach((stepEl, index) => {
        const stepNum = index + 1;
        stepEl.classList.remove('progress__step--active', 'progress__step--completed');
        
        if (stepNum < currentStep) {
            stepEl.classList.add('progress__step--completed');
        } else if (stepNum === currentStep) {
            stepEl.classList.add('progress__step--active');
        }
    });
    
    // Update progress bar
    const progressBar = document.getElementById('progressBar');
    if (progressBar) {
        const percentage = (currentStep / 3) * 100;
        progressBar.style.width = percentage + '%';
    }
}

/**
 * Show feedback message to the user
 * Displays contextual feedback with appropriate styling
 * @param {string} type - Feedback type: 'info', 'success', 'warning', or 'error'
 * @param {string} message - The feedback message to display
 */
function showFeedback(type, message) {
    const feedbackArea = document.getElementById('feedbackArea');
    const feedbackMessage = document.getElementById('feedbackMessage');
    
    if (!feedbackArea || !feedbackMessage) return;
    
    // Remove all type classes
    feedbackMessage.classList.remove(
        'feedback__message--info',
        'feedback__message--success',
        'feedback__message--warning',
        'feedback__message--error'
    );
    
    // Add appropriate type class
    feedbackMessage.classList.add(`feedback__message--${type}`);
    
    // Update message content
    feedbackMessage.textContent = message;
    
    // Ensure feedback area is visible
    feedbackArea.style.display = 'block';
    
    // Trigger animation
    feedbackMessage.style.animation = 'none';
    setTimeout(() => {
        feedbackMessage.style.animation = 'fadeIn 0.3s ease';
    }, 10);
}

/**
 * Reset the application to initial state
 * Clears file selection and resets form
 */
function resetApp() {
    appState.selectedFile = null;
    appState.submittedFile = null;
    appState.currentStep = 1;
    
    // Clear file input
    const fileInput = document.getElementById('fileInput');
    if (fileInput) {
        fileInput.value = '';
    }
    
    // Clear preview
    updateFilePreview(null);
    updateFileInputHelp('');
    
    // Reset buttons
    const nextButton = document.getElementById('nextToStep2');
    if (nextButton) {
        nextButton.disabled = true;
    }
    
    const confirmButton = document.getElementById('confirmSubmission');
    if (confirmButton) {
        confirmButton.disabled = false;
    }
}

/**
 * Escape HTML to prevent XSS
 * Utility function to safely display user-provided text
 * @param {string} text - Text to escape
 * @returns {string} - Escaped HTML string
 */
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// Initialize the application when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initApp);
} else {
    initApp();
}
