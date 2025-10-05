// World-Class Luxury Features JavaScript
document.addEventListener('DOMContentLoaded', function() {
    initSkeletonLoaders();
    initSmartValidation();
    initContextMenu();
    initNotifications();
});

// Skeleton Loading States
function initSkeletonLoaders() {
    window.showSkeletonLoader = function(containerId) {
        const container = document.getElementById(containerId);
        if (!container) return;
        
        container.innerHTML = `
            <div class="skeleton skeleton-card mb-3"></div>
            <div class="skeleton skeleton-card mb-3"></div>
            <div class="skeleton skeleton-card"></div>
        `;
    };
    
    window.hideSkeletonLoader = function(containerId, content) {
        const container = document.getElementById(containerId);
        if (!container) return;
        
        container.innerHTML = content;
    };
}

// Smart Form Validation with Luxury Feedback
function initSmartValidation() {
    const forms = document.querySelectorAll('.needs-validation');
    
    forms.forEach(form => {
        const inputs = form.querySelectorAll('input, select, textarea');
        
        inputs.forEach(input => {
            input.addEventListener('blur', function() {
                validateField(this);
            });
            
            input.addEventListener('input', function() {
                if (this.classList.contains('is-invalid')) {
                    validateField(this);
                }
            });
        });
    });
}

function validateField(field) {
    if (field.checkValidity()) {
        field.classList.remove('is-invalid');
        field.classList.add('is-valid');
        return true;
    } else {
        field.classList.remove('is-valid');
        field.classList.add('is-invalid');
        shakeElement(field);
        return false;
    }
}

function shakeElement(element) {
    element.style.animation = 'shake 0.5s';
    setTimeout(() => {
        element.style.animation = '';
    }, 500);
}

// Context Menu (Right-click)
function initContextMenu() {
    const contextMenu = document.createElement('div');
    contextMenu.className = 'context-menu';
    contextMenu.innerHTML = `
        <div class="context-menu-item"><i class="fas fa-eye me-2"></i>View Details</div>
        <div class="context-menu-item"><i class="fas fa-edit me-2"></i>Edit Booking</div>
        <div class="context-menu-divider"></div>
        <div class="context-menu-item"><i class="fas fa-share me-2"></i>Share</div>
        <div class="context-menu-item"><i class="fas fa-download me-2"></i>Export</div>
        <div class="context-menu-divider"></div>
        <div class="context-menu-item text-danger"><i class="fas fa-trash me-2"></i>Delete</div>
    `;
    document.body.appendChild(contextMenu);
    
    document.addEventListener('contextmenu', function(e) {
        const target = e.target.closest('tr');
        if (target && target.closest('tbody')) {
            e.preventDefault();
            contextMenu.style.left = e.pageX + 'px';
            contextMenu.style.top = e.pageY + 'px';
            contextMenu.classList.add('active');
        }
    });
    
    document.addEventListener('click', function() {
        contextMenu.classList.remove('active');
    });
}

// Enhanced Notification System
function initNotifications() {
    window.showLuxuryNotification = function(message, type = 'success', duration = 4000) {
        const notification = document.createElement('div');
        notification.className = `alert alert-${type} position-fixed top-0 start-50 translate-middle-x mt-4`;
        notification.style.cssText = `
            z-index: 9999;
            min-width: 300px;
            background: var(--glass-bg);
            backdrop-filter: blur(20px);
            -webkit-backdrop-filter: blur(20px);
            border: 1px solid var(--glass-border);
            box-shadow: 0 8px 32px rgba(27, 60, 83, 0.15);
            animation: slideInDown 0.4s cubic-bezier(0.4, 0, 0.2, 1);
        `;
        
        const icons = {
            success: 'fa-check-circle',
            danger: 'fa-exclamation-circle',
            warning: 'fa-exclamation-triangle',
            info: 'fa-info-circle'
        };
        
        notification.innerHTML = `
            <div class="d-flex align-items-center">
                <i class="fas ${icons[type]} me-3 fs-4"></i>
                <div class="flex-grow-1">${message}</div>
                <button type="button" class="btn-close ms-3" onclick="this.parentElement.parentElement.remove()"></button>
            </div>
        `;
        
        document.body.appendChild(notification);
        
        setTimeout(() => {
            notification.style.animation = 'slideOutUp 0.4s cubic-bezier(0.4, 0, 0.2, 1)';
            setTimeout(() => notification.remove(), 400);
        }, duration);
    };
}

// Loading Overlay
window.showLoadingOverlay = function() {
    let overlay = document.querySelector('.loading-overlay');
    if (!overlay) {
        overlay = document.createElement('div');
        overlay.className = 'loading-overlay';
        overlay.innerHTML = '<div class="loading-spinner"></div>';
        document.body.appendChild(overlay);
    }
    setTimeout(() => overlay.classList.add('active'), 10);
};

window.hideLoadingOverlay = function() {
    const overlay = document.querySelector('.loading-overlay');
    if (overlay) {
        overlay.classList.remove('active');
    }
};

// Smooth Counter Animation with Easing
window.animateCounterLuxury = function(element, target, duration = 2000) {
    const start = 0;
    const startTime = performance.now();
    
    function update(currentTime) {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        
        // Ease out cubic
        const easeProgress = 1 - Math.pow(1 - progress, 3);
        
        const current = Math.floor(easeProgress * (target - start) + start);
        element.textContent = current;
        
        if (progress < 1) {
            requestAnimationFrame(update);
        } else {
            element.textContent = target;
        }
    }
    
    requestAnimationFrame(update);
};

// Keyboard Shortcuts
document.addEventListener('keydown', function(e) {
    // Ctrl/Cmd + K for search
    if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        const searchInput = document.querySelector('.search-luxury input');
        if (searchInput) searchInput.focus();
    }
    
    // Ctrl/Cmd + B for new booking
    if ((e.ctrlKey || e.metaKey) && e.key === 'b') {
        e.preventDefault();
        window.location.href = 'booking.html';
    }
    
    // Escape to close modals
    if (e.key === 'Escape') {
        const contextMenu = document.querySelector('.context-menu.active');
        if (contextMenu) contextMenu.classList.remove('active');
    }
});

// Touch Gestures for Mobile
let touchStartX = 0;
let touchEndX = 0;

document.addEventListener('touchstart', function(e) {
    touchStartX = e.changedTouches[0].screenX;
}, false);

document.addEventListener('touchend', function(e) {
    touchEndX = e.changedTouches[0].screenX;
    handleSwipe();
}, false);

function handleSwipe() {
    const swipeThreshold = 100;
    const diff = touchStartX - touchEndX;
    
    if (Math.abs(diff) > swipeThreshold) {
        if (diff > 0) {
            // Swipe left
            console.log('Swipe left detected');
        } else {
            // Swipe right
            console.log('Swipe right detected');
        }
    }
}

// Debounced Search
window.createDebouncedSearch = function(callback, delay = 300) {
    let timeout;
    return function(searchTerm) {
        clearTimeout(timeout);
        timeout = setTimeout(() => callback(searchTerm), delay);
    };
};

// Copy to Clipboard with Feedback
window.copyToClipboardLuxury = function(text) {
    navigator.clipboard.writeText(text).then(() => {
        showLuxuryNotification('Copied to clipboard!', 'success', 2000);
    }).catch(() => {
        showLuxuryNotification('Failed to copy', 'danger', 2000);
    });
};

// Add slideInDown and slideOutUp animations
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInDown {
        from {
            opacity: 0;
            transform: translate(-50%, -100%);
        }
        to {
            opacity: 1;
            transform: translate(-50%, 0);
        }
    }
    
    @keyframes slideOutUp {
        from {
            opacity: 1;
            transform: translate(-50%, 0);
        }
        to {
            opacity: 0;
            transform: translate(-50%, -100%);
        }
    }
`;
document.head.appendChild(style);
