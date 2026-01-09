/* ============================================
   MARKET SEGMENTS CAROUSEL - JavaScript
   Lead4Life - "Who We Serve" Section
   ============================================
   
   This carousel displays 7 market segments with:
   - Smooth infinite scrolling (no visible jumps)
   - Auto-play with pause on hover
   - Touch/swipe support for mobile
   - Keyboard navigation (arrow keys)
   - Dynamic color gradients per slide
   
   ============================================ */

(function() {
    'use strict';

    /* --------------------------------------------
       MARKET SEGMENTS DATA
       
       Each segment has:
       - id: Unique identifier (1-7)
       - label: Badge text shown on card
       - title: Main heading
       - description: Supporting text
       - image: Background image URL
       - gradientStart/End: Colors for UI elements
       - bgGradient: Background gradient for section
       -------------------------------------------- */
    const marketSegments = [
        {
            id: 1,
            label: "MARKET 01",
            title: "Individuals",
            description: "Personal growth and leadership development for those ready to transform their potential into purpose.",
            image: "assets/images/lead4life/segments/individuals/pexels-kampus-8380096.jpg",
            link: "segments/individuals.html",
            gradientStart: "#25343B", // Charcoal Blue
            gradientEnd: "#5FA59C",   // Muted Teal
            bgGradient: "radial-gradient(ellipse at 20% 20%, rgba(37, 52, 59, 0.28) 0%, transparent 55%), radial-gradient(ellipse at 80% 80%, rgba(95, 165, 156, 0.25) 0%, transparent 55%), radial-gradient(ellipse at 50% 50%, rgba(95, 165, 156, 0.08) 0%, transparent 70%)",
        },
        {
            id: 2,
            label: "MARKET 02",
            title: "Schools",
            description: "Student leadership programs from Grade 2-11, building tomorrow's leaders today.",
            image: "assets/images/lead4life/174539898_2923679391184290_1783802402311703738_n.jpg",
            link: "segments/schools.html",
            gradientStart: "#EC4E3D", // Coral Red
            gradientEnd: "#F8A91F",   // Golden Yellow
            bgGradient: "radial-gradient(ellipse at 15% 25%, rgba(236, 78, 61, 0.3) 0%, transparent 55%), radial-gradient(ellipse at 85% 75%, rgba(248, 169, 31, 0.28) 0%, transparent 55%), radial-gradient(ellipse at 50% 50%, rgba(248, 169, 31, 0.1) 0%, transparent 70%)",
        },
        {
            id: 3,
            label: "MARKET 03",
            title: "Young Adults",
            description: "Transition support and life skills for navigating the journey into adulthood with confidence.",
            image: "assets/images/lead4life/segments/young-adults/pexels-keira-burton-6147076.jpg",
            link: "segments/young-adults.html",
            gradientStart: "#EC6426", // Burnt Orange
            gradientEnd: "#F8A91F",   // Golden Yellow
            bgGradient: "radial-gradient(ellipse at 25% 15%, rgba(236, 100, 38, 0.32) 0%, transparent 55%), radial-gradient(ellipse at 75% 85%, rgba(248, 169, 31, 0.28) 0%, transparent 55%), radial-gradient(ellipse at 50% 50%, rgba(236, 100, 38, 0.1) 0%, transparent 70%)",
        },
        {
            id: 4,
            label: "MARKET 04",
            title: "Tertiary Students",
            description: "Campus leadership and development programs preparing graduates for real-world impact.",
            image: "assets/images/lead4life/segments/tertiary-students/pexels-rdne-6935992.jpg",
            link: "segments/tertiary-students.html",
            gradientStart: "#6478FF", // Iris Blue
            gradientEnd: "#DCEBFF",   // Alice Blue
            bgGradient: "radial-gradient(ellipse at 20% 30%, rgba(100, 120, 255, 0.3) 0%, transparent 55%), radial-gradient(ellipse at 80% 70%, rgba(220, 235, 255, 0.4) 0%, transparent 55%), radial-gradient(ellipse at 50% 50%, rgba(100, 120, 255, 0.12) 0%, transparent 70%)",
        },
        {
            id: 5,
            label: "MARKET 05",
            title: "Entrepreneurs & SMEs",
            description: "Business growth and leadership strategies for visionaries building something meaningful.",
            image: "assets/images/lead4life/segments/entrepreneurs-smes/pexels-keira-burton-6147076.jpg",
            link: "segments/entrepreneurs-smes.html",
            gradientStart: "#632713", // Dark Chestnut
            gradientEnd: "#EC6426",   // Burnt Orange
            bgGradient: "radial-gradient(ellipse at 15% 20%, rgba(99, 39, 19, 0.25) 0%, transparent 55%), radial-gradient(ellipse at 85% 80%, rgba(236, 100, 38, 0.3) 0%, transparent 55%), radial-gradient(ellipse at 50% 50%, rgba(236, 100, 38, 0.1) 0%, transparent 70%)",
        },
        {
            id: 6,
            label: "MARKET 06",
            title: "Corporates",
            description: "Team development and culture transformation for organizations that lead with excellence.",
            image: "assets/images/lead4life/segments/corporates/Business-Road-Accident-Fund-12.jpg",
            link: "segments/corporates.html",
            gradientStart: "#25343B", // Charcoal Blue
            gradientEnd: "#37500F",   // Dark Olive
            bgGradient: "radial-gradient(ellipse at 25% 25%, rgba(37, 52, 59, 0.28) 0%, transparent 55%), radial-gradient(ellipse at 75% 75%, rgba(55, 80, 15, 0.22) 0%, transparent 55%), radial-gradient(ellipse at 50% 50%, rgba(55, 80, 15, 0.08) 0%, transparent 70%)",
        },
        {
            id: 7,
            label: "MARKET 07",
            title: "NPOs & Churches",
            description: "Community impact and leadership development for organizations serving a greater purpose.",
            image: "assets/images/lead4life/485759549_4018824971669721_8377591903283124410_n.jpg",
            link: "segments/npos-churches.html",
            gradientStart: "#5FA59C", // Muted Teal
            gradientEnd: "#C8F05A",   // Lime Green
            bgGradient: "radial-gradient(ellipse at 15% 25%, rgba(95, 165, 156, 0.3) 0%, transparent 55%), radial-gradient(ellipse at 85% 75%, rgba(200, 240, 90, 0.28) 0%, transparent 55%), radial-gradient(ellipse at 50% 50%, rgba(200, 240, 90, 0.1) 0%, transparent 70%)",
        },
    ];


    /* --------------------------------------------
       CAROUSEL CONFIGURATION
       
       Track Structure:
       [7-clone, 1,2,3,4,5,6,7, 1,2,3,4,5,6,7, 1-clone]
          0      1,2,3,4,5,6,7  8,9,10,11,12,13,14  15
                 Set A          Set B (active set)
       
       We use two full sets plus clones at edges to
       ensure smooth infinite scrolling in both 
       directions. We start in Set B (index 8).
       -------------------------------------------- */
    const TOTAL_SEGMENTS = 7;
    const TOTAL_CARDS = 16;          // Clone + Set A + Set B + Clone
    const AUTOPLAY_INTERVAL = 7000;  // 7 seconds between slides
    const TRANSITION_DURATION = 900; // 0.9 seconds for slide animation

    
    /* --------------------------------------------
       STATE VARIABLES
       -------------------------------------------- */
    let currentIndex = 8;            // Start at Set B's first card (shows "Individuals")
    let isTransitioning = false;     // Prevents multiple simultaneous transitions
    let autoplayTimer = null;        // Reference to autoplay interval


    /* --------------------------------------------
       DOM ELEMENT REFERENCES
       -------------------------------------------- */
    let track, gradientOverlay, dotsContainer, pillsContainer;
    let currentIndexEl, progressFill, carouselContainer;
    let prevBtn, nextBtn;


    /* --------------------------------------------
       INITIALIZATION
       -------------------------------------------- */
    function init() {
        // Cache DOM elements
        track = document.getElementById('marketCarouselTrack');
        gradientOverlay = document.getElementById('marketGradientOverlay');
        dotsContainer = document.getElementById('marketCarouselDots');
        pillsContainer = document.getElementById('marketCarouselPills');
        currentIndexEl = document.getElementById('marketCarouselCurrent');
        progressFill = document.getElementById('marketCarouselProgressFill');
        carouselContainer = document.getElementById('marketCarouselContainer');
        prevBtn = document.getElementById('marketCarouselPrev');
        nextBtn = document.getElementById('marketCarouselNext');

        // Build the carousel
        generateCards();
        generateDots();
        generatePills();

        // Set initial position (no animation)
        positionTrack(false);
        updateUI();

        // Attach event listeners
        attachEventListeners();

        // Start autoplay after a small delay
        setTimeout(startAutoplay, 500);
    }


    /* --------------------------------------------
       CARD GENERATION
       
       Creates the card HTML structure:
       - Clone of segment 7 at index 0
       - Set A (segments 1-7) at indices 1-7
       - Set B (segments 1-7) at indices 8-14
       - Clone of segment 1 at index 15
       -------------------------------------------- */
    function generateCards() {
        let cardsHTML = '';
        
        // Clone of last segment at the beginning (for backward infinite scroll)
        cardsHTML += createCardHTML(marketSegments[6], 0);
        
        // Set A: indices 1-7
        marketSegments.forEach((segment, i) => {
            cardsHTML += createCardHTML(segment, i + 1);
        });
        
        // Set B: indices 8-14 (this is our "active" set)
        marketSegments.forEach((segment, i) => {
            cardsHTML += createCardHTML(segment, i + 8);
        });
        
        // Clone of first segment at the end (for forward infinite scroll)
        cardsHTML += createCardHTML(marketSegments[0], 15);

        track.innerHTML = cardsHTML;
    }

    /**
     * Creates HTML for a single card
     * @param {Object} segment - The segment data object
     * @param {number} dataIndex - The index position in the track
     * @returns {string} HTML string for the card
     */
    function createCardHTML(segment, dataIndex) {
        return `
            <div class="market-carousel-card"
                 style="background-image: url('${segment.image}');"
                 data-index="${dataIndex}"
                 data-segment-id="${segment.id}">
                <div class="market-carousel-card-content">
                    <div class="market-carousel-card-badge">${segment.label}</div>
                    <div class="market-carousel-card-main">
                        <h3 class="market-carousel-card-title">${segment.title}</h3>
                        <p class="market-carousel-card-description">${segment.description}</p>
                    </div>
                    <div class="market-carousel-card-footer">
                        <a href="${segment.link}" class="market-carousel-explore-btn">
                            EXPLORE MORE
                            <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3"/>
                            </svg>
                        </a>
                    </div>
                </div>
            </div>
        `;
    }


    /* --------------------------------------------
       PAGINATION DOTS GENERATION
       -------------------------------------------- */
    function generateDots() {
        let dotsHTML = '';
        marketSegments.forEach((segment, index) => {
            dotsHTML += `
                <button class="market-carousel-dot" 
                        data-index="${index}"
                        style="--dot-color-start: ${segment.gradientStart}; --dot-color-end: ${segment.gradientEnd};"
                        aria-label="Go to slide ${index + 1}">
                </button>
            `;
        });
        dotsContainer.innerHTML = dotsHTML;
    }


    /* --------------------------------------------
       NAVIGATION PILLS GENERATION
       -------------------------------------------- */
    function generatePills() {
        let pillsHTML = '';
        marketSegments.forEach((segment, index) => {
            pillsHTML += `
                <button class="market-carousel-pill"
                        data-index="${index}"
                        style="--pill-color-start: ${segment.gradientStart}; --pill-color-end: ${segment.gradientEnd};">
                    ${segment.title}
                </button>
            `;
        });
        pillsContainer.innerHTML = pillsHTML;
    }


    /* --------------------------------------------
       POSITIONING & LAYOUT CALCULATIONS
       -------------------------------------------- */
    
    /**
     * Calculates the width of a single card based on screen size
     * @returns {number} Card width in pixels
     */
    function getCardWidth() {
        const screenWidth = window.innerWidth;
        if (screenWidth >= 1200) return screenWidth * 0.38;
        if (screenWidth >= 992) return screenWidth * 0.36;
        if (screenWidth >= 768) return screenWidth * 0.35;
        return screenWidth; // Full width on mobile
    }

    /**
     * Calculates the offset needed to center the active card
     * @returns {number} Center offset in pixels
     */
    function getCenterOffset() {
        const screenWidth = window.innerWidth;
        if (screenWidth >= 1200) return screenWidth / 2 - (screenWidth * 0.29);
        if (screenWidth >= 992) return screenWidth / 2 - (screenWidth * 0.28);
        if (screenWidth >= 768) return screenWidth / 2 - (screenWidth * 0.27);
        return screenWidth / 2 - (screenWidth * 0.5);
    }

    /**
     * Positions the track to show the current card
     * @param {boolean} animated - Whether to animate the transition
     */
    function positionTrack(animated = true) {
        const allCards = track.querySelectorAll('.market-carousel-card');
        
        // Toggle transition
        if (!animated) {
            track.classList.add('no-transition');
        } else {
            track.classList.remove('no-transition');
        }

        // Calculate and apply transform
        const cardWidth = getCardWidth();
        const centerOffset = getCenterOffset();
        const translateX = centerOffset - (currentIndex * cardWidth);
        track.style.transform = `translateX(${translateX}px)`;

        // Update active states on cards
        allCards.forEach((card, idx) => {
            card.classList.toggle('active', idx === currentIndex);
        });

        // Force reflow if not animated (ensures instant jump)
        if (!animated) {
            track.offsetHeight;
        }

        updateUI();
    }


    /* --------------------------------------------
       INDEX CALCULATIONS
       -------------------------------------------- */
    
    /**
     * Converts the current track index to the visual segment index (0-6)
     * @returns {number} Segment index (0-6)
     */
    function getVisualSegmentIndex() {
        // Handle edge clones
        if (currentIndex === 0) return 6;  // Clone of segment 7
        if (currentIndex === 15) return 0; // Clone of segment 1
        // Normal calculation for Sets A and B
        return (currentIndex - 1) % TOTAL_SEGMENTS;
    }


    /* --------------------------------------------
       UI UPDATES
       
       Updates all UI elements to reflect the
       current active segment:
       - Pagination dots
       - Navigation pills
       - Progress counter
       - Background gradient
       -------------------------------------------- */
    function updateUI() {
        const segmentIndex = getVisualSegmentIndex();
        const segment = marketSegments[segmentIndex];

        // Update pagination dots
        const dots = dotsContainer.querySelectorAll('.market-carousel-dot');
        dots.forEach((dot, i) => {
            dot.classList.toggle('active', i === segmentIndex);
        });

        // Update navigation pills
        const pills = pillsContainer.querySelectorAll('.market-carousel-pill');
        pills.forEach((pill, i) => {
            pill.classList.toggle('active', i === segmentIndex);
        });

        // Update progress counter number
        currentIndexEl.textContent = String(segmentIndex + 1).padStart(2, '0');
        currentIndexEl.style.setProperty('--counter-color-start', segment.gradientStart);
        currentIndexEl.style.setProperty('--counter-color-end', segment.gradientEnd);

        // Update progress bar fill
        const progress = ((segmentIndex + 1) / TOTAL_SEGMENTS) * 100;
        progressFill.style.width = `${progress}%`;
        progressFill.style.background = `linear-gradient(90deg, ${segment.gradientStart}, ${segment.gradientEnd})`;

        // Update section background gradient
        gradientOverlay.style.background = segment.bgGradient;
    }


    /* --------------------------------------------
       NAVIGATION FUNCTIONS
       -------------------------------------------- */
    
    /**
     * Moves the carousel by one slide in the specified direction
     * @param {number} direction - 1 for forward, -1 for backward
     */
    function moveCarousel(direction) {
        if (isTransitioning) return;
        isTransitioning = true;

        const nextIndex = currentIndex + direction;

        // --- FORWARD: Going past Set B's "7" (index 14) ---
        // Animate to clone (index 15), then silently jump back to Set B's "1" (index 8)
        if (nextIndex > 14) {
            currentIndex = 15;
            positionTrack(true);
            
            setTimeout(() => {
                currentIndex = 8;
                positionTrack(false);
                setTimeout(() => { isTransitioning = false; }, 50);
            }, TRANSITION_DURATION);
            return;
        }

        // --- BACKWARD: Going before Set B's "1" (index 8) ---
        // Animate to Set A's "7" (index 7), then silently jump to Set B's "7" (index 14)
        if (nextIndex < 8 && currentIndex === 8) {
            currentIndex = 7;
            positionTrack(true);
            
            setTimeout(() => {
                currentIndex = 14;
                positionTrack(false);
                setTimeout(() => { isTransitioning = false; }, 50);
            }, TRANSITION_DURATION);
            return;
        }

        // --- NORMAL: Movement within Set B (8-14) ---
        currentIndex = nextIndex;
        positionTrack(true);
        setTimeout(() => { isTransitioning = false; }, TRANSITION_DURATION);
    }

    /**
     * Jumps directly to a specific segment
     * @param {number} segmentIndex - Target segment index (0-6)
     */
    function goToSlide(segmentIndex) {
        if (isTransitioning) return;
        
        const currentSegment = getVisualSegmentIndex();
        if (segmentIndex === currentSegment) return;
        
        isTransitioning = true;
        
        // Always navigate within Set B (indices 8-14)
        currentIndex = segmentIndex + 8;
        positionTrack(true);
        setTimeout(() => { isTransitioning = false; }, TRANSITION_DURATION);
    }


    /* --------------------------------------------
       AUTOPLAY FUNCTIONS
       -------------------------------------------- */
    
    function startAutoplay() {
        stopAutoplay(); // Clear any existing timer
        autoplayTimer = setInterval(() => {
            moveCarousel(1);
        }, AUTOPLAY_INTERVAL);
    }

    function stopAutoplay() {
        if (autoplayTimer) {
            clearInterval(autoplayTimer);
            autoplayTimer = null;
        }
    }


    /* --------------------------------------------
       EVENT LISTENERS
       -------------------------------------------- */
    function attachEventListeners() {
        // Navigation buttons
        prevBtn.addEventListener('click', () => moveCarousel(-1));
        nextBtn.addEventListener('click', () => moveCarousel(1));

        // Pagination dots
        dotsContainer.addEventListener('click', (e) => {
            const dot = e.target.closest('.market-carousel-dot');
            if (dot) {
                const index = parseInt(dot.dataset.index, 10);
                goToSlide(index);
            }
        });

        // Navigation pills
        pillsContainer.addEventListener('click', (e) => {
            const pill = e.target.closest('.market-carousel-pill');
            if (pill) {
                const index = parseInt(pill.dataset.index, 10);
                goToSlide(index);
            }
        });

        // Pause autoplay on hover
        carouselContainer.addEventListener('mouseenter', stopAutoplay);
        carouselContainer.addEventListener('mouseleave', startAutoplay);

        // Touch/swipe support
        let touchStartX = 0;
        let touchStartY = 0;

        track.addEventListener('touchstart', (e) => {
            touchStartX = e.touches[0].clientX;
            touchStartY = e.touches[0].clientY;
            stopAutoplay();
        }, { passive: true });

        track.addEventListener('touchend', (e) => {
            const touchEndX = e.changedTouches[0].clientX;
            const diff = touchStartX - touchEndX;
            
            // Swipe threshold: 50px minimum
            if (Math.abs(diff) > 50) {
                moveCarousel(diff > 0 ? 1 : -1);
            }
            startAutoplay();
        });

        // Mouse drag support
        let mouseStartX = 0;
        let isDragging = false;

        track.addEventListener('mousedown', (e) => {
            mouseStartX = e.clientX;
            isDragging = true;
            track.style.cursor = 'grabbing';
            stopAutoplay();
        });

        track.addEventListener('mouseup', (e) => {
            if (!isDragging) return;
            
            const diff = mouseStartX - e.clientX;
            if (Math.abs(diff) > 50) {
                moveCarousel(diff > 0 ? 1 : -1);
            }
            
            isDragging = false;
            track.style.cursor = 'grab';
            startAutoplay();
        });

        track.addEventListener('mouseleave', () => {
            isDragging = false;
            track.style.cursor = 'grab';
        });

        // Keyboard navigation
        document.addEventListener('keydown', (e) => {
            // Only respond if carousel is in viewport (optional enhancement)
            if (e.key === 'ArrowLeft') moveCarousel(-1);
            if (e.key === 'ArrowRight') moveCarousel(1);
        });

        // Handle window resize
        let resizeTimer;
        window.addEventListener('resize', () => {
            clearTimeout(resizeTimer);
            resizeTimer = setTimeout(() => {
                positionTrack(false);
            }, 100);
        });
    }


    /* --------------------------------------------
       INITIALIZE ON DOM READY
       -------------------------------------------- */
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }

})();
