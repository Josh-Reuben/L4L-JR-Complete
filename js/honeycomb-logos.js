/**
 * =============================================
 * HONEYCOMB LOGO ROTATION SYSTEM
 * =============================================
 * Rotates client/partner logos in hexagon slots
 * 
 * Location: js/honeycomb-logos.js
 * 
 * USAGE: Simply add/remove logo paths in the 
 * CLIENT_LOGOS array below. The system will
 * automatically handle rotation.
 * =============================================
 */

(function() {
    'use strict';

    // =============================================
    // CLIENT LOGOS CONFIGURATION
    // =============================================
    // Add your logo paths here - easy to add/remove!
    // Just add a new line with the path, or comment out
    // any logos you want to temporarily hide.
    
    const CLIENT_LOGOS = [
        
        // -------- CURRENT LOGOS --------
        'assets/logos/client/3t5jr6k.png',
        'assets/logos/client/dummyLogo.png',
        'assets/logos/client/gmul7.png',
        'assets/logos/client/rgy-1.png',
        'assets/logos/client/Untitled-1-1.png',
        'assets/logos/client/Untitled-6.png',
        'assets/logos/client/w4hnkku.png',
        
        // -------- ADD NEW LOGOS BELOW --------
        // 'assets/logos/client/new-school.png',
        // 'assets/logos/client/another-partner.png',
        // 'assets/logos/client/company-name.png',
        
    ];

    // =============================================
    // ROTATION SETTINGS
    // =============================================
    
    const ROTATION_INTERVAL = 3000;  // Time between rotations (ms) - 3 seconds
    const LOGOS_TO_ROTATE = 3;       // How many logos rotate at once
    const NUM_SLOTS = 18;            // Total hexagon slots (don't change)

    // Brand colors for placeholder fallbacks
    const BRAND_COLORS = ['#4965a4', '#96378a', '#c6d327', '#343364', '#2d4a6f'];

    // =============================================
    // HONEYCOMB LOGOS CLASS
    // =============================================

    class HoneycombLogos {
        constructor() {
            this.slots = document.querySelectorAll('.hex-item[data-slot]');
            this.currentLogos = new Map(); // Tracks which logo is in each slot
            this.availableLogos = [...Array(CLIENT_LOGOS.length).keys()];
            
            this.init();
        }

        init() {
            // Check if we have slots to work with
            if (this.slots.length === 0) {
                console.warn('HoneycombLogos: No hexagon slots found on page');
                return;
            }

            // Check if we have logos
            if (CLIENT_LOGOS.length === 0) {
                console.warn('HoneycombLogos: No logos configured in CLIENT_LOGOS array');
                return;
            }

            console.log(`HoneycombLogos: Initialized with ${CLIENT_LOGOS.length} logos across ${this.slots.length} slots`);

            // Populate all slots initially
            this.populateAllSlots();

            // Start the rotation interval
            setInterval(() => this.rotateRandomLogos(), ROTATION_INTERVAL);
        }

        /**
         * Fill all hexagon slots with logos on initial load
         */
        populateAllSlots() {
            // Shuffle logos for random initial display
            const shuffled = this.shuffleArray([...this.availableLogos]);
            
            this.slots.forEach((slot, index) => {
                // Cycle through logos if we have more slots than logos
                const logoIndex = shuffled[index % shuffled.length];
                this.setSlotLogo(slot, logoIndex, true);
                this.currentLogos.set(slot.dataset.slot, logoIndex);
            });
        }

        /**
         * Set a logo in a specific slot
         */
        setSlotLogo(slot, logoIndex, immediate = false) {
            const wrapper = slot.querySelector('.hex-logo-wrapper');
            if (!wrapper) return;

            const existingLogo = wrapper.querySelector('.hex-logo.active');

            // Create new logo element
            const newLogo = document.createElement('img');
            newLogo.src = CLIENT_LOGOS[logoIndex];
            newLogo.alt = 'Client Logo';
            newLogo.className = 'hex-logo';
            newLogo.draggable = false;

            // Fallback to placeholder if image fails to load
            newLogo.onerror = () => {
                newLogo.src = this.createPlaceholder(logoIndex);
            };

            wrapper.appendChild(newLogo);

            if (immediate) {
                // Show immediately (for initial load)
                newLogo.classList.add('active');
                if (existingLogo) existingLogo.remove();
            } else {
                // Animate the transition
                requestAnimationFrame(() => {
                    if (existingLogo) {
                        existingLogo.classList.remove('active');
                    }
                    newLogo.classList.add('active');
                    
                    // Clean up old logo after transition
                    setTimeout(() => {
                        if (existingLogo) existingLogo.remove();
                    }, 600);
                });
            }
        }

        /**
         * Rotate random logos at interval
         */
        rotateRandomLogos() {
            // Pick random slots to rotate
            const slotsArray = Array.from(this.slots);
            const slotsToRotate = this.shuffleArray(slotsArray).slice(0, LOGOS_TO_ROTATE);

            // Get logos not currently displayed (if possible)
            const currentlyUsed = new Set(this.currentLogos.values());
            const available = this.availableLogos.filter(i => !currentlyUsed.has(i));

            // If not enough unused logos, use full pool
            const logoPool = available.length >= LOGOS_TO_ROTATE 
                ? this.shuffleArray(available)
                : this.shuffleArray([...this.availableLogos]);

            // Rotate each selected slot
            slotsToRotate.forEach((slot, i) => {
                const newLogoIndex = logoPool[i % logoPool.length];
                const slotId = slot.dataset.slot;
                
                // Update tracking
                this.currentLogos.set(slotId, newLogoIndex);
                
                // Animate the change
                this.setSlotLogo(slot, newLogoIndex, false);
            });
        }

        /**
         * Fisher-Yates shuffle
         */
        shuffleArray(array) {
            const shuffled = [...array];
            for (let i = shuffled.length - 1; i > 0; i--) {
                const j = Math.floor(Math.random() * (i + 1));
                [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
            }
            return shuffled;
        }

        /**
         * Create SVG placeholder for missing logos
         */
        createPlaceholder(index) {
            const color = BRAND_COLORS[index % BRAND_COLORS.length];
            const num = (index + 1).toString().padStart(2, '0');
            
            const svg = `
                <svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="0 0 100 100">
                    <rect width="100" height="100" fill="${color}" opacity="0.12" rx="10"/>
                    <text x="50" y="45" text-anchor="middle" fill="${color}" font-family="Inter, sans-serif" font-size="12" font-weight="500" opacity="0.7">Logo</text>
                    <text x="50" y="62" text-anchor="middle" fill="${color}" font-family="Poppins, sans-serif" font-size="16" font-weight="700">${num}</text>
                </svg>
            `;
            
            return 'data:image/svg+xml,' + encodeURIComponent(svg);
        }
    }

    // =============================================
    // INITIALIZE ON DOM READY
    // =============================================
    
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => new HoneycombLogos());
    } else {
        new HoneycombLogos();
    }

})();
