# Lead4Life Components Guide

## Overview
This guide explains how to use the reusable components in your Lead4Life website. Components help you maintain consistency and avoid code duplication.

---

## 📦 Available Components

### 1. **Navbar.html** ✅ NEW UNIVERSAL COMPONENT
**Location:** `components/Navbar.html`

**Use this for:** All pages (replaces MainNavbar.html, Lead4LifeNavbar.html, LifeClubNavbar.html)

**Required CSS:**
```html
<link rel="stylesheet" href="css/global.css">
<link rel="stylesheet" href="css/sections/navbar.css">
```

**Required JS:**
```html
<script src="js/navbar.js"></script>
```

**How to use:**
1. Copy the entire contents of `components/Navbar.html`
2. Paste it into your page where you want the navbar
3. Customize the nav links if needed (e.g., mark current page as `active`)
4. For subfolder pages (like lifeclub/), update paths with `../` prefix

**Example:**
```html
<head>
    <link rel="stylesheet" href="css/global.css">
    <link rel="stylesheet" href="css/sections/navbar.css">
</head>
<body>
    <!-- Paste Navbar.html contents here -->

    <!-- Your page content -->

    <script src="js/navbar.js"></script>
</body>
```

---

### 2. **Footer.html** ✅ ALREADY WORKING
**Location:** `components/Footer.html`

**Use this for:** All pages

**Required CSS:**
```html
<link rel="stylesheet" href="css/components/footer.css">
```

**Required Bootstrap Icons:**
```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.3/font/bootstrap-icons.min.css">
```

**How to use:**
1. Copy the entire contents of `components/Footer.html`
2. Paste it at the bottom of your page before `</body>`
3. Adjust asset paths if in a subfolder (e.g., change `assets/` to `../assets/`)

---

## 🎬 JavaScript Components

### 1. **hero-auto-scroll.js** ✅ NEW UNIVERSAL SCRIPT
**Location:** `js/hero-auto-scroll.js`

**Use this instead of:**
- `faq-hero.js` ❌ OLD
- `overview-hero.js` ❌ OLD
- `landing-template.js` (hero portion) ❌ OLD

**What it does:**
- Auto-shrinks hero section after 5 seconds
- Responds to scroll (shrinks when user scrolls 50px down)
- Updates navbar from transparent to scrolled state
- Works with ANY hero section

**Required HTML:**
Your hero section must have ONE of these:
- `class="landing-hero"` (for landing pages)
- `class="faq-hero"` (for FAQ page)
- `data-auto-scroll="true"` (for custom heroes)

**Required CSS:**
Your CSS must have a `.scrolled` class that defines the shrunken hero state.

Example in your CSS:
```css
.landing-hero {
    height: 100vh;
    transition: height 0.8s ease;
}

.landing-hero.scrolled {
    height: 55vh; /* Shrinks to 55% viewport height */
}
```

**How to use:**
```html
<!-- In your HTML -->
<section class="landing-hero" id="landingHero">
    <!-- Hero content -->
</section>

<!-- Before </body> -->
<script src="js/hero-auto-scroll.js"></script>
```

---

### 2. **navbar.js** ✅ ALREADY WORKING
**Location:** `js/navbar.js`

**What it does:**
- Handles mobile menu toggle
- Manages dropdown menus
- Updates navbar transparency on scroll

**How to use:**
Just include it after the navbar HTML:
```html
<script src="js/navbar.js"></script>
```

---

## 📋 Standard Page Template

Here's the recommended structure for any new page:

```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Page Title - Lead4Life</title>

    <!-- Fonts -->
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Poppins:wght@600;700;800&display=swap" rel="stylesheet">

    <!-- Bootstrap Icons -->
    <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.3/font/bootstrap-icons.min.css">

    <!-- Core Stylesheets -->
    <link rel="stylesheet" href="css/global.css">
    <link rel="stylesheet" href="css/sections/navbar.css">
    <link rel="stylesheet" href="css/sections/footer.css">
    <link rel="stylesheet" href="css/components/footer.css">

    <!-- Page-specific CSS -->
    <link rel="stylesheet" href="css/pages/your-page.css">
</head>
<body>

    <!-- NAVBAR - Copy from components/Navbar.html -->

    <!-- HERO SECTION (if needed) -->
    <section class="landing-hero" id="landingHero">
        <!-- Your hero content -->
    </section>

    <!-- YOUR PAGE CONTENT -->

    <!-- FOOTER - Copy from components/Footer.html -->

    <!-- Scripts -->
    <script src="js/navbar.js"></script>
    <script src="js/hero-auto-scroll.js"></script> <!-- Only if you have a hero -->
</body>
</html>
```

---

## 🎯 Component Checklist

When creating a new page, use this checklist:

### CSS Requirements:
- [ ] `css/global.css` - Global variables and reset
- [ ] `css/sections/navbar.css` - Navbar styles
- [ ] `css/sections/footer.css` - Footer section styles
- [ ] `css/components/footer.css` - Footer component styles
- [ ] Your page-specific CSS file

### Component Requirements:
- [ ] Copy `components/Navbar.html` into your page
- [ ] Copy `components/Footer.html` into your page
- [ ] Update active nav link to current page
- [ ] Update asset paths if in subfolder

### JavaScript Requirements:
- [ ] `js/navbar.js` - Always required
- [ ] `js/hero-auto-scroll.js` - Only if you have an auto-scrolling hero

---

## 🚫 Deprecated Files

**DO NOT USE these files anymore:**

### Old Navbar Components:
- ❌ `components/MainNavbar.html` → Use `components/Navbar.html`
- ❌ `components/Lead4LifeNavbar.html` → Use `components/Navbar.html`
- ❌ `components/LifeClubNavbar.html` → Use `components/Navbar.html`

### Old JavaScript Files:
- ❌ `js/faq-hero.js` → Use `js/hero-auto-scroll.js`
- ❌ `js/overview-hero.js` → Use `js/hero-auto-scroll.js`
- ❌ `js/landing-template.js` (for hero logic) → Use `js/hero-auto-scroll.js`

---

## 💡 Tips

1. **Navbar on subfolder pages:** Remember to add `../` to paths
   ```html
   <a href="../index.html">Home</a>
   <img src="../assets/logos/lead4life.png" alt="Logo">
   ```

2. **Active page highlighting:** Add `active` class to current page link
   ```html
   <li><a href="about.html" class="navbar-link active">About</a></li>
   ```

3. **Footer on subfolder pages:** Update asset paths
   ```html
   <img src="../assets/logos/lead4life.png" alt="Lead4Life">
   ```

4. **Hero auto-scroll:** Make sure your CSS has `.scrolled` state defined

---

## 🔧 Troubleshooting

**Navbar looks squished/broken:**
- Check that you included `css/global.css` AND `css/sections/navbar.css`
- Make sure you copied the FULL navbar HTML (including mobile menu)
- Check browser width - navbar is responsive and changes below 768px

**Hero not auto-scrolling:**
- Verify your hero has `class="landing-hero"` or `class="faq-hero"`
- Check that `js/hero-auto-scroll.js` is included
- Make sure your CSS has `.landing-hero.scrolled` or `.faq-hero.scrolled` styles

**Footer not styled:**
- Include both `css/sections/footer.css` AND `css/components/footer.css`
- Make sure Bootstrap Icons CDN is included

---

## 📞 Questions?

If something isn't working, check:
1. Did you include all required CSS files?
2. Did you include all required JS files?
3. Are file paths correct (especially in subfolders)?
4. Did you copy the COMPLETE component HTML?

Happy coding! 🚀
