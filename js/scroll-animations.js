/**
 * Scroll Animations - Fade in, slide in, scale effects
 * Adds life and movement to the landing page
 */

document.addEventListener('DOMContentLoaded', function() {
    // Animation configuration - AGGRESSIVE triggers for immediate feel
    // Headings: 10% visible, Text: 15% visible, Images: 20% visible
    const configHeadings = {
        threshold: 0.1,  // Trigger at 10% visibility
        rootMargin: '0px 0px -5% 0px'
    };

    const configText = {
        threshold: 0.15,  // Trigger at 15% visibility
        rootMargin: '0px 0px -10% 0px'
    };

    const configImages = {
        threshold: 0.2,  // Trigger at 20% visibility
        rootMargin: '0px 0px -15% 0px'
    };

    // Create separate observers for different element types
    const observerHeadings = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
                observerHeadings.unobserve(entry.target);
            }
        });
    }, configHeadings);

    const observerText = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
                observerText.unobserve(entry.target);
            }
        });
    }, configText);

    const observerImages = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
                observerImages.unobserve(entry.target);
            }
        });
    }, configImages);

    // HEADINGS - Trigger FIRST at 10% visibility (fast: 0.4-0.5s)
    const headings = document.querySelectorAll(`
        .section-who-we-are .who-eyebrow,
        .section-who-we-are .who-title,
        .pathway-eyebrow,
        .pathway-title,
        .showcase-header,
        .gallery-teaser-header
    `);

    headings.forEach((el, index) => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.4s ease-out, transform 0.5s cubic-bezier(0.4, 0, 0.2, 1)';
        el.style.transitionDelay = `${index * 0.05}s`;  // Minimal stagger
        observerHeadings.observe(el);
    });

    // TEXT - Trigger SECOND at 15% visibility (medium: 0.5-0.6s)
    const textElements = document.querySelectorAll(`
        .section-who-we-are .who-description,
        .section-who-we-are .who-stats,
        .section-who-we-are .highlight-item,
        .pathway-description,
        .pathway-features
    `);

    textElements.forEach((el, index) => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.5s ease-out, transform 0.6s cubic-bezier(0.4, 0, 0.2, 1)';
        el.style.transitionDelay = `${index * 0.08}s`;
        observerText.observe(el);
    });

    // IMAGES - Trigger LAST at 20% visibility (smooth: 0.6-0.8s)
    const images = document.querySelectorAll(`
        .section-who-we-are .who-image,
        .pathway-images .pathway-image,
        .about-modern-images .image-card,
        .gallery-grid .gallery-item
    `);

    images.forEach((img, index) => {
        img.style.opacity = '0';
        img.style.transform = 'scale(0.95)';
        img.style.transition = 'opacity 0.6s ease-out, transform 0.8s cubic-bezier(0.4, 0, 0.2, 1)';
        img.style.transitionDelay = `${index * 0.12}s`;  // Staggered entrance
        observerImages.observe(img);
    });

    // Add animation class styles
    const style = document.createElement('style');
    style.textContent = `
        .animate-in {
            opacity: 1 !important;
            transform: translateY(0) translateX(0) scale(1) !important;
        }
    `;
    document.head.appendChild(style);
});
