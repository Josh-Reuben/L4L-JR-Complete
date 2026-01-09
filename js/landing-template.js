/*
 * Landing Template JavaScript
 * Handles auto-shrinking hero and rotating image carousel
 */

document.addEventListener('DOMContentLoaded', function() {

    // ========================================
    // AUTO-SHRINKING HERO
    // ========================================

    const landingHero = document.getElementById('landingHero');
    const navbar = document.getElementById('navbar');

    if (landingHero && navbar) {
        // Auto-shrink hero after 3 seconds
        setTimeout(() => {
            landingHero.classList.add('scrolled');
            navbar.classList.remove('transparent');
            navbar.classList.add('scrolled');
        }, 3000);

        // Scroll handler for hero animation
        let ticking = false;

        function handleScroll() {
            const scrollPosition = window.scrollY;

            if (scrollPosition > 50) {
                landingHero.classList.add('scrolled');
                if (navbar) {
                    navbar.classList.remove('transparent');
                    navbar.classList.add('scrolled');
                }
            } else if (!hasAutoShrunk()) {
                // Only remove scrolled class if auto-shrink hasn't triggered yet
                landingHero.classList.remove('scrolled');
                if (navbar) {
                    navbar.classList.add('transparent');
                    navbar.classList.remove('scrolled');
                }
            }

            ticking = false;
        }

        // Check if 3 seconds have passed since page load
        function hasAutoShrunk() {
            return performance.now() > 3000;
        }

        window.addEventListener('scroll', function() {
            if (!ticking) {
                window.requestAnimationFrame(handleScroll);
                ticking = true;
            }
        });

        // Initial check
        handleScroll();
    }

    // ========================================
    // ROTATING IMAGE CAROUSEL
    // ========================================

    const imageCarousel = document.getElementById('imageCarousel');

    if (imageCarousel) {
        const images = imageCarousel.querySelectorAll('.carousel-image');
        const indicators = document.querySelectorAll('.carousel-indicators .indicator');
        let currentIndex = 0;
        let carouselInterval;

        function showImage(index) {
            // Remove active class from all images and indicators
            images.forEach(img => img.classList.remove('active'));
            indicators.forEach(ind => ind.classList.remove('active'));

            // Add active class to current image and indicator
            images[index].classList.add('active');
            if (indicators[index]) {
                indicators[index].classList.add('active');
            }

            currentIndex = index;
        }

        function nextImage() {
            const nextIndex = (currentIndex + 1) % images.length;
            showImage(nextIndex);
        }

        // Auto-rotate every 3 seconds
        function startCarousel() {
            carouselInterval = setInterval(nextImage, 3000);
        }

        function stopCarousel() {
            clearInterval(carouselInterval);
        }

        // Click indicators to change image
        indicators.forEach((indicator, index) => {
            indicator.addEventListener('click', () => {
                stopCarousel();
                showImage(index);
                startCarousel();
            });
        });

        // Pause on hover
        imageCarousel.addEventListener('mouseenter', stopCarousel);
        imageCarousel.addEventListener('mouseleave', startCarousel);

        // Start the carousel
        startCarousel();
    }

    // ========================================
    // SMOOTH SCROLL FOR ANCHOR LINKS
    // ========================================

    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');

            // Skip if it's just '#' or dropdown triggers
            if (href === '#' || this.classList.contains('navbar-link-dropdown')) {
                return;
            }

            e.preventDefault();
            const target = document.querySelector(href);

            if (target) {
                const navbarHeight = navbar ? navbar.offsetHeight : 0;
                const targetPosition = target.offsetTop - navbarHeight - 20;

                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // ========================================
    // WAITLIST FORM HANDLING (LifeClub)
    // ========================================

    const waitlistForm = document.querySelector('.waitlist-form');

    if (waitlistForm) {
        waitlistForm.addEventListener('submit', function(e) {
            e.preventDefault();

            const emailInput = this.querySelector('input[type="email"]');
            const submitButton = this.querySelector('button[type="submit"]');

            if (emailInput && emailInput.value) {
                // Disable button and show loading state
                const originalText = submitButton.innerHTML;
                submitButton.disabled = true;
                submitButton.innerHTML = '<i class="bi bi-hourglass-split"></i> Joining...';

                // Simulate form submission (replace with actual API call)
                setTimeout(() => {
                    submitButton.innerHTML = '<i class="bi bi-check-circle"></i> Joined!';
                    submitButton.classList.add('bg-success');
                    emailInput.value = '';

                    // Reset after 3 seconds
                    setTimeout(() => {
                        submitButton.disabled = false;
                        submitButton.innerHTML = originalText;
                        submitButton.classList.remove('bg-success');
                    }, 3000);
                }, 1500);
            }
        });
    }

    // ========================================
    // INTERSECTION OBSERVER FOR ANIMATIONS
    // ========================================

    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Observe all cards and sections
    document.querySelectorAll('.feature-card, .program-card, .stat-card').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
});
