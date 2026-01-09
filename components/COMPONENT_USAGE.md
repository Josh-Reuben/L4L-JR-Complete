# Component Usage Guide

This folder contains reusable components for the Lead4Life website.

## ✅ Available Components

### 1. SegmentIntroduction.html ⭐ NEW
**What it is:** Introduction section for all 7 market segment pages (Corporate, Schools, Individuals, NPOs, Churches, Tertiary, Young Adults). Features text + bento grid layout with glass-morphism buttons.

**Standalone preview:** Open `SegmentIntroduction.html` directly in your browser to see it

**CSS file:** `css/components/segment-introduction.css`

**Max height:** 80vh (compact, fits on screen)

**To use in a page:**
1. Copy ONLY the `<section class="segment-introduction">` element
2. Customize eyebrow, title, and paragraphs for your segment
3. Update button links and image paths
4. Ensure your page includes:
   - Bootstrap Icons CDN
   - Poppins and Inter fonts from Google Fonts
   - `css/components/segment-introduction.css`

**Detailed guide:** See [SEGMENT_INTRODUCTION_GUIDE.md](SEGMENT_INTRODUCTION_GUIDE.md)

### 2. OfferingCards.html
**What it is:** The "Our Core Offerings" section with three programme cards (One-Day Programmes, One-Day Camps, Two-Day Camps) featuring the "Most Popular" badge.

**Standalone preview:** Open `OfferingCards.html` directly in your browser to see it

**CSS file:** `css/components/offering-cards.css`

**To use in a page:**
1. Copy ONLY the `<section class="section-programmes">` element
2. Ensure your page includes:
   - Bootstrap Icons CDN
   - Poppins and Inter fonts from Google Fonts
   - `css/components/offering-cards.css`

### 3. CriticalDevelopmentAreas.html
**What it is:** The 6-card grid showing development focus areas (Personal Development, Relational Skills, Leadership Capacity, etc.)

**Standalone preview:** Open `CriticalDevelopmentAreas.html` directly in your browser to see it

**CSS file:** `css/components/critical-development-areas.css`

**To use in a page:**
1. Copy ONLY the `<section class="section-overview">` element
2. Ensure your page includes:
   - Bootstrap Icons CDN
   - Poppins and Inter fonts from Google Fonts
   - `css/components/critical-development-areas.css`

## 📁 File Structure

```
Lead4Life/
├── components/
│   ├── SegmentIntroduction.html              ← Segment intro component (NEW)
│   ├── OfferingCards.html                    ← Offering cards component
│   ├── CriticalDevelopmentAreas.html         ← Development areas component
│   ├── SEGMENT_INTRODUCTION_GUIDE.md         ← Segment intro guide (NEW)
│   ├── DEVELOPER_GUIDE.md                    ← Guide for styling work
│   ├── PROGRAMS_COMPONENTS_README.md         ← Detailed component docs
│   └── COMPONENT_USAGE.md                    ← This file
│
└── css/
    └── components/
        ├── segment-introduction.css          ← Segment intro styling (NEW)
        ├── offering-cards.css                ← Offering cards styling
        └── critical-development-areas.css    ← Development areas styling
```

## 🎨 Styling Components

All component HTML files can be opened directly in a browser (like with Live Server). This allows you to:
- See the component in isolation
- Edit the CSS files and refresh to see changes immediately
- Test responsive behavior without affecting other pages

**To edit styling:**
1. Open the component HTML file in your browser
2. Edit the corresponding CSS file in `css/components/`
3. Refresh the browser to see changes

## 📝 Example: Adding Components to a Page

### Example 1: Segment Page with Introduction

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

    <!-- Component CSS -->
    <link rel="stylesheet" href="css/components/segment-introduction.css">
</head>
<body>
    <!-- Hero section here -->

    <!-- Copy the <section> from SegmentIntroduction.html here -->
    <section class="segment-introduction">
        <div class="container">
            <div class="introduction-grid">
                <div class="introduction-text">
                    <span class="eyebrow">FOR CORPORATES</span>
                    <h2 class="section-title">Building High-Performance Teams</h2>
                    <!-- ... rest of content ... -->
                </div>
                <div class="introduction-images-bento">
                    <!-- ... bento images ... -->
                </div>
            </div>
        </div>
    </section>

    <!-- Why Lead4Life section (you'll add later) -->
</body>
</html>
```

### Example 2: Programs Page with Multiple Components

```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <title>Programs - Lead4Life</title>

    <!-- Fonts -->
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Poppins:wght@600;700;800&display=swap" rel="stylesheet">

    <!-- Bootstrap Icons -->
    <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.3/font/bootstrap-icons.min.css">

    <!-- Component CSS -->
    <link rel="stylesheet" href="css/components/offering-cards.css">
    <link rel="stylesheet" href="css/components/critical-development-areas.css">
</head>
<body>
    <!-- Hero section here -->

    <!-- Copy the <section> from OfferingCards.html here -->
    <section class="section-programmes">
        <!-- ... offering cards content ... -->
    </section>

    <!-- Copy the <section> from CriticalDevelopmentAreas.html here -->
    <section class="section-overview">
        <!-- ... development areas content ... -->
    </section>
</body>
</html>
```

## ⚠️ Important Notes

- **DO NOT** copy the `<html>`, `<head>`, or `<body>` tags from component files - those are only for standalone preview
- **ONLY** copy the `<section>` element and its contents
- Make sure font and icon CDN links are included in your page
- CSS files in `css/components/` are completely separate from `css/pages/programmes.css`

## 🔧 For Developers

See [DEVELOPER_GUIDE.md](DEVELOPER_GUIDE.md) for detailed information about:
- Making components look more premium
- Understanding the CSS architecture
- Testing and responsive design
- Common pitfalls to avoid
