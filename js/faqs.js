// ===============================================
// FAQ FUNCTIONALITY
// ===============================================

document.addEventListener('DOMContentLoaded', function() {
    // Category switching
    const categoryButtons = document.querySelectorAll('.category-item');
    const faqCategories = document.querySelectorAll('.faq-category-content');

    categoryButtons.forEach(button => {
        button.addEventListener('click', function() {
            const category = this.dataset.category;

            // Remove active class from all buttons
            categoryButtons.forEach(btn => btn.classList.remove('active'));
            
            // Add active class to clicked button
            this.classList.add('active');

            // Hide all FAQ categories
            faqCategories.forEach(cat => cat.classList.remove('active'));
            
            // Show selected category
            const targetCategory = document.getElementById(category);
            if (targetCategory) {
                targetCategory.classList.add('active');
            }

            // Close all open FAQ items when switching categories
            const allFaqItems = document.querySelectorAll('.faq-item');
            allFaqItems.forEach(item => item.classList.remove('active'));
        });
    });

    // FAQ accordion functionality
    const faqQuestions = document.querySelectorAll('.faq-question');

    faqQuestions.forEach(question => {
        question.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();

            const faqItem = this.closest('.faq-item');

            if (!faqItem) {
                console.error('FAQ item not found');
                return;
            }

            const isActive = faqItem.classList.contains('active');

            // Close all other FAQ items in the same category
            const categoryContent = faqItem.closest('.faq-category-content');
            if (categoryContent) {
                const allFaqItems = categoryContent.querySelectorAll('.faq-item');
                allFaqItems.forEach(item => {
                    if (item !== faqItem) {
                        item.classList.remove('active');
                    }
                });
            }

            // Toggle current FAQ item
            faqItem.classList.toggle('active', !isActive);

            console.log('FAQ item toggled:', faqItem, 'Active:', !isActive);
        });
    });

    // Form submission
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form data
            const formData = new FormData(contactForm);
            const data = {};
            formData.forEach((value, key) => {
                data[key] = value;
            });

            // Log form data (replace with actual submission logic)
            console.log('Form submitted:', data);

            // Show success message
            alert('Thank you for your message! We will get back to you soon.');

            // Reset form
            contactForm.reset();
        });
    }
});