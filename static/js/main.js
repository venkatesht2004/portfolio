/* ============================================
   JAVASCRIPT ENHANCEMENTS FOR UX
   ============================================ */

// DOM Ready Handler
document.addEventListener('DOMContentLoaded', function() {
    initializeEventListeners();
    setupAccessibility();
});

// Initialize Event Listeners
function initializeEventListeners() {
    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    });

    // Form validation
    const forms = document.querySelectorAll('form');
    forms.forEach(form => {
        form.addEventListener('submit', validateForm);
    });

    // Add hover effects to interactive elements
    setupInteractiveElements();
}

// Form Validation with User Feedback
function validateForm(e) {
    e.preventDefault();
    
    const form = e.target;
    const inputs = form.querySelectorAll('input[required], textarea[required]');
    let isValid = true;

    inputs.forEach(input => {
        if (!input.value.trim()) {
            input.classList.add('error');
            isValid = false;
        } else {
            input.classList.remove('error');
        }
    });

    if (isValid) {
        showFeedback('Form submitted successfully!', 'success');
        // Reset form after delay
        setTimeout(() => {
            form.reset();
        }, 1000);
    } else {
        showFeedback('Please fill all required fields', 'error');
    }
}

// Show User Feedback
function showFeedback(message, type = 'info') {
    const feedback = document.createElement('div');
    feedback.className = `alert alert-${type}`;
    feedback.textContent = message;
    feedback.style.cssText = 'position: fixed; top: 20px; right: 20px; z-index: 1000; max-width: 300px;';
    
    document.body.appendChild(feedback);
    
    setTimeout(() => {
        feedback.style.opacity = '0';
        feedback.style.transition = 'opacity 0.3s ease-in-out';
        setTimeout(() => feedback.remove(), 300);
    }, 3000);
}

// Accessibility Setup
function setupAccessibility() {
    // Add keyboard navigation support
    const buttons = document.querySelectorAll('.btn');
    buttons.forEach(btn => {
        btn.addEventListener('keypress', function(e) {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                this.click();
            }
        });
    });

    // Add ARIA labels where needed
    setupAriaLabels();
}

// Setup ARIA Labels for Screen Readers
function setupAriaLabels() {
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach((link, index) => {
        if (!link.getAttribute('aria-label')) {
            link.setAttribute('aria-label', `Navigation link ${index + 1}`);
        }
    });
}

// Setup Interactive Elements with Feedback
function setupInteractiveElements() {
    const cards = document.querySelectorAll('.card');
    cards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-4px)';
        });
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });
}

// Utility: Debounce Function
function debounce(func, delay) {
    let timeoutId;
    return function(...args) {
        clearTimeout(timeoutId);
        timeoutId = setTimeout(() => func(...args), delay);
    };
}

// Utility: Throttle Function
function throttle(func, delay) {
    let lastCall = 0;
    return function(...args) {
        const now = Date.now();
        if (now - lastCall >= delay) {
            lastCall = now;
            func(...args);
        }
    };
}

// Animation observer for scroll-based animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, observerOptions);

// Observe all cards for animation
document.querySelectorAll('.card, .feature-card').forEach(el => {
    observer.observe(el);
});

// Page Load Performance Monitor
window.addEventListener('load', function() {
    if (window.performance) {
        const perfData = window.performance.timing;
        const pageLoadTime = perfData.loadEventEnd - perfData.navigationStart;
        console.log('Page load time: ' + pageLoadTime + 'ms');
    }
});

// Responsive Image Loading
function lazyLoadImages() {
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    if (img.dataset.src) {
                        img.src = img.dataset.src;
                        img.removeAttribute('data-src');
                        imageObserver.unobserve(img);
                    }
                }
            });
        });
        
        document.querySelectorAll('img[data-src]').forEach(img => {
            imageObserver.observe(img);
        });
    }
}

// Error Handling
window.addEventListener('error', function(e) {
    console.error('An error occurred:', e.error);
});

// Progressive Enhancement Check
function checkBrowserFeatures() {
    return {
        flexbox: CSS.supports('display', 'flex'),
        grid: CSS.supports('display', 'grid'),
        cssVariables: CSS.supports('--test', '0'),
        intersectionObserver: 'IntersectionObserver' in window,
        fetch: 'fetch' in window
    };
}

console.log('Browser capabilities:', checkBrowserFeatures());
