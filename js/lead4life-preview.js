/* ===============================================
   LEAD4LIFE PREVIEW SECTION - JAVASCRIPT
   
   USAGE: Include this file before </body>
   <script src="lead4life-preview.js"></script>
   =============================================== */

/* ===============================================
   CONFIGURATION - Edit timing here
   =============================================== */
const CONFIG = {
    carouselInterval: 5000,  // 5 seconds between rotations
    stagger: {
        mainImage: 0,
        secondaryImage1: 500,
        secondaryImage2: 1000,
        secondaryImage3: 1500,
        badge: 2000
    }
};

/* ===============================================
   BADGE MESSAGES - Edit messages here
   =============================================== */
const BADGE_MESSAGES = [
    { title: '20+ Years', text: 'Transforming leaders' },
    { title: '180,000+', text: 'Students impacted' },
    { title: '500+', text: 'Programs delivered' }
];

/* ===============================================
   DOM ELEMENTS
   =============================================== */
const elements = {
    section: document.querySelector('.lead4life-preview'),
    decorations: document.querySelectorAll('.preview-decoration'),
    eyebrow: document.querySelector('.preview-eyebrow'),
    title: document.querySelector('.preview-title'),
    subtitle: document.querySelector('.preview-subtitle'),
    description: document.querySelector('.preview-description'),
    features: document.querySelectorAll('.preview-feature'),
    cta: document.querySelector('.preview-cta'),
    accentLine: document.querySelector('.preview-accent-line'),
    mainImage: document.querySelector('.preview-image-main'),
    secondaryImage1: document.querySelector('.preview-image-secondary--1'),
    secondaryImage2: document.querySelector('.preview-image-secondary--2'),
    secondaryImage3: document.querySelector('.preview-image-secondary--3'),
    badge: document.querySelector('.preview-badge'),
    badgeTitle: document.querySelector('.preview-badge-title'),
    badgeText: document.querySelector('.preview-badge-text'),
    mainImages: document.querySelectorAll('.preview-image-main .carousel-image'),
    secondary1Images: document.querySelectorAll('.preview-image-secondary--1 .carousel-image'),
    secondary2Images: document.querySelectorAll('.preview-image-secondary--2 .carousel-image'),
    secondary3Images: document.querySelectorAll('.preview-image-secondary--3 .carousel-image')
};

let currentIndex = 0;
let carouselInterval = null;

/* ===============================================
   SCROLL ANIMATION
   =============================================== */
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            triggerAnimations();
            observer.unobserve(entry.target);
        }
    });
}, { threshold: 0.2, rootMargin: '-50px' });

if (elements.section) {
    observer.observe(elements.section);
}

function triggerAnimations() {
    elements.decorations.forEach(el => el.classList.add('visible'));

    setTimeout(() => elements.eyebrow?.classList.add('animate'), 100);
    setTimeout(() => elements.title?.classList.add('animate'), 200);
    setTimeout(() => elements.subtitle?.classList.add('animate'), 350);
    setTimeout(() => elements.description?.classList.add('animate'), 500);

    elements.features.forEach((feature, i) => {
        setTimeout(() => feature.classList.add('animate'), 650 + (i * 100));
    });

    setTimeout(() => elements.cta?.classList.add('animate'), 1100);

    setTimeout(() => elements.accentLine?.classList.add('animate'), 300);
    setTimeout(() => elements.mainImage?.classList.add('animate'), 400);
    setTimeout(() => elements.secondaryImage1?.classList.add('animate'), 650);
    setTimeout(() => elements.secondaryImage2?.classList.add('animate'), 850);
    setTimeout(() => elements.secondaryImage3?.classList.add('animate'), 1050);
    
    setTimeout(() => {
        elements.badge?.classList.add('animate');
        setTimeout(startCarousel, 2000);
    }, 1200);
}

/* ===============================================
   CAROUSEL
   =============================================== */
function startCarousel() {
    if (elements.mainImages.length < 2) return;
    carouselInterval = setInterval(rotateAll, CONFIG.carouselInterval);
}

function rotateAll() {
    const nextIndex = (currentIndex + 1) % elements.mainImages.length;

    setTimeout(() => changeImages(elements.mainImages, currentIndex, nextIndex), CONFIG.stagger.mainImage);
    setTimeout(() => changeImages(elements.secondary1Images, currentIndex, nextIndex), CONFIG.stagger.secondaryImage1);
    setTimeout(() => changeImages(elements.secondary2Images, currentIndex, nextIndex), CONFIG.stagger.secondaryImage2);
    setTimeout(() => changeImages(elements.secondary3Images, currentIndex, nextIndex), CONFIG.stagger.secondaryImage3);
    setTimeout(() => rotateBadge(nextIndex), CONFIG.stagger.badge);

    currentIndex = nextIndex;
}

function changeImages(images, fromIndex, toIndex) {
    if (!images || images.length < 2) return;
    images[fromIndex]?.classList.remove('active');
    images[toIndex]?.classList.add('active');
}

function rotateBadge(index) {
    if (!elements.badgeTitle || !elements.badgeText) return;
    
    const message = BADGE_MESSAGES[index % BADGE_MESSAGES.length];

    elements.badgeTitle.classList.add('fade-out');
    elements.badgeText.classList.add('fade-out');

    setTimeout(() => {
        elements.badgeTitle.textContent = message.title;
        elements.badgeText.textContent = message.text;
        elements.badgeTitle.classList.remove('fade-out');
        elements.badgeText.classList.remove('fade-out');
    }, 400);
}

/* ===============================================
   PARALLAX (Optional)
   =============================================== */
let ticking = false;
window.addEventListener('scroll', () => {
    if (!ticking) {
        requestAnimationFrame(() => {
            const scrolled = window.pageYOffset;
            const sectionTop = elements.section?.offsetTop || 0;
            const sectionHeight = elements.section?.offsetHeight || 0;
            const viewportHeight = window.innerHeight;

            if (scrolled + viewportHeight > sectionTop && scrolled < sectionTop + sectionHeight) {
                const progress = (scrolled - sectionTop + viewportHeight) / (sectionHeight + viewportHeight);
                
                const dec1 = document.querySelector('.preview-decoration--1');
                const dec2 = document.querySelector('.preview-decoration--2');
                
                if (dec1) dec1.style.transform = `translateY(${progress * 30}px)`;
                if (dec2) dec2.style.transform = `translateY(${progress * -20}px)`;
            }
            ticking = false;
        });
        ticking = true;
    }
});
