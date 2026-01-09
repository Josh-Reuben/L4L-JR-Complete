# Program Components - Quick Guide

Two new reusable components for program pages and segment pages.

## 🎨 Working on the Components Directly

Both component files are **standalone HTML files** that you can open directly in your browser to see and test changes!

**To preview a component:**
1. Open the component file in your browser (e.g., `ProgramFormatsCards.html`)
2. You'll see the component fully styled and functional
3. Make CSS changes in `css/pages/programmes.css`
4. Refresh the browser to see your changes

**Why this is useful:**
- Your friend can work on styling without needing a full page
- See changes in real-time
- Test the component in isolation before copying to pages

## Components Available

### 1. ProgramFormatsCards.html
Interactive flip cards showing 3 program format options (Half-Day, One-Day, Multi-Day).

**What it looks like:**
- 3 colorful cards in a fan layout (desktop) or stacked (mobile)
- Cards flip on hover (desktop) or tap (mobile) to show details
- Includes a bottom CTA button

**Where to use it:**
- Programs page (already there)
- Segment pages (schools, corporates, etc.)
- Any page promoting program formats

### 2. CriticalDevelopmentAreas.html
Grid of 6 development area cards with icons.

**What it looks like:**
- 3 columns on desktop, responsive grid on mobile
- Each card has an icon, title, and description
- Hover effects with subtle animations

**Where to use it:**
- Programs page (already there)
- Segment pages to show what areas you cover
- About page or overview page

---

## How to Use These Components

### Step 1: Copy the HTML

Open the component file you want (e.g., `ProgramFormatsCards.html`).

**IMPORTANT:** Copy ONLY the `<section>` element and its contents.
- Do NOT copy the `<html>`, `<head>`, or `<body>` tags
- Those are only there so you can preview the component standalone

Paste the `<section>` into your page where you want it to appear.

### Step 2: Add Required CSS

Both components use styles from `css/pages/programmes.css`. Make sure your page includes:

```html
<head>
    <!-- Other stylesheets -->
    <link rel="stylesheet" href="css/pages/programmes.css">
</head>
```

**For subfolder pages** (like `segments/schools.html`), add `../`:
```html
<link rel="stylesheet" href="../css/pages/programmes.css">
```

### Step 3: Add Required JavaScript (for flip cards only)

**ProgramFormatsCards** needs JavaScript for the flip interaction:

```html
<body>
    <!-- Your page content -->

    <!-- Scripts at bottom -->
    <script src="js/programs-section.js"></script>
</body>
```

**For subfolder pages:**
```html
<script src="../js/programs-section.js"></script>
```

**CriticalDevelopmentAreas** doesn't need any JavaScript - it's just HTML and CSS.

### Step 4: Add Bootstrap Icons (if not already included)

Both components use Bootstrap Icons. Add this in your `<head>` if it's not there:

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.3/font/bootstrap-icons.min.css">
```

---

## Full Example: Adding to a Segment Page

Here's how to add both components to `segments/schools.html`:

### 1. Add CSS and Icons in Head

```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Schools - Lead4Life</title>

    <!-- Fonts -->
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Poppins:wght@600;700;800&display=swap" rel="stylesheet">

    <!-- Bootstrap Icons -->
    <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.3/font/bootstrap-icons.min.css">

    <!-- CSS -->
    <link rel="stylesheet" href="../css/global.css">
    <link rel="stylesheet" href="../css/sections/navbar.css">
    <link rel="stylesheet" href="../css/pages/programmes.css">  <!-- ADDED THIS -->
    <link rel="stylesheet" href="../css/components/footer-v2.css">
</head>
```

### 2. Add Components in Body

```html
<body>
    <!-- Navbar -->

    <!-- Hero section -->

    <!-- Copy ProgramFormatsCards.html content here -->
    <section class="programs-section">
        <!-- ... flip cards content ... -->
    </section>

    <!-- Copy CriticalDevelopmentAreas.html content here -->
    <section class="section-overview">
        <!-- ... development areas content ... -->
    </section>

    <!-- Footer -->

    <!-- Scripts -->
    <script src="../js/navbar.js"></script>
    <script src="../js/programs-section.js"></script>  <!-- ADDED THIS -->
</body>
</html>
```

---

## Customizing the Components

### Customizing Flip Cards

**Change the header text:**
```html
<header class="section-header">
    <span class="section-eyebrow">For Schools</span>  <!-- Change this -->
    <h2 class="section-title">Program <span>Formats</span> for Students</h2>  <!-- And this -->
    <p class="section-subtitle">
        Flexible options that fit your school schedule.  <!-- And this -->
    </p>
</header>
```

**Change card content:**
```html
<h3 class="card-title">Half-Day Programs</h3>  <!-- Card title -->
<p class="card-tagline">Perfect for assemblies.</p>  <!-- Card tagline -->

<!-- Features on the back -->
<span class="feature-text">Fits school timetables</span>  <!-- Feature text -->
```

**Change button text:**
```html
<button class="card-cta">
    Enquire Now  <!-- Change this -->
    <svg>...</svg>
</button>
```

### Customizing Development Areas

**Change the header:**
```html
<div class="section-header">
    <span class="eyebrow">OUR APPROACH</span>  <!-- Change this -->
    <h2 class="section-title">6 Key Development Areas</h2>  <!-- Change this -->
    <p class="section-subtitle">What we focus on in every program</p>  <!-- Change this -->
</div>
```

**Change individual cards:**
```html
<div class="area-card">
    <i class="bi bi-person-check"></i>  <!-- Change icon class -->
    <h3>Personal Development</h3>  <!-- Change title -->
    <p>Self-awareness, confidence, and personal growth</p>  <!-- Change description -->
</div>
```

**Finding icon classes:**
- Go to https://icons.getbootstrap.com/
- Search for an icon
- Copy the class name (e.g., `bi-lightbulb`)
- Use it like `<i class="bi bi-lightbulb"></i>`

---

## Making the Styles Look Better

Your friend can update the appearance by editing `css/pages/programmes.css`. Here are the key sections:

### For Flip Cards
Look for these sections in the CSS:
- `.programs-section` - Main container styling
- `.card-wrapper` - Card size and positioning
- `.card-front` and `.card-back` - Card face styling
- `.programs-section .card-title` - Card titles
- `.card-cta` - Button styling

### For Development Areas
Look for these sections:
- `.section-overview` - Main container
- `.development-areas` - Grid layout
- `.area-card` - Individual card styling
- `.area-card i` - Icon styling

---

## Current Styling Details

### Flip Cards Colors
- Card 1 (Teal): `#00B4A0`
- Card 2 (Coral): `#FF6B5B`
- Card 3 (Purple): `#8B5CF6`

These are defined in `programmes.css` around lines 992-1002.

### Section Heights
- Flip cards section: `max-height: 85vh` (fits in one screen)
- Development areas: `max-height: 85vh` (fits in one screen)

These were specifically sized to fit everything on desktop without scrolling.

### Responsive Breakpoints
- Desktop: Full fan layout with 3 cards side-by-side
- Tablet (<1100px): Cards stack vertically, tap to flip
- Mobile (<480px): Smaller cards, optimized spacing

---

## JavaScript Behavior

The flip cards use `js/programs-section.js` which:
- Detects screen size
- On desktop: Cards flip on hover
- On tablet/mobile: Cards flip on tap (click)
- Only one card flipped at a time on mobile
- Clicking outside closes the flipped card

No customization needed - it just works once the script is included.

---

## Troubleshooting

### Cards don't flip
- Check if `js/programs-section.js` is included
- Make sure the path is correct (use `../` for subfolder pages)
- Open browser console (F12) to check for errors

### Styles look broken
- Check if `css/pages/programmes.css` is included
- Make sure it's loaded AFTER `css/global.css`
- Check browser console for 404 errors

### Icons don't show
- Check if Bootstrap Icons CDN is included
- Make sure icon class names are correct (e.g., `bi bi-person-check`)

### Heights are wrong on my page
- The `max-height: 85vh` is set to fit one screen
- Your friend can change this in `programmes.css`
- Search for `.programs-section` and `.section-overview`

---

## Summary Checklist

When adding these components to a new page:

**For Flip Cards:**
- [ ] Copy HTML from `ProgramFormatsCards.html`
- [ ] Add `css/pages/programmes.css` to `<head>`
- [ ] Add Bootstrap Icons CDN to `<head>`
- [ ] Add `js/programs-section.js` before `</body>`
- [ ] Update paths with `../` if in subfolder
- [ ] Customize text content

**For Development Areas:**
- [ ] Copy HTML from `CriticalDevelopmentAreas.html`
- [ ] Add `css/pages/programmes.css` to `<head>`
- [ ] Add Bootstrap Icons CDN to `<head>`
- [ ] Update paths with `../` if in subfolder
- [ ] Customize text and icons

---

## Next Steps for Your Friend

1. **Review the styling** in `css/pages/programmes.css`
   - Lines 835-1367 contain all the flip cards CSS
   - Lines 147-197 contain development areas CSS

2. **Make it look more premium** by:
   - Adjusting colors, shadows, animations
   - Tweaking card sizes and spacing
   - Adding subtle hover effects
   - Improving transitions

3. **Update the JavaScript** in `js/programs-section.js` if needed:
   - Add new animations
   - Change flip behavior
   - Add sound effects or other interactions

4. **Create variations** for different segments:
   - Schools version with school-specific content
   - Corporate version with business language
   - Etc.

Everything is now modular and easy to update!
