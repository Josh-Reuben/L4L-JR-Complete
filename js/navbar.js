/**
 * Navbar Scroll Animation
 * Transforms navbar to pill shape on scroll
 */

document.addEventListener('DOMContentLoaded', function() {
    const navbar = document.getElementById('navbar');
    const navbarToggle = document.getElementById('navbarToggle');

    // Scroll event listener for navbar transformation
    const scrollThreshold = 50;

    function handleNavbarScroll() {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;

        if (scrollTop > scrollThreshold) {
            navbar.classList.add('scrolled');
            navbar.classList.remove('transparent');
        } else {
            navbar.classList.remove('scrolled');
            navbar.classList.add('transparent');
        }
    }

    // Only apply scroll animation if navbar has 'transparent' class initially
    if (navbar.classList.contains('transparent')) {
        window.addEventListener('scroll', handleNavbarScroll, { passive: true });
    }

    // Mobile menu toggle
    const mobileMenu = document.getElementById('mobileMenu');
    const mobileMenuBackdrop = document.getElementById('mobileMenuBackdrop');
    const mobileMenuClose = document.getElementById('mobileMenuClose');

    function toggleMobileMenu() {
        // Hamburger stays as hamburger - no transformation
        mobileMenu.classList.toggle('show');
        mobileMenuBackdrop.classList.toggle('show');
        // Allow scrolling - users can scroll the page with menu open
    }

    function closeMobileMenu() {
        // Just close the overlay, hamburger stays unchanged
        mobileMenu.classList.remove('show');
        mobileMenuBackdrop.classList.remove('show');
    }

    if (navbarToggle && mobileMenu) {
        // Toggle button click
        navbarToggle.addEventListener('click', toggleMobileMenu);

        // Close button click
        if (mobileMenuClose) {
            mobileMenuClose.addEventListener('click', closeMobileMenu);
        }

        // Backdrop click
        mobileMenuBackdrop.addEventListener('click', closeMobileMenu);

        // Close mobile menu when clicking on a link
        const mobileNavLinks = mobileMenu.querySelectorAll('.mobile-nav-link, .btn-mobile-cta');
        mobileNavLinks.forEach(link => {
            link.addEventListener('click', closeMobileMenu);
        });
    }

    // Smooth scroll for hero scroll indicator
    const scrollIndicator = document.querySelector('.hero-scroll-indicator');
    if (scrollIndicator) {
        scrollIndicator.addEventListener('click', function() {
            const nextSection = document.querySelector('.section-about');
            if (nextSection) {
                nextSection.scrollIntoView({ behavior: 'smooth' });
            }
        });
    }

    // Active link highlighting based on scroll position
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.navbar-link');

    function highlightActiveLink() {
        const scrollPosition = window.pageYOffset + 150;

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');

            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${sectionId}` || link.getAttribute('href') === `index.html#${sectionId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }

    window.addEventListener('scroll', highlightActiveLink, { passive: true });

    // Desktop Dropdown Functionality
    const navDropdown = document.querySelector('.navbar-dropdown');
    const dropdownLink = document.querySelector('.navbar-link-dropdown');
    const dropdownMenu = document.querySelector('.navbar-dropdown-menu');

    if (navDropdown && dropdownLink && dropdownMenu) {
        // Toggle dropdown on click
        dropdownLink.addEventListener('click', function(e) {
            e.preventDefault();
            navDropdown.classList.toggle('active');
        });

        // Close dropdown when clicking outside
        document.addEventListener('click', function(e) {
            if (!navDropdown.contains(e.target)) {
                navDropdown.classList.remove('active');
            }
        });

        // Close dropdown when clicking a dropdown link
        const dropdownLinks = dropdownMenu.querySelectorAll('.navbar-dropdown-link');
        dropdownLinks.forEach(link => {
            link.addEventListener('click', function() {
                navDropdown.classList.remove('active');
            });
        });
    }

    // Mobile Dropdown Functionality
    const mobileDropdownToggle = document.querySelector('.mobile-dropdown-toggle');
    const mobileDropdown = document.querySelector('.mobile-dropdown');
    const mobileDropdownMenu = document.querySelector('.mobile-dropdown-menu');

    if (mobileDropdownToggle && mobileDropdown && mobileDropdownMenu) {
        mobileDropdownToggle.addEventListener('click', function(e) {
            e.preventDefault();
            mobileDropdown.classList.toggle('active');
        });
    }

    // Hero background carousel
    const heroBackgrounds = document.querySelectorAll('.hero-bg');
    if (heroBackgrounds.length > 0) {
        let currentBg = 0;

        function changeHeroBackground() {
            // Remove active class from current background
            heroBackgrounds[currentBg].classList.remove('active');

            // Move to next background
            currentBg = (currentBg + 1) % heroBackgrounds.length;

            // Add active class to new background
            heroBackgrounds[currentBg].classList.add('active');
        }

        // Change background every 8 seconds
        setInterval(changeHeroBackground, 8000);
    }
});
