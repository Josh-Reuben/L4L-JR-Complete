/**
 * Programs Section - Flip Card Functionality
 * Handles tap-to-flip on tablets and mobile devices
 */

(function() {
    'use strict';

    // Check if we're on tablet/mobile width
    function isMobileOrTablet() {
        return window.innerWidth <= 1100;
    }

    // Initialize flip functionality
    function initFlipCards() {
        const cards = document.querySelectorAll('.card-wrapper');

        cards.forEach(card => {
            card.addEventListener('click', function(e) {
                // Only use tap-to-flip on tablet/mobile widths
                if (!isMobileOrTablet()) return;

                // Don't flip if clicking the CTA button
                if (e.target.closest('.card-cta')) return;

                // Close other cards
                document.querySelectorAll('.card-wrapper.flipped').forEach(c => {
                    if (c !== this) c.classList.remove('flipped');
                });

                // Toggle this card
                this.classList.toggle('flipped');
            });
        });

        // Close flipped cards when clicking outside
        document.addEventListener('click', function(e) {
            if (!isMobileOrTablet()) return;

            if (!e.target.closest('.card-wrapper')) {
                document.querySelectorAll('.card-wrapper.flipped').forEach(card => {
                    card.classList.remove('flipped');
                });
            }
        });

        // Reset flipped state on resize to desktop
        window.addEventListener('resize', function() {
            if (!isMobileOrTablet()) {
                document.querySelectorAll('.card-wrapper.flipped').forEach(card => {
                    card.classList.remove('flipped');
                });
            }
        });
    }

    // Run on DOM ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initFlipCards);
    } else {
        initFlipCards();
    }
})();
