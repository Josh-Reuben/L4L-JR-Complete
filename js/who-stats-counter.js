/**
 * Who We Are Stats Counter Animation
 * Smooth count-up animation starting from higher values for natural feel
 */

document.addEventListener('DOMContentLoaded', function() {
    // Detect which stat based on content and determine start/end values
    function getCounterConfig(element) {
        const text = element.textContent.trim();

        if (text.includes('20')) {
            return { start: 15, end: 20, suffix: '+', decimals: 0 };
        } else if (text.includes('180')) {
            return { start: 160, end: 180, suffix: 'K+', decimals: 0 };
        } else if (text.includes('128')) {
            return { start: 100, end: 128, suffix: '+', decimals: 0 };
        } else if (text.includes('95')) {
            return { start: 70, end: 95, suffix: '%', decimals: 0 };
        }

        // Fallback
        return { start: 0, end: 100, suffix: '', decimals: 0 };
    }

    // Smooth count-up animation
    function animateCounter(element, config) {
        const duration = 2000; // 2 seconds for smooth animation
        const { start, end, suffix, decimals } = config;

        const range = end - start;
        const increment = range / (duration / 16); // 60fps
        let current = start;

        const timer = setInterval(() => {
            current += increment;
            if (current >= end) {
                current = end;
                clearInterval(timer);
            }

            // Format the number
            const displayValue = Math.floor(current);
            element.textContent = displayValue + suffix;
        }, 16);
    }

    // Intersection Observer to trigger animation when visible
    const observerOptions = {
        root: null,
        threshold: 0.3,
        rootMargin: '0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !entry.target.classList.contains('counted')) {
                entry.target.classList.add('counted');
                const config = getCounterConfig(entry.target);
                animateCounter(entry.target, config);
            }
        });
    }, observerOptions);

    // Observe all stat numbers in Who We Are section
    const statNumbers = document.querySelectorAll('.section-who-we-are .who-stat-number');
    statNumbers.forEach(stat => observer.observe(stat));
});
