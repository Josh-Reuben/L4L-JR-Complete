/**
 * Testimonials Carousel Component
 * Requires: Swiper.js (https://cdn.jsdelivr.net/npm/swiper@11/swiper-bundle.min.js)
 */

document.addEventListener('DOMContentLoaded', function() {
  initTestimonialsCarousel();
});

function initTestimonialsCarousel() {
  // Check if Swiper is available
  if (typeof Swiper === 'undefined') {
    console.error('Testimonials Carousel: Swiper.js is required but not loaded.');
    return;
  }

  // Check if the carousel element exists
  const carouselEl = document.querySelector('.testimonials-section .mySwiper');
  if (!carouselEl) {
    console.warn('Testimonials Carousel: No carousel element found.');
    return;
  }

  // Initialize Swiper
  const testimonialsSwiper = new Swiper(".testimonials-section .mySwiper", {
    slidesPerView: 3,
    spaceBetween: 5,
    pagination: {
      el: ".testimonials-section .swiper-pagination",
      clickable: true,
    },
    navigation: {
      nextEl: ".testimonials-section .swiper-button-nexts",
      prevEl: ".testimonials-section .swiper-button-prevs",
    },
    mousewheel: true,
    keyboard: true,
    loop: true,
    breakpoints: {
      300: {
        slidesPerView: 1
      },
      501: {
        slidesPerView: 1
      },
      769: {
        slidesPerView: 3,
        spaceBetween: 10
      },
      1025: {
        slidesPerView: 3,
        spaceBetween: 10
      },
    }
  });

  return testimonialsSwiper;
}
