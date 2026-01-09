// Timeline Intersection Observers and Interactions

// Initialize on DOM load
document.addEventListener('DOMContentLoaded', function() {
  
  // Intersection Observer for fade-in animations
  const fadeObserverOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };

  const fadeObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, fadeObserverOptions);

  // Observe all timeline items for fade-in
  document.querySelectorAll('.timeline-item').forEach(el => {
    fadeObserver.observe(el);
  });

  // Active timeline dot on scroll - improved tracking
  const activeObserver = new IntersectionObserver((entries) => {
    // Find the entry with highest intersection ratio
    let mostVisible = null;
    let maxRatio = 0;
    
    entries.forEach(entry => {
      if (entry.isIntersecting && entry.intersectionRatio > maxRatio) {
        maxRatio = entry.intersectionRatio;
        mostVisible = entry.target;
      }
    });
    
    if (mostVisible) {
      // Remove active class from all items
      document.querySelectorAll('.timeline-item').forEach(item => {
        item.classList.remove('active');
      });
      // Add active class to most visible item
      mostVisible.classList.add('active');
    }
  }, {
    threshold: [0, 0.25, 0.5, 0.75, 1],
    rootMargin: '-20% 0px -30% 0px'
  });

  // Observe all timeline items for active state
  document.querySelectorAll('.timeline-item').forEach(item => {
    activeObserver.observe(item);
  });

  // Make dots clickable - scroll to timeline item
  document.querySelectorAll('.timeline-dot').forEach((dot, index) => {
    dot.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      
      const items = document.querySelectorAll('.timeline-item');
      const targetItem = items[index];
      
      // Calculate scroll position to center the item
      const itemTop = targetItem.getBoundingClientRect().top;
      const windowHeight = window.innerHeight;
      const scrollTarget = window.scrollY + itemTop - (windowHeight / 2) + (targetItem.offsetHeight / 2);
      
      // Smooth scroll to calculated position
      window.scrollTo({ 
        top: scrollTarget, 
        behavior: 'smooth' 
      });
      
      // Manually set active state after scroll completes
      setTimeout(() => {
        document.querySelectorAll('.timeline-item').forEach(item => {
          item.classList.remove('active');
        });
        targetItem.classList.add('active');
      }, 800);
    });
  });
  
});
