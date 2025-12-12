/**
 * Block Social - iOS UI Prototype
 * Interactive JavaScript
 */

// Screen navigation
function showScreen(screenId) {
    // Hide all screens
    document.querySelectorAll('.screen').forEach(screen => {
        screen.classList.remove('active');
    });
    
    // Show target screen
    const targetScreen = document.getElementById(screenId);
    if (targetScreen) {
        targetScreen.classList.add('active');
    }
    
    // Update tab bar active state for main screens
    const mainScreens = ['home', 'earn', 'access', 'stats'];
    if (mainScreens.includes(screenId)) {
        updateTabBar(screenId);
    }
}

// Update tab bar active state
function updateTabBar(activeTab) {
    document.querySelectorAll('.tab-bar').forEach(tabBar => {
        tabBar.querySelectorAll('.tab').forEach(tab => {
            tab.classList.remove('active');
        });
    });
    
    // This is handled by onclick in HTML, but good for reference
}

// Toggle app selection in onboarding
function toggleApp(element) {
    element.classList.toggle('selected');
    const checkbox = element.querySelector('.checkbox');
    if (checkbox) {
        checkbox.classList.toggle('checked');
    }
}

// Update slider value display
function updateSliderValue(slider) {
    const value = slider.value;
    const valueDisplay = slider.parentElement.querySelector('.slider-value');
    if (valueDisplay) {
        valueDisplay.textContent = value;
    }
    
    // Update balance after
    const balanceAfter = document.querySelector('.balance-after .balance-value');
    if (balanceAfter) {
        balanceAfter.textContent = (18 - parseInt(value)) + ' min';
    }
    
    // Update quick buttons
    updateQuickButtons(parseInt(value));
}

// Set slider value from quick buttons
function setSliderValue(value) {
    const slider = document.querySelector('.unlock-slider');
    if (slider) {
        slider.value = value;
        updateSliderValue(slider);
    }
    updateQuickButtons(value);
}

// Update quick button active state
function updateQuickButtons(value) {
    document.querySelectorAll('.quick-btn').forEach(btn => {
        btn.classList.remove('active');
        if (btn.textContent === value + 'm') {
            btn.classList.add('active');
        }
    });
}

// Simulate rep counting on camera screen
let repCount = 12;
document.addEventListener('click', (e) => {
    if (e.target.closest('.camera-screen') && 
        !e.target.closest('.camera-close') && 
        !e.target.closest('.btn-camera-finish')) {
        
        repCount++;
        const repNumber = document.querySelector('.rep-number');
        if (repNumber) {
            repNumber.textContent = repCount;
            
            // Animate
            repNumber.style.transform = 'scale(1.1)';
            setTimeout(() => {
                repNumber.style.transform = 'scale(1)';
            }, 100);
        }
        
        // Update earned badge
        const earnedBadge = document.querySelector('.earned-badge');
        if (earnedBadge) {
            const minutes = Math.floor(repCount / 2);
            const seconds = (repCount % 2) * 30;
            if (minutes > 0 && seconds > 0) {
                earnedBadge.innerHTML = `
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="12" r="10"/><path d="M12 8v8M8 12h8" stroke="white" stroke-width="2"/></svg>
                    +${minutes} min ${seconds} sec earned
                `;
            } else if (minutes > 0) {
                earnedBadge.innerHTML = `
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="12" r="10"/><path d="M12 8v8M8 12h8" stroke="white" stroke-width="2"/></svg>
                    +${minutes} min earned
                `;
            } else {
                earnedBadge.innerHTML = `
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="12" r="10"/><path d="M12 8v8M8 12h8" stroke="white" stroke-width="2"/></svg>
                    +${seconds} sec earned
                `;
            }
        }
    }
});

// Reset rep count when leaving camera screen
document.querySelectorAll('.camera-close, .btn-camera-finish').forEach(btn => {
    btn.addEventListener('click', () => {
        repCount = 12;
    });
});

// Add smooth transitions
document.querySelectorAll('.screen').forEach(screen => {
    screen.style.transition = 'opacity 0.2s ease';
});

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    console.log('Block Social Prototype loaded');
    console.log('Use the sidebar buttons to navigate between screens');
});

