// Application state
let currentTutorial = null;
let currentStep = 0;

// DOM elements
const selectionScreen = document.getElementById('selectionScreen');
const tutorialScreen = document.getElementById('tutorialScreen');
const tutorialTitle = document.getElementById('tutorialTitle');
const stepIndicator = document.getElementById('stepIndicator');
const stepImage = document.getElementById('stepImage');
const stepInstruction = document.getElementById('stepInstruction');
const prevButton = document.getElementById('prevButton');
const nextButton = document.getElementById('nextButton');
const backButton = document.getElementById('backButton');

// Initialize
function init() {
    // Add click handlers to drawing cards
    document.querySelectorAll('.drawing-card').forEach(card => {
        card.addEventListener('click', () => {
            const tutorialName = card.getAttribute('data-tutorial');
            startTutorial(tutorialName);
        });
    });

    // Navigation buttons
    prevButton.addEventListener('click', previousStep);
    nextButton.addEventListener('click', nextStep);
    backButton.addEventListener('click', backToMenu);

    // Keyboard navigation
    document.addEventListener('keydown', handleKeyboard);

    // Touch swipe support for iPad
    let touchStartX = 0;
    let touchEndX = 0;

    tutorialScreen.addEventListener('touchstart', (e) => {
        touchStartX = e.changedTouches[0].screenX;
    });

    tutorialScreen.addEventListener('touchend', (e) => {
        touchEndX = e.changedTouches[0].screenX;
        handleSwipe(touchStartX, touchEndX);
    });
}

// Start a tutorial
function startTutorial(tutorialName) {
    if (!tutorials[tutorialName]) {
        console.error('Tutorial not found:', tutorialName);
        return;
    }

    currentTutorial = tutorials[tutorialName];
    currentStep = 0;

    tutorialTitle.textContent = currentTutorial.title;
    selectionScreen.style.display = 'none';
    tutorialScreen.classList.add('active');

    updateStep();
}

// Update the current step display
function updateStep() {
    if (!currentTutorial) return;

    const step = currentTutorial.steps[currentStep];
    
    // Update step indicator
    stepIndicator.textContent = `Step ${currentStep + 1} of ${currentTutorial.steps.length}`;
    
    // Update instruction
    stepInstruction.textContent = step.text;
    
    // Update image
    stepImage.src = step.image;
    stepImage.alt = `Step ${currentStep + 1}: ${step.text}`;
    
    // Update button states
    prevButton.disabled = currentStep === 0;
    nextButton.disabled = currentStep === currentTutorial.steps.length - 1;
}

// Navigation functions
function nextStep() {
    if (!currentTutorial || currentStep >= currentTutorial.steps.length - 1) return;
    currentStep++;
    updateStep();
}

function previousStep() {
    if (!currentTutorial || currentStep <= 0) return;
    currentStep--;
    updateStep();
}

function backToMenu() {
    tutorialScreen.classList.remove('active');
    selectionScreen.style.display = 'grid';
    currentTutorial = null;
    currentStep = 0;
}

// Keyboard navigation
function handleKeyboard(event) {
    if (!currentTutorial) return;

    switch(event.key) {
        case 'ArrowLeft':
        case 'ArrowUp':
            previousStep();
            break;
        case 'ArrowRight':
        case 'ArrowDown':
        case ' ':
            event.preventDefault();
            nextStep();
            break;
        case 'Escape':
            backToMenu();
            break;
    }
}

// Touch swipe handling
function handleSwipe(startX, endX) {
    if (!currentTutorial) return;
    
    const swipeThreshold = 50;
    const diff = endX - startX;
    
    if (Math.abs(diff) > swipeThreshold) {
        if (diff > 0) {
            // Swipe right - previous
            previousStep();
        } else {
            // Swipe left - next
            nextStep();
        }
    }
}

// Start the app when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}
