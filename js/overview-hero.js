/**
 * Overview Hero Animation
 * Automatically slides hero section up after 2-3 seconds
 * Reference: Prime Projects style transition
 */

document.addEventListener('DOMContentLoaded', function() {
    const heroSection = document.getElementById('overviewHero');

    if (!heroSection) return;

    // Wait 2.5 seconds, then slide hero up
    setTimeout(() => {
        heroSection.classList.add('scrolled');
    }, 2500);

    // Also trigger on scroll for manual control
    let hasScrolled = false;

    window.addEventListener('scroll', () => {
        if (!hasScrolled && window.scrollY > 100) {
            heroSection.classList.add('scrolled');
            hasScrolled = true;
        }
    });
});
