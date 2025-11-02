/* Lightmake L4 3D Printer - Interactive Functionality */

// DOM Elements
const navbar = document.getElementById('navbar');
const navLinks = document.querySelectorAll('.nav-link');
const mobileMenuToggle = document.getElementById('mobileMenuToggle');
const contactModal = document.getElementById('contactModal');

// Initialize all functionality
document.addEventListener('DOMContentLoaded', function() {
    initializeNavigation();
    initializeScrollEffects();
    initializeMobileMenu();
    initializeModal();
    initializeFormHandling();
    initializeAnimations();
});

// Navigation Functions
function initializeNavigation() {
    // Smooth scrolling for navigation links
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                const offsetTop = targetSection.offsetTop - 80; // Account for fixed navbar
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
                
                // Update active nav link
                updateActiveNavLink(targetId);
                
                // Close mobile menu if open
                closeMobileMenu();
            }
        });
    });
    
    // Handle initial load - set active nav based on scroll position
    updateActiveNavOnLoad();
}

function updateActiveNavLink(targetId) {
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === targetId) {
            link.classList.add('active');
        }
    });
}

function updateActiveNavOnLoad() {
    const sections = document.querySelectorAll('section[id]');
    const scrollPosition = window.scrollY + 100;
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionBottom = sectionTop + section.offsetHeight;
        const sectionId = `#${section.id}`;
        
        if (scrollPosition >= sectionTop && scrollPosition < sectionBottom) {
            updateActiveNavLink(sectionId);
        }
    });
}

function scrollToSection(sectionId) {
    const targetSection = document.getElementById(sectionId);
    if (targetSection) {
        const offsetTop = targetSection.offsetTop - 80;
        window.scrollTo({
            top: offsetTop,
            behavior: 'smooth'
        });
        
        if (sectionId === 'contact') {
            updateActiveNavLink('#contact');
        }
    }
}

// Scroll Effects
function initializeScrollEffects() {
    let ticking = false;
    
    function updateScrollEffects() {
        // Update navbar background
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
        
        // Update active navigation
        updateActiveNavOnLoad();
        
        // Trigger scroll animations
        animateOnScroll();
        
        ticking = false;
    }
    
    function requestTick() {
        if (!ticking) {
            requestAnimationFrame(updateScrollEffects);
            ticking = true;
        }
    }
    
    window.addEventListener('scroll', requestTick);
}

// Mobile Menu
function initializeMobileMenu() {
    if (mobileMenuToggle) {
        mobileMenuToggle.addEventListener('click', toggleMobileMenu);
    }
    
    // Close menu when clicking outside
    document.addEventListener('click', function(e) {
        const navContainer = document.querySelector('.nav-container');
        if (!navContainer.contains(e.target)) {
            closeMobileMenu();
        }
    });
}

function toggleMobileMenu() {
    const navContainer = document.querySelector('.nav-container');
    const isOpen = navContainer.classList.contains('mobile-menu-open');
    
    if (isOpen) {
        closeMobileMenu();
    } else {
        openMobileMenu();
    }
}

function openMobileMenu() {
    const navContainer = document.querySelector('.nav-container');
    navContainer.classList.add('mobile-menu-open');
    mobileMenuToggle.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeMobileMenu() {
    const navContainer = document.querySelector('.nav-container');
    navContainer.classList.remove('mobile-menu-open');
    mobileMenuToggle.classList.remove('active');
    document.body.style.overflow = '';
}

// Modal Functions
function initializeModal() {
    // Close modal when clicking outside
    if (contactModal) {
        contactModal.addEventListener('click', function(e) {
            if (e.target === contactModal) {
                closeContactModal();
            }
        });
    }
    
    // Close modal with Escape key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && contactModal.classList.contains('active')) {
            closeContactModal();
        }
    });
}

function openContactModal() {
    if (contactModal) {
        contactModal.classList.add('active');
        document.body.style.overflow = 'hidden';
        
        // Focus first input
        const firstInput = contactModal.querySelector('input');
        if (firstInput) {
            setTimeout(() => firstInput.focus(), 100);
        }
    }
}

function closeContactModal() {
    if (contactModal) {
        contactModal.classList.remove('active');
        document.body.style.overflow = '';
    }
}

// Form Handling
function initializeFormHandling() {
    // Initialize form validation
    const form = document.querySelector('.contact-form');
    if (form) {
        form.addEventListener('submit', submitContactForm);
        
        // Real-time validation
        const inputs = form.querySelectorAll('input, textarea');
        inputs.forEach(input => {
            input.addEventListener('blur', validateField);
            input.addEventListener('input', clearFieldError);
        });
    }
}

function validateField(e) {
    const field = e.target;
    const value = field.value.trim();
    
    // Remove existing error styling
    clearFieldError(e);
    
    // Validate required fields
    if (field.hasAttribute('required') && !value) {
        showFieldError(field, 'This field is required');
        return false;
    }
    
    // Validate email format
    if (field.type === 'email' && value) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(value)) {
            showFieldError(field, 'Please enter a valid email address');
            return false;
        }
    }
    
    return true;
}

function showFieldError(field, message) {
    field.classList.add('error');
    field.style.borderColor = 'var(--error)';
    
    // Add error message if not exists
    let errorElement = field.parentNode.querySelector('.error-message');
    if (!errorElement) {
        errorElement = document.createElement('div');
        errorElement.className = 'error-message';
        errorElement.style.color = 'var(--error)';
        errorElement.style.fontSize = 'var(--text-small)';
        errorElement.style.marginTop = 'var(--space-1)';
        field.parentNode.appendChild(errorElement);
    }
    errorElement.textContent = message;
}

function clearFieldError(e) {
    const field = e.target;
    field.classList.remove('error');
    field.style.borderColor = '';
    
    // Remove error message
    const errorElement = field.parentNode.querySelector('.error-message');
    if (errorElement) {
        errorElement.remove();
    }
}

function submitContactForm(e) {
    e.preventDefault();
    
    const form = e.target;
    const formData = new FormData(form);
    const data = Object.fromEntries(formData);
    
    // Validate all fields
    let isValid = true;
    const inputs = form.querySelectorAll('input, textarea');
    
    inputs.forEach(input => {
        const fieldValid = validateField({ target: input });
        if (!fieldValid) {
            isValid = false;
        }
    });
    
    if (!isValid) {
        showNotification('Please fix the errors in the form', 'error');
        return;
    }
    
    // Show loading state
    const submitButton = form.querySelector('button[type="submit"]');
    const originalText = submitButton.textContent;
    submitButton.textContent = 'Sending...';
    submitButton.disabled = true;
    
    // Simulate form submission (replace with actual endpoint)
    setTimeout(() => {
        console.log('Form submitted:', data);
        
        // Reset form
        form.reset();
        
        // Close modal
        closeContactModal();
        
        // Show success notification
        showNotification('Thank you! We\'ll contact you within 24 hours.', 'success');
        
        // Reset button
        submitButton.textContent = originalText;
        submitButton.disabled = false;
    }, 1500);
}

// Notifications
function showNotification(message, type = 'info') {
    // Remove existing notifications
    const existingNotifications = document.querySelectorAll('.notification');
    existingNotifications.forEach(notification => notification.remove());
    
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <span class="notification-message">${message}</span>
            <button class="notification-close" onclick="this.parentElement.parentElement.remove()">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M18 6L6 18M6 6L18 18" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
            </button>
        </div>
    `;
    
    // Add styles
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        z-index: 3000;
        background: ${type === 'success' ? 'var(--success)' : type === 'error' ? 'var(--error)' : 'var(--info)'};
        color: white;
        padding: var(--space-4);
        border-radius: var(--radius-md);
        box-shadow: var(--shadow-modal);
        transform: translateX(100%);
        transition: transform var(--duration-base) var(--easing-out);
        max-width: 400px;
    `;
    
    const notificationContent = notification.querySelector('.notification-content');
    notificationContent.style.cssText = `
        display: flex;
        align-items: center;
        gap: var(--space-4);
    `;
    
    const notificationMessage = notification.querySelector('.notification-message');
    notificationMessage.style.cssText = `
        flex: 1;
        font-size: var(--text-body);
    `;
    
    const notificationClose = notification.querySelector('.notification-close');
    notificationClose.style.cssText = `
        background: none;
        border: none;
        color: white;
        cursor: pointer;
        padding: 4px;
        border-radius: 4px;
        transition: background var(--duration-fast) var(--easing-out);
    `;
    
    notificationClose.addEventListener('mouseenter', () => {
        notificationClose.style.background = 'rgba(255, 255, 255, 0.2)';
    });
    
    notificationClose.addEventListener('mouseleave', () => {
        notificationClose.style.background = 'none';
    });
    
    // Add to page
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.remove();
            }
        }, 300);
    }, 5000);
}

// Animations
function initializeAnimations() {
    // Intersection Observer for scroll animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -80px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
            }
        });
    }, observerOptions);
    
    // Observe elements for animation
    const animateElements = document.querySelectorAll(
        '.tech-card, .feature-item, .metric-card, .section-header, .comparison-item'
    );
    
    animateElements.forEach(element => {
        element.classList.add('animate-element');
        observer.observe(element);
    });
    
    // Initialize print head animations with staggered timing
    initializePrintHeadAnimations();
    
    // Add CSS for animations
    addAnimationStyles();
}

function initializePrintHeadAnimations() {
    // Traditional system animation
    const traditionalHead = document.querySelector('.traditional-single-head');
    if (traditionalHead) {
        traditionalHead.style.animation = 'moveTraditional 3.5s ease-in-out infinite';
        console.log('Traditional head animation initialized');
    }
    
    // L4 system animations with different patterns for each head
    const l4Heads = document.querySelectorAll('.grid-cell .fixed-head');
    l4Heads.forEach((head, index) => {
        const animations = ['headMovement1', 'headMovement2', 'headMovement3', 'headMovement4'];
        head.style.animation = `${animations[index]} 2.8s ease-in-out infinite`;
        head.style.animationDelay = `${index * 0.25}s`;
        console.log(`L4 head ${index + 1} animation initialized: ${animations[index]}`);
    });
    
    // Add performance monitoring for animations
    if ('requestAnimationFrame' in window) {
        let animationFrameId;
        
        function updateAnimations() {
            // Update any time-sensitive animation logic here
            animationFrameId = requestAnimationFrame(updateAnimations);
        }
        
        // Start the animation loop
        updateAnimations();
        
        // Clean up on page unload
        window.addEventListener('beforeunload', () => {
            if (animationFrameId) {
                cancelAnimationFrame(animationFrameId);
            }
        });
    }
}

function addAnimationStyles() {
    if (!document.querySelector('#animation-styles')) {
        const style = document.createElement('style');
        style.id = 'animation-styles';
        style.textContent = `
            .animate-element {
                opacity: 0;
                transform: translateY(20px);
                transition: all var(--duration-smooth) var(--easing-out);
            }
            
            .animate-element.animate-in {
                opacity: 1;
                transform: translateY(0);
            }
            
            .tech-card.animate-in {
                transition-delay: 0.1s;
            }
            
            .tech-card:nth-child(2).animate-in {
                transition-delay: 0.2s;
            }
            
            .tech-card:nth-child(3).animate-in {
                transition-delay: 0.3s;
            }
            
            .tech-card:nth-child(4).animate-in {
                transition-delay: 0.4s;
            }
            
            .mobile-menu-open .nav-links {
                display: flex;
                position: absolute;
                top: 100%;
                left: 0;
                right: 0;
                background: white;
                flex-direction: column;
                padding: var(--space-4);
                box-shadow: var(--shadow-card);
                border-radius: 0 0 var(--radius-lg) var(--radius-lg);
                gap: var(--space-2);
            }
            
            .mobile-menu-open .nav-link {
                padding: var(--space-3) var(--space-4);
                border-radius: var(--radius-md);
            }
            
            .mobile-menu-toggle.active span:nth-child(1) {
                transform: rotate(45deg) translate(5px, 5px);
            }
            
            .mobile-menu-toggle.active span:nth-child(2) {
                opacity: 0;
            }
            
            .mobile-menu-toggle.active span:nth-child(3) {
                transform: rotate(-45deg) translate(7px, -6px);
            }
            
            @media (prefers-reduced-motion: reduce) {
                .animate-element {
                    opacity: 1 !important;
                    transform: none !important;
                    transition: none !important;
                }
                
                .tech-card.animate-in,
                .tech-card:nth-child(2).animate-in,
                .tech-card:nth-child(3).animate-in,
                .tech-card:nth-child(4).animate-in {
                    transition-delay: 0 !important;
                }
            }
        `;
        document.head.appendChild(style);
    }
}

function animateOnScroll() {
    // Additional scroll-based animations can be added here
    // Currently handled by Intersection Observer
}

// Utility Functions
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Keyboard Navigation
document.addEventListener('keydown', function(e) {
    // Handle keyboard navigation for accessibility
    if (e.key === 'Tab') {
        document.body.classList.add('keyboard-navigation');
    }
});

document.addEventListener('mousedown', function() {
    document.body.classList.remove('keyboard-navigation');
});

// Performance Optimization
function optimizeImages() {
    // Lazy loading for images
    const images = document.querySelectorAll('img');
    
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries) => {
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
        
        images.forEach(img => {
            if (img.dataset.src) {
                imageObserver.observe(img);
            }
        });
    }
}

// Error Handling
window.addEventListener('error', function(e) {
    console.error('JavaScript error:', e.error);
    // Could send to error tracking service in production
});

window.addEventListener('unhandledrejection', function(e) {
    console.error('Unhandled promise rejection:', e.reason);
    // Could send to error tracking service in production
});

// Analytics (placeholder for production)
function trackEvent(eventName, eventData = {}) {
    // Placeholder for analytics tracking
    console.log('Event tracked:', eventName, eventData);
    
    // Example: Google Analytics 4
    // gtag('event', eventName, eventData);
    
    // Example: Custom analytics
    // analytics.track(eventName, eventData);
}

// Track important user interactions
document.addEventListener('click', function(e) {
    // Track CTA button clicks
    if (e.target.matches('.btn-primary')) {
        const buttonText = e.target.textContent.trim();
        trackEvent('cta_click', {
            button_text: buttonText,
            section: getCurrentSection()
        });
    }
    
    // Track navigation clicks
    if (e.target.matches('.nav-link')) {
        const targetSection = e.target.getAttribute('href');
        trackEvent('navigation_click', {
            target_section: targetSection,
            section_from: getCurrentSection()
        });
    }
});

function getCurrentSection() {
    const sections = document.querySelectorAll('section[id]');
    const scrollPosition = window.scrollY + 100;
    
    for (const section of sections) {
        const sectionTop = section.offsetTop;
        const sectionBottom = sectionTop + section.offsetHeight;
        
        if (scrollPosition >= sectionTop && scrollPosition < sectionBottom) {
            return section.id;
        }
    }
    
    return 'unknown';
}

// Initialize performance optimizations
document.addEventListener('DOMContentLoaded', function() {
    optimizeImages();
    
    // Preload critical resources
    const criticalResources = [
        'styles.css',
        'script.js'
    ];
    
    criticalResources.forEach(resource => {
        const link = document.createElement('link');
        link.rel = 'preload';
        link.href = resource;
        link.as = resource.endsWith('.css') ? 'style' : 'script';
        document.head.appendChild(link);
    });
});