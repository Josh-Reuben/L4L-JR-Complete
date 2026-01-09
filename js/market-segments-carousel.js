// ===============================================
// MARKET SEGMENTS CAROUSEL
// Smooth carousel with glassmorphism navigation
// ===============================================

document.addEventListener('DOMContentLoaded', function() {
    const track = document.querySelector('.segments-track');
    const cards = document.querySelectorAll('.segment-card');
    const prevBtn = document.querySelector('.segments-nav-prev');
    const nextBtn = document.querySelector('.segments-nav-next');
    const indicators = document.querySelectorAll('.indicator');

    if (!track || cards.length === 0) return;

    let currentIndex = 0;
    let cardsPerView = 3;
    const totalCards = cards.length;

    // Calculate cards per view based on window width
    function updateCardsPerView() {
        const width = window.innerWidth;
        if (width <= 768) {
            cardsPerView = 1;
        } else if (width <= 1200) {
            cardsPerView = 2;
        } else {
            cardsPerView = 3;
        }
    }

    // Update carousel position
    function updateCarousel() {
        const cardWidth = cards[0].offsetWidth;
        const gap = 32; // 2rem gap
        const offset = -(currentIndex * (cardWidth + gap));
        track.style.transform = `translateX(${offset}px)`;

        // Update indicators
        indicators.forEach((indicator, index) => {
            indicator.classList.toggle('active', index === currentIndex);
        });

        // Update navigation buttons
        prevBtn.disabled = currentIndex === 0;
        nextBtn.disabled = currentIndex >= totalCards - cardsPerView;
    }

    // Go to specific slide
    function goToSlide(index) {
        const maxIndex = totalCards - cardsPerView;
        currentIndex = Math.max(0, Math.min(index, maxIndex));
        updateCarousel();
    }

    // Next slide
    function nextSlide() {
        if (currentIndex < totalCards - cardsPerView) {
            currentIndex++;
            updateCarousel();
        }
    }

    // Previous slide
    function prevSlide() {
        if (currentIndex > 0) {
            currentIndex--;
            updateCarousel();
        }
    }

    // Event Listeners
    prevBtn.addEventListener('click', prevSlide);
    nextBtn.addEventListener('click', nextSlide);

    indicators.forEach(indicator => {
        indicator.addEventListener('click', () => {
            const index = parseInt(indicator.dataset.index);
            goToSlide(index);
        });
    });

    // Keyboard navigation
    document.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowLeft') prevSlide();
        if (e.key === 'ArrowRight') nextSlide();
    });

    // Touch/Swipe support
    let touchStartX = 0;
    let touchEndX = 0;

    track.addEventListener('touchstart', (e) => {
        touchStartX = e.changedTouches[0].screenX;
    }, { passive: true });

    track.addEventListener('touchend', (e) => {
        touchEndX = e.changedTouches[0].screenX;
        handleSwipe();
    }, { passive: true });

    function handleSwipe() {
        const swipeThreshold = 50;
        const diff = touchStartX - touchEndX;

        if (Math.abs(diff) > swipeThreshold) {
            if (diff > 0) {
                nextSlide();
            } else {
                prevSlide();
            }
        }
    }

    // Auto-play (optional - commented out by default)
    // let autoplayInterval;
    // function startAutoplay() {
    //     autoplayInterval = setInterval(() => {
    //         if (currentIndex >= totalCards - cardsPerView) {
    //             currentIndex = 0;
    //         } else {
    //             currentIndex++;
    //         }
    //         updateCarousel();
    //     }, 5000);
    // }

    // function stopAutoplay() {
    //     clearInterval(autoplayInterval);
    // }

    // // Start autoplay
    // startAutoplay();

    // // Pause on hover
    // track.addEventListener('mouseenter', stopAutoplay);
    // track.addEventListener('mouseleave', startAutoplay);

    // Handle window resize
    let resizeTimeout;
    window.addEventListener('resize', () => {
        clearTimeout(resizeTimeout);
        resizeTimeout = setTimeout(() => {
            updateCardsPerView();
            goToSlide(0); // Reset to first slide on resize
        }, 250);
    });

    // Initialize
    updateCardsPerView();
    updateCarousel();

    console.log('Market Segments Carousel initialized');
});
