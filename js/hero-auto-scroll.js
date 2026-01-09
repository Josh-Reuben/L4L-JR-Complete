// ===============================================
// HERO AUTO-SCROLL ANIMATION - UNIVERSAL
// ===============================================
//
// NEW STANDARDIZED FILE - Use this instead of:
// - faq-hero.js
// - overview-hero.js
// - landing-template.js (hero portion)
//
// This is the universal hero auto-scroll script based on the FAQ hero logic.
// It works with ANY hero section that has:
// - A hero element with class "landing-hero", "faq-hero", or any hero with data-auto-scroll
// - A navbar element with id="navbar"
//
// USAGE:
// 1. Add this script to your page: <script src="js/hero-auto-scroll.js"></script>
// 2. Make sure your hero has one of these:
//    - class="landing-hero" (for landing pages)
//    - class="faq-hero" (for FAQ page)
//    - data-auto-scroll="true" (for any custom hero)
// 3. Add CSS class ".scrolled" styles to your hero section in your CSS
//
// FEATURES:
// - Auto-shrinks hero after 5 seconds
// - Responds to user scroll (shrinks after scrolling 50px)
// - Updates navbar state (transparent → scrolled)
// - Performance optimized with requestAnimationFrame
// ===============================================

document.addEventListener('DOMContentLoaded', function() {
    // Find hero element - supports multiple hero types
    const hero = document.querySelector('.landing-hero') ||
                 document.querySelector('.faq-hero') ||
                 document.querySelector('[data-auto-scroll="true"]');

    const navbar = document.getElementById('navbar');

    // Exit if no hero element found
    if (!hero) {
        console.warn('Hero auto-scroll: No hero element found. Add class "landing-hero", "faq-hero", or data-auto-scroll="true"');
        return;
    }

    console.log('Hero auto-scroll initialized for:', hero.className);

    // Auto-shrink hero after 5 seconds
    setTimeout(() => {
        hero.classList.add('scrolled');
        if (navbar) {
            navbar.classList.remove('transparent');
            navbar.classList.add('scrolled');
        }
        console.log('Hero auto-scrolled after 5 seconds');
    }, 5000);

    // Scroll handler for hero animation
    let ticking = false;

    function handleScroll() {
        const scrollPosition = window.scrollY;

        // Add 'scrolled' class when user scrolls past 50px
        if (scrollPosition > 50) {
            hero.classList.add('scrolled');
        } else {
            hero.classList.remove('scrolled');
        }

        // Update navbar based on scroll
        if (navbar) {
            if (scrollPosition > 50) {
                navbar.classList.remove('transparent');
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.add('transparent');
                navbar.classList.remove('scrolled');
            }
        }

        ticking = false;
    }

    // Throttle scroll events for better performance using requestAnimationFrame
    window.addEventListener('scroll', function() {
        if (!ticking) {
            window.requestAnimationFrame(handleScroll);
            ticking = true;
        }
    });

    // Initial check on page load
    handleScroll();
});
