// ===============================================
// CLIENTS PAGE - HERO ANIMATION & LOGO ROTATION
// ===============================================

document.addEventListener('DOMContentLoaded', function() {
    
    // ===============================================
    // HERO AUTO-SHRINK ANIMATION
    // ===============================================
    
    const clientsHero = document.getElementById('clientsHero');
    const navbar = document.getElementById('navbar');

    if (!clientsHero) return;

    // Auto-shrink hero after 4 seconds
    setTimeout(() => {
        clientsHero.classList.add('scrolled');
        if (navbar) {
            navbar.classList.remove('transparent');
            navbar.classList.add('scrolled');
        }
    }, 4000);

    // Scroll handler for hero animation
    let ticking = false;

    function handleScroll() {
        const scrollPosition = window.scrollY;

        // Add 'scrolled' class when user scrolls past 50px
        if (scrollPosition > 50) {
            clientsHero.classList.add('scrolled');
        } else {
            clientsHero.classList.remove('scrolled');
        }

        // Update navbar based on scroll
        if (navbar) {
            if (scrollPosition > 50) {
                navbar.classList.remove('transparent');
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.add('transparent');
                navbar.classList.remove('scrolled');
            }
        }

        ticking = false;
    }

    // Throttle scroll events for better performance
    window.addEventListener('scroll', function() {
        if (!ticking) {
            window.requestAnimationFrame(handleScroll);
            ticking = true;
        }
    });

    // Initial check on page load
    handleScroll();

    // ===============================================
    // ROTATING LOGO SHOWCASE
    // ===============================================

    // Client logo data - organized by category
    const clientLogos = {
        schools: [
            { name: 'St. Johns College', text: 'St. Johns' },
            { name: 'Roedean School', text: 'Roedean' },
            { name: 'Bishops Diocesan College', text: 'Bishops' },
            { name: 'Kingsmead College', text: 'Kingsmead' },
            { name: 'St. Marys DSG', text: "St. Mary's" },
            { name: 'Hilton College', text: 'Hilton' },
        ],
        corporate: [
            { name: 'Deloitte', text: 'Deloitte' },
            { name: 'PwC', text: 'PwC' },
            { name: 'Standard Bank', text: 'Standard Bank' },
            { name: 'Nedbank', text: 'Nedbank' },
            { name: 'Vodacom', text: 'Vodacom' },
            { name: 'MTN', text: 'MTN' },
        ],
        npo: [
            { name: 'Nelson Mandela Foundation', text: 'Mandela Found.' },
            { name: 'CIDA City Campus', text: 'CIDA' },
            { name: 'Breadline Africa', text: 'Breadline Africa' },
            { name: 'Heartlines', text: 'Heartlines' },
            { name: 'Afrika Tikkun', text: 'Afrika Tikkun' },
            { name: 'Ubuntu Education Fund', text: 'Ubuntu Fund' },
        ],
        government: [
            { name: 'Department of Education', text: 'Dept. Education' },
            { name: 'Western Cape Government', text: 'WC Govt' },
            { name: 'Gauteng Province', text: 'Gauteng Prov.' },
            { name: 'KZN Provincial Government', text: 'KZN Govt' },
            { name: 'City of Cape Town', text: 'Cape Town' },
            { name: 'City of Johannesburg', text: 'Johannesburg' },
        ],
        universities: [
            { name: 'University of Cape Town', text: 'UCT' },
            { name: 'Stellenbosch University', text: 'Stellenbosch' },
            { name: 'University of Witwatersrand', text: 'Wits' },
            { name: 'Rhodes University', text: 'Rhodes' },
            { name: 'University of Pretoria', text: 'UP' },
            { name: 'UNISA', text: 'UNISA' },
        ],
        other: [
            { name: 'South African Rugby Union', text: 'SA Rugby' },
            { name: 'Cricket South Africa', text: 'Cricket SA' },
            { name: 'Sanlam', text: 'Sanlam' },
            { name: 'Discovery', text: 'Discovery' },
            { name: 'Woolworths', text: 'Woolworths' },
            { name: 'Pick n Pay', text: 'Pick n Pay' },
        ]
    };

    // Flatten all logos into a single array
    const allLogos = [
        ...clientLogos.schools,
        ...clientLogos.corporate,
        ...clientLogos.npo,
        ...clientLogos.government,
        ...clientLogos.universities,
        ...clientLogos.other
    ];

    // Shuffle array function
    function shuffleArray(array) {
        const newArray = [...array];
        for (let i = newArray.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
        }
        return newArray;
    }

    // Create shuffled logo pools for each slot
    const logoSlots = document.querySelectorAll('.logo-slot');
    const slotLogoPools = [];

    logoSlots.forEach((slot, index) => {
        // Create a unique shuffled pool for each slot
        const shuffledLogos = shuffleArray(allLogos);
        slotLogoPools[index] = {
            logos: shuffledLogos,
            currentIndex: 0
        };
    });

    // Create logo element (using text placeholder)
    function createLogoElement(logoData) {
        const logoEl = document.createElement('div');
        logoEl.className = 'client-logo';
        logoEl.style.cssText = `
            font-size: 0.9rem;
            font-weight: 600;
            color: var(--primary-navy);
            text-align: center;
            display: flex;
            align-items: center;
            justify-content: center;
            padding: 10px;
            line-height: 1.2;
        `;
        logoEl.textContent = logoData.text;
        logoEl.setAttribute('data-client', logoData.name);
        return logoEl;
    }

    // Initialize each slot with first logo
    logoSlots.forEach((slot, slotIndex) => {
        const pool = slotLogoPools[slotIndex];
        const firstLogo = createLogoElement(pool.logos[0]);
        slot.appendChild(firstLogo);
        
        // Show first logo after a brief delay
        setTimeout(() => {
            firstLogo.classList.add('active');
        }, 100 * slotIndex);
    });

    // Rotate logos function
    function rotateLogos() {
        logoSlots.forEach((slot, slotIndex) => {
            const pool = slotLogoPools[slotIndex];
            const currentLogo = slot.querySelector('.client-logo.active');
            
            if (currentLogo) {
                // Fade out current logo
                currentLogo.classList.remove('active');
                
                setTimeout(() => {
                    // Remove old logo
                    currentLogo.remove();
                    
                    // Get next logo in sequence
                    pool.currentIndex = (pool.currentIndex + 1) % pool.logos.length;
                    const nextLogoData = pool.logos[pool.currentIndex];
                    
                    // Create and add new logo
                    const nextLogo = createLogoElement(nextLogoData);
                    slot.appendChild(nextLogo);
                    
                    // Fade in new logo
                    setTimeout(() => {
                        nextLogo.classList.add('active');
                    }, 50);
                }, 600); // Wait for fade out
            }
        });
    }

    // Start rotation - every 3 seconds
    setInterval(rotateLogos, 3000);

    // ===============================================
    // ANIMATED STATS COUNTER (when visible)
    // ===============================================

    const observerOptions = {
        threshold: 0.5,
        rootMargin: '0px'
    };

    function animateCounter(element, target, duration = 2000) {
        const start = 0;
        const increment = target / (duration / 16);
        let current = start;

        const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
                element.textContent = formatNumber(target);
                clearInterval(timer);
            } else {
                element.textContent = formatNumber(Math.floor(current));
            }
        }, 16);
    }

    function formatNumber(num) {
        if (num >= 1000) {
            return (num / 1000).toFixed(0) + 'K+';
        }
        return num + '+';
    }

    const statsObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const statNumbers = entry.target.querySelectorAll('.stat-number');
                statNumbers.forEach(stat => {
                    const text = stat.textContent;
                    let target = parseInt(text.replace(/\D/g, ''));
                    
                    if (text.includes('K')) {
                        target = target * 1000;
                    }
                    
                    animateCounter(stat, target);
                });
                
                statsObserver.unobserve(entry.target);
            }
        });
    }, observerOptions);

    const heroStats = document.querySelector('.hero-stats');
    if (heroStats) {
        statsObserver.observe(heroStats);
    }

    // ===============================================
    // CATEGORY CARDS ENTRANCE ANIMATION
    // ===============================================

    const categoryCards = document.querySelectorAll('.category-card');
    
    const cardsObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.style.opacity = '0';
                    entry.target.style.transform = 'translateY(30px)';
                    entry.target.style.transition = 'all 0.6s ease';
                    
                    setTimeout(() => {
                        entry.target.style.opacity = '1';
                        entry.target.style.transform = 'translateY(0)';
                    }, 50);
                }, index * 100);
                
                cardsObserver.unobserve(entry.target);
            }
        });
    }, observerOptions);

    categoryCards.forEach(card => {
        cardsObserver.observe(card);
    });

    console.log('✅ Clients page initialized successfully');
    console.log(`📊 Loaded ${allLogos.length} client logos across ${logoSlots.length} slots`);
});