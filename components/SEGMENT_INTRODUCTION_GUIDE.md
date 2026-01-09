# Segment Introduction Component - Usage Guide

This component creates a consistent introduction section for all 7 market segment pages.

## 📋 What It Is

A text + bento grid layout section with:
- Eyebrow label (e.g., "FOR CORPORATES")
- Large heading
- Lead paragraph (bold)
- Regular paragraph
- Two glass-morphism buttons (View Gallery, Inquire Now)
- 3-image bento grid on the right

**Max height:** 80vh (fits nicely on screen without scrolling)

## 🎨 Standalone Preview

Open [SegmentIntroduction.html](SegmentIntroduction.html) directly in your browser to see it in action!

## 📁 Files

- **HTML:** `components/SegmentIntroduction.html`
- **CSS:** `css/components/segment-introduction.css`

## 🔧 How to Use on a Page

### Step 1: Add Required Links in `<head>`

```html
<head>
    <!-- Fonts -->
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Poppins:wght@600;700;800&display=swap" rel="stylesheet">

    <!-- Bootstrap Icons -->
    <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.3/font/bootstrap-icons.min.css">

    <!-- Component CSS -->
    <link rel="stylesheet" href="css/components/segment-introduction.css">
    <!-- OR for subfolder pages like segments/corporate.html: -->
    <link rel="stylesheet" href="../css/components/segment-introduction.css">
</head>
```

### Step 2: Copy the `<section>` Element

Copy ONLY the `<section class="segment-introduction">` from `SegmentIntroduction.html` and paste it into your page.

**DO NOT** copy the `<html>`, `<head>`, or `<body>` tags - those are only for standalone preview.

## ✏️ Customizing for Each Segment

### For Corporates:
```html
<span class="eyebrow">FOR CORPORATES</span>
<h2 class="section-title">Building High-Performance Teams Through Experiential Learning</h2>
<p class="lead-text">Transform your organization with immersive leadership development programs designed specifically for corporate environments.</p>
```

### For Schools:
```html
<span class="eyebrow">FOR SCHOOLS</span>
<h2 class="section-title">Empowering Students Through Adventure-Based Learning</h2>
<p class="lead-text">Equip your learners with essential life skills, leadership capacity, and confidence through outdoor experiential programs.</p>
```

### For Individuals:
```html
<span class="eyebrow">FOR INDIVIDUALS</span>
<h2 class="section-title">Discover Your Potential Through Personal Growth Programs</h2>
<p class="lead-text">Embark on a transformative journey of self-discovery, leadership development, and personal empowerment.</p>
```

### For NPOs:
```html
<span class="eyebrow">FOR NPOs</span>
<h2 class="section-title">Strengthening Community Impact Through Leadership Development</h2>
<p class="lead-text">Build capacity in your organization with programs designed to develop resilient leaders and cohesive teams.</p>
```

### For Churches:
```html
<span class="eyebrow">FOR CHURCHES</span>
<h2 class="section-title">Developing Servant Leaders Through Faith-Based Experiences</h2>
<p class="lead-text">Nurture spiritual growth and leadership capacity in your congregation through value-centered outdoor programs.</p>
```

### For Tertiary Students:
```html
<span class="eyebrow">FOR TERTIARY STUDENTS</span>
<h2 class="section-title">Preparing Young Adults for Future Leadership</h2>
<p class="lead-text">Bridge the gap between academia and the real world with programs that develop career-ready skills and leadership capacity.</p>
```

### For Young Adults:
```html
<span class="eyebrow">FOR YOUNG ADULTS</span>
<h2 class="section-title">Navigate Life Transitions with Confidence and Purpose</h2>
<p class="lead-text">Build resilience, discover your calling, and develop the skills needed to thrive in an ever-changing world.</p>
```

## 🖼️ Changing Images

Replace the image paths in the bento grid:

```html
<div class="introduction-images-bento">
    <div class="bento-img large">
        <img src="path/to/your/image1.jpg" alt="Description">
    </div>
    <div class="bento-img small">
        <img src="path/to/your/image2.jpg" alt="Description">
    </div>
    <div class="bento-img small">
        <img src="path/to/your/image3.jpg" alt="Description">
    </div>
</div>
```

**Image recommendations:**
- Large image (top): 1200x600px or similar landscape
- Small images (bottom): 600x600px or similar square
- All images should be high quality and relevant to the segment

## 🔘 Button Customization

The component includes two glass-morphism buttons:

```html
<div class="intro-buttons">
    <a href="gallery.html" class="btn-glass">
        <i class="bi bi-images"></i>
        <span>View Gallery</span>
    </a>
    <a href="contact.html" class="btn-glass btn-glass-primary">
        <i class="bi bi-envelope"></i>
        <span>Inquire Now</span>
    </a>
</div>
```

**To change button text/icons:**
- Replace icon: Change the `bi-images` or `bi-envelope` class (see [Bootstrap Icons](https://icons.getbootstrap.com/))
- Replace text: Change the `<span>` content
- Replace link: Change the `href` attribute

**Popular icon options:**
- `bi-images` - Gallery
- `bi-envelope` - Contact/Inquire
- `bi-telephone` - Call
- `bi-calendar-check` - Book/Schedule
- `bi-download` - Download brochure

## 📱 Responsive Behavior

- **Desktop (>992px):** Side-by-side layout, max 80vh height
- **Tablet (768px-992px):** Stacks vertically, auto height
- **Mobile (<768px):** Full-width stacked, buttons stack vertically

## 🎨 Styling Notes

The component uses the same ocean-inspired color palette as the about page:
- Background: `--foam-white` (#E8FBFF)
- Accent: `--pelagic-blue` (#289FB7)
- Text: Inter font family
- Headings: Poppins font family

Glass buttons use:
- `backdrop-filter: blur(10px)` for frosted glass effect
- Transparent white backgrounds with subtle borders
- Smooth hover transitions

## 📝 Complete Example for a Segment Page

```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <title>Corporate Programs - Lead4Life</title>

    <!-- Fonts -->
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Poppins:wght@600;700;800&display=swap" rel="stylesheet">

    <!-- Bootstrap Icons -->
    <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.3/font/bootstrap-icons.min.css">

    <!-- CSS -->
    <link rel="stylesheet" href="css/global.css">
    <link rel="stylesheet" href="css/sections/navbar.css">
    <link rel="stylesheet" href="css/components/segment-introduction.css">
    <link rel="stylesheet" href="css/components/footer-v2.css">
</head>
<body>
    <!-- Navbar here -->

    <!-- Hero section here -->

    <!-- SEGMENT INTRODUCTION (Copy from SegmentIntroduction.html) -->
    <section class="segment-introduction">
        <div class="container">
            <div class="introduction-grid">
                <div class="introduction-text">
                    <span class="eyebrow">FOR CORPORATES</span>
                    <h2 class="section-title">Building High-Performance Teams Through Experiential Learning</h2>
                    <p class="lead-text">Transform your organization with immersive leadership development programs designed specifically for corporate environments.</p>
                    <p>Our corporate programs combine outdoor challenges, strategic team-building, and evidence-based leadership principles to create lasting behavioral change.</p>
                    <div class="intro-buttons">
                        <a href="gallery.html" class="btn-glass">
                            <i class="bi bi-images"></i>
                            <span>View Gallery</span>
                        </a>
                        <a href="contact.html" class="btn-glass btn-glass-primary">
                            <i class="bi bi-envelope"></i>
                            <span>Inquire Now</span>
                        </a>
                    </div>
                </div>
                <div class="introduction-images-bento">
                    <div class="bento-img large">
                        <img src="assets/images/corporate/image1.jpg" alt="Corporate team building">
                    </div>
                    <div class="bento-img small">
                        <img src="assets/images/corporate/image2.jpg" alt="Leadership workshop">
                    </div>
                    <div class="bento-img small">
                        <img src="assets/images/corporate/image3.jpg" alt="Team collaboration">
                    </div>
                </div>
            </div>
        </div>
    </section>

    <!-- Why Lead4Life section will go here (you'll work on this later) -->

    <!-- Footer here -->
</body>
</html>
```

## ✅ Segment Pages That Need This Component

1. ✅ Corporate
2. ✅ Schools
3. ✅ Individuals
4. ✅ NPOs
5. ✅ Churches
6. ✅ Tertiary Students
7. ✅ Young Adults

## 🚀 Next Steps

After adding this introduction section to all segment pages:
1. You'll work on the "Why Lead4Life for [Segment]" section with stats and benefits
2. Add programme offering cards if needed
3. Add testimonials specific to each segment
4. Add final CTA section

---

**Questions or need help?** Check the main [COMPONENT_USAGE.md](COMPONENT_USAGE.md) or [DEVELOPER_GUIDE.md](DEVELOPER_GUIDE.md)
