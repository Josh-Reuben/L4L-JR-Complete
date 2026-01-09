# Components Folder

This folder contains all the reusable HTML components for the Lead4Life website. Think of these as building blocks you can copy and paste into your pages to maintain consistency across the site.

## Why We Have This Folder

Instead of rewriting the same navbar or footer on every single page (which would be a nightmare to maintain), we keep master copies here. When you need a navbar, you just copy it from `Navbar.html`. Need to update the footer site-wide? Update `FooterV2.html` once, then copy it to all pages. Simple.

## What's In Here

### Program Components (NEW!)

Two new interactive components for showcasing programs across segment pages.

**✨ These are standalone HTML files!** You can open them directly in your browser to see and test styling changes in real-time. Perfect for development and testing.

#### Program Formats Cards
**File: `ProgramFormatsCards.html`**

Interactive flip cards showing 3 program format options (Half-Day, One-Day, Multi-Day).

**Features:**
- 3 colorful cards in fan layout (desktop) or stacked (mobile)
- Cards flip on hover (desktop) or tap (mobile)
- Smooth animations and transitions
- Bottom CTA button included
- Fits in 85vh on desktop (one screen)

**Required Files:**
- CSS: `css/pages/programmes.css`
- JS: `js/programs-section.js`
- Bootstrap Icons CDN

**Best for:** Programs page, segment pages, any page promoting program formats

#### Critical Development Areas
**File: `CriticalDevelopmentAreas.html`**

Grid of 6 development area cards with icons showing what Lead4Life programs cover.

**Features:**
- 3-column responsive grid
- Icons with gradient effects
- Hover animations
- Fits in 85vh on desktop

**Required Files:**
- CSS: `css/pages/programmes.css`
- Bootstrap Icons CDN
- No JavaScript needed

**Best for:** Programs page, segment pages, about page, overview page

**Full Guide:** See [PROGRAMS_COMPONENTS_README.md](PROGRAMS_COMPONENTS_README.md) for detailed usage instructions.

---

### Navbar
**File: `Navbar.html`**

The main site navigation used on all pages. Includes:
- Desktop horizontal menu
- Mobile hamburger menu with slide-in overlay
- Dropdown for "More" menu items
- Transparent background that becomes solid on scroll

**Links:**
- Home, About, Overview, LifeClub, Programs
- More dropdown: Biz Opportunities, Careers, Clients, Testimonials, Resource Library, Gallery

**Required Files:**
- CSS: `css/sections/navbar.css`
- JS: `js/navbar.js`

The navbar automatically handles:
- Mobile menu toggle
- Scroll-based background changes
- Active page highlighting (you need to add class="active" manually)

---

### Footers

We have two footer versions. Use V2 for new pages, V1 is mostly on older pages.

#### Footer V2 (Recommended)
**File: `FooterV2.html`**

The newer, cleaner footer design. Better structure and easier to maintain.

**Layout:**
- Left side: Lead4Life logo, tagline, contact info
- Right side: 4 columns of links (Company, Lead4Life, LifeClub, Resources)
- Bottom bar: Copyright + social icons

**Required CSS:** `css/components/footer-v2.css`

**Features:**
- Clean, modern design
- Well-organized link sections
- Responsive (stacks nicely on mobile)
- Includes all Bootstrap Icons for social media

#### Footer V1
**File: `Footer.html`**

The original footer with animated background effects.

**Layout:** Similar to V2 but with:
- Animated gradient background
- Floating orb animations
- Larger social icons
- Green underline animations on link hover

**Required CSS:** `css/components/footer.css`

**When to use:** If you're updating an old page that already has this footer, or if you specifically want the animated background effect.

---

#### LifeClub Footer
**File: `FooterLifeClub.html`**

Special version of Footer V2 for pages in the `/lifeclub/` subfolder. The only difference is all paths use `../` to go up one directory level.

Example:
- `assets/logos/lead4life.png` becomes `../assets/logos/lead4life.png`
- `index.html` becomes `../index.html`
- `lifeclub/schools.html` becomes `schools.html` (stays in same folder)

---

### Call-to-Actions (CTAs)

We have two CTA designs for different vibes.

#### CTA V1
**File: `CTA-V1.html`**

Bold, energetic design with animated gradient waves.

**Style:**
- Gradient wave background animation
- Bright, eye-catching
- Two buttons: primary action + secondary link

**CSS:** `css/components/cta-v1.css`

**Best for:** Action-oriented pages, program sign-ups, high-energy CTAs

#### CTA V2
**File: `CTA-V2.html`**

Softer, image-based design with glassmorphism.

**Style:**
- Background image with gradient overlay
- Glassmorphism button
- More inspiring/emotional tone

**CSS:** `css/components/cta-v2.css`

**Best for:** Storytelling pages, about sections, softer calls-to-action

Pick whichever matches the tone of your page.

---

### Old Components (Don't Use These)

These are kept for reference but shouldn't be used on new pages:
- `MainNavbar.html` - Old homepage navbar
- `Lead4LifeNavbar.html` - Old Lead4Life section navbar
- `LifeClubNavbar.html` - Old LifeClub navbar

We consolidated everything into the single `Navbar.html` which is more maintainable.

---

## How to Use Components

### Basic Copy-Paste

1. Open the component file you need (e.g., `Navbar.html`)
2. Copy the entire HTML content
3. Paste it into your page where needed
4. Make sure the required CSS files are linked in your `<head>`
5. Add any required JavaScript at the bottom of your page

### Example: Adding Navbar to a Page

```html
<!DOCTYPE html>
<html lang="en">
<head>
    <!-- Other head stuff -->
    <link rel="stylesheet" href="css/global.css">
    <link rel="stylesheet" href="css/sections/navbar.css">
</head>
<body>
    <!--
        Copy everything from Navbar.html and paste here
        (the navbar, mobile backdrop, and mobile menu overlay)
    -->

    <!-- Your page content -->

    <script src="js/navbar.js"></script>
</body>
</html>
```

### Path Adjustments

#### For Root Pages
Use components as-is. All paths are already correct.

#### For Subfolder Pages (lifeclub/, segments/)
You have two options:

**Option 1:** Use the special LifeClub footer
```html
<!-- Use FooterLifeClub.html - paths already adjusted -->
```

**Option 2:** Manually update paths
Add `../` to all paths:
```html
<!-- CSS -->
<link rel="stylesheet" href="../css/components/footer-v2.css">

<!-- Images -->
<img src="../assets/logos/lead4life.png">

<!-- Links -->
<a href="../index.html">Home</a>
```

---

## Required Files for Each Component

### Navbar
```html
<!-- CSS -->
<link rel="stylesheet" href="css/global.css">
<link rel="stylesheet" href="css/sections/navbar.css">

<!-- JS -->
<script src="js/navbar.js"></script>
```

### Footer V2
```html
<!-- CSS -->
<link rel="stylesheet" href="css/components/footer-v2.css">

<!-- Icons (if not already included) -->
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.3/font/bootstrap-icons.min.css">
```

### CTA V1
```html
<link rel="stylesheet" href="css/components/cta-v1.css">
```

### CTA V2
```html
<link rel="stylesheet" href="css/components/cta-v2.css">
```

---

## Component Customization

### Adding Active State to Navbar
The navbar doesn't automatically know which page you're on. Add the `active` class manually:

```html
<!-- If you're on the programs page: -->
<li><a href="programs.html" class="navbar-link active">Programs</a></li>
```

### Customizing CTA Text
Just edit the text content in the component HTML. The styling will adapt automatically.

```html
<!-- Change this -->
<h2 class="cta-title">Ready to Transform Lives?</h2>

<!-- To this -->
<h2 class="cta-title">Your Custom CTA Title</h2>
```

### Updating Footer Links
Edit the links in the footer HTML to add/remove pages or change URLs. The styling stays the same.

---

## Mixing Component Versions

**Don't do this:**
```html
<!-- Using both footer versions on same page -->
<link rel="stylesheet" href="css/components/footer.css">
<link rel="stylesheet" href="css/components/footer-v2.css">
```

**Do this:**
```html
<!-- Pick one version and stick with it -->
<link rel="stylesheet" href="css/components/footer-v2.css">
```

Same goes for CTAs - pick V1 or V2, not both.

---

## Common Mistakes

### Missing Mobile Menu
The navbar has THREE parts:
1. The navbar itself (`<nav class="navbar">`)
2. The mobile backdrop (`<div class="mobile-menu-backdrop">`)
3. The mobile menu (`<div class="mobile-menu-overlay">`)

If you only copy the `<nav>` part, the mobile menu won't work. Copy all three sections.

### Forgetting Global CSS
Many components rely on CSS variables defined in `global.css`. Always include it:

```html
<link rel="stylesheet" href="css/global.css"> <!-- First! -->
<link rel="stylesheet" href="css/sections/navbar.css">
```

### Wrong Paths in Subfolders
If images or CSS aren't loading on a subfolder page, you probably forgot the `../`:

```html
<!-- Wrong -->
<img src="assets/logos/lead4life.png">

<!-- Right -->
<img src="../assets/logos/lead4life.png">
```

---

## Component Dependencies

Some components need others to work properly:

- **Navbar** needs `global.css` (for CSS variables)
- **Footer V2** needs Bootstrap Icons (for social icons)
- **All components** need their specific CSS files

Check the "Required Files" section for each component above.

---

## Quick Reference

| Need this? | Use this file | CSS Required | JS Required |
|------------|--------------|--------------|-------------|
| Navbar | Navbar.html | global.css, navbar.css | navbar.js |
| Footer (new pages) | FooterV2.html | footer-v2.css | None |
| Footer (old pages) | Footer.html | footer.css | None |
| Footer (LifeClub) | FooterLifeClub.html | footer-v2.css | None |
| CTA (energetic) | CTA-V1.html | cta-v1.css | None |
| CTA (soft) | CTA-V2.html | cta-v2.css | None |

---

## More Help

- **Quick Start Guide:** `QUICK_START.md` - Fast reference for setting up components
- **Main README:** `../README.md` - Full project documentation
- **Implementation Summary:** `../IMPLEMENTATION_SUMMARY.md` - Deep dive into how everything works

---

That's it! Components are meant to make your life easier. Copy, paste, and customize as needed. When in doubt, look at how existing pages use them (like `contact.html` or `programs.html`).
