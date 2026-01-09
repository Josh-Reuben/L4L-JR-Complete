/* ============================================
   LEAD4LIFE - PROGRAMS SECTION
   Namespace: l4l-programs-
   Version: 1.0
   ============================================ */

(function() {
    'use strict';

    function initL4LProgramsSection() {
        const section = document.querySelector('.l4l-programs-section');
        if (!section) return;

        const cards = section.querySelectorAll('.l4l-programs-card');
        if (!cards.length) return;

        const cardsContainer = section.querySelector('.l4l-programs-cards');
        let hoverTimeout;

        // Hover to expand
        cards.forEach(card => {
            card.addEventListener('mouseenter', function() {
                clearTimeout(hoverTimeout);
                cards.forEach(c => c.classList.remove('active'));
                this.classList.add('active');
                updateAriaStates();
            });
        });

        // Optional: Reset to first card when mouse leaves container (or remove this for sticky hover)
        if (cardsContainer) {
            cardsContainer.addEventListener('mouseleave', function() {
                // Uncomment the lines below if you want cards to reset when mouse leaves
                // hoverTimeout = setTimeout(() => {
                //     cards.forEach(c => c.classList.remove('active'));
                //     if (cards.length > 0) {
                //         cards[0].classList.add('active');
                //     }
                //     updateAriaStates();
                // }, 300);
            });
        }

        // Click to expand (keeping for accessibility and mobile)
        cards.forEach(card => {
            card.addEventListener('click', function() {
                clearTimeout(hoverTimeout);
                cards.forEach(c => c.classList.remove('active'));
                this.classList.add('active');
                updateAriaStates();
            });
        });

        // Keyboard navigation (accessibility)
        cards.forEach((card, index) => {
            card.setAttribute('tabindex', '0');
            card.setAttribute('role', 'button');
            
            card.addEventListener('keydown', function(e) {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    this.click();
                }
                
                // Arrow key navigation
                if (e.key === 'ArrowRight' && index < cards.length - 1) {
                    cards[index + 1].focus();
                }
                if (e.key === 'ArrowLeft' && index > 0) {
                    cards[index - 1].focus();
                }
            });
        });

        // Update ARIA states
        function updateAriaStates() {
            cards.forEach(card => {
                const isActive = card.classList.contains('active');
                card.setAttribute('aria-expanded', isActive ? 'true' : 'false');
            });
        }

        // Initial ARIA setup
        updateAriaStates();
    }

    // Initialize when DOM is ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initL4LProgramsSection);
    } else {
        initL4LProgramsSection();
    }

})();
