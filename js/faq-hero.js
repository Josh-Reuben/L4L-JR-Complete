// ===============================================
// FAQ HERO ANIMATION
// ===============================================

document.addEventListener('DOMContentLoaded', function() {
    const faqHero = document.getElementById('faqHero');
    const navbar = document.getElementById('navbar');

    if (!faqHero) return;

    // Auto-shrink hero after 5 seconds
    setTimeout(() => {
        faqHero.classList.add('scrolled');
        if (navbar) {
            navbar.classList.remove('transparent');
            navbar.classList.add('scrolled');
        }
    }, 5000);

    // Scroll handler for hero animation
    let ticking = false;

    function handleScroll() {
        const scrollPosition = window.scrollY;

        // Add 'scrolled' class when user scrolls past 50px
        if (scrollPosition > 50) {
            faqHero.classList.add('scrolled');
        } else {
            faqHero.classList.remove('scrolled');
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

    // Throttle scroll events for better performance
    window.addEventListener('scroll', function() {
        if (!ticking) {
            window.requestAnimationFrame(handleScroll);
            ticking = true;
        }
    });

    // Initial check on page load
    handleScroll();
});
