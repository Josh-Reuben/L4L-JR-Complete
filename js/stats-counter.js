/**
 * Stats Counter Animation
 * Counts up numbers when scrolling into viewport
 */

document.addEventListener('DOMContentLoaded', function() {
    const statItems = document.querySelectorAll('.stat-item');
    let hasAnimated = false;

    // Function to format numbers with commas
    function formatNumber(num) {
        return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
    }

    // Function to determine if number should have a + or % suffix
    function getSuffix(item) {
        const label = item.querySelector('.stat-label').textContent.toLowerCase();
        if (label.includes('rate')) {
            return '%';
        }
        return '+';
    }

    // Count up animation function
    function animateCounter(element, target, suffix) {
        const numberElement = element.querySelector('.stat-number');
        const duration = 1500; // 1.5 seconds (faster animation)

        // Start from 75% of the target value instead of 0
        const startValue = Math.floor(target * 0.75);
        const range = target - startValue;
        const increment = range / (duration / 16); // 60fps
        let current = startValue;

        const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
                current = target;
                clearInterval(timer);
            }

            // Format and display the number
            const displayValue = Math.floor(current);
            numberElement.textContent = formatNumber(displayValue) + suffix;
        }, 16);
    }

    // Intersection Observer to trigger animation when in viewport
    const observerOptions = {
        threshold: 0.3,
        rootMargin: '0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !hasAnimated) {
                hasAnimated = true;

                // Animate all stats with a slight stagger
                statItems.forEach((item, index) => {
                    const targetValue = parseInt(item.getAttribute('data-count'));
                    const suffix = getSuffix(item);

                    setTimeout(() => {
                        animateCounter(item, targetValue, suffix);
                    }, index * 100); // 100ms stagger between each stat
                });
            }
        });
    }, observerOptions);

    // Observe the stats container
    const statsContainer = document.querySelector('.stats-container');
    if (statsContainer) {
        observer.observe(statsContainer);
    }
});
