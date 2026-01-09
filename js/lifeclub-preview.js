/* ========================================
   LIFECLUB PREVIEW - ENDLESS CAROUSEL
   For main landing page
   ======================================== */

class LifeClubPreview {
    constructor(options = {}) {
        this.container = document.querySelector('.lifeclub-preview');
        if (!this.container) return;

        this.slides = this.container.querySelectorAll('.lifeclub-preview-slide');
        this.words = this.container.querySelectorAll('.word-carousel .word');
        this.currentIndex = 0;
        this.totalSlides = this.slides.length;
        this.interval = options.interval || 8000; // 8 seconds default
        
        if (this.totalSlides > 0) {
            this.init();
        }
    }

    init() {
        this.prepareNextSlide();
        this.startCarousel();
    }

    prepareNextSlide() {
        const nextIndex = (this.currentIndex + 1) % this.totalSlides;
        
        this.slides.forEach((slide, i) => {
            slide.classList.remove('next');
            if (i === nextIndex) {
                slide.classList.add('next');
            }
        });
    }

    transition() {
        const prevIndex = this.currentIndex;
        const nextIndex = (this.currentIndex + 1) % this.totalSlides;
        
        // Fade out current slide
        this.slides[prevIndex].classList.remove('active');
        
        // Make next slide active
        this.slides[nextIndex].classList.add('active');
        this.slides[nextIndex].classList.remove('next');
        
        // Reset zoom animation
        const img = this.slides[nextIndex].querySelector('img');
        if (img) {
            img.style.animation = 'none';
            img.offsetHeight;
            img.style.animation = null;
        }
        
        this.currentIndex = nextIndex;
        this.prepareNextSlide();
        this.animateText(prevIndex, nextIndex);
    }

    animateText(prevIndex, nextIndex) {
        if (this.words.length === 0) return;
        
        const prevWordIndex = prevIndex % this.words.length;
        const nextWordIndex = nextIndex % this.words.length;
        
        // Exit old word
        this.words[prevWordIndex].classList.remove('active');
        this.words[prevWordIndex].classList.add('exit');
        
        // Enter new word
        setTimeout(() => {
            this.words[prevWordIndex].classList.remove('exit');
            this.words[nextWordIndex].classList.add('active');
        }, 150);
    }

    startCarousel() {
        setInterval(() => {
            this.transition();
        }, this.interval);
    }
}

// Initialize on DOM ready
document.addEventListener('DOMContentLoaded', () => {
    new LifeClubPreview({
        interval: 8000
    });
});

// Export for module usage
if (typeof module !== 'undefined' && module.exports) {
    module.exports = LifeClubPreview;
}
