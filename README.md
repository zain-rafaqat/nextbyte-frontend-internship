# NextByte Frontend Internship

Project repository for the **NextByte Studio Frontend Web Development** remote internship (8 weeks).

**Live Demo:** https://zain-rafaqat.github.io/nextbyte-frontend-internship/

## Project Purpose

This repository contains my weekly work for the internship. The goal is to build responsive, accessible and polished user interfaces using HTML, CSS and JavaScript. The project grows week by week into a complete multi-page portfolio website.

## Week 1: Semantic HTML and Project Setup

- Created this GitHub repository
- Built a semantic multi-section page using `header`, `nav`, `main`, `section`, `article` and `footer`
- Added this README

## Week 2: CSS Foundations and Layout

- Added `style.css` with a color palette, typography and spacing scale using CSS variables
- Created reusable classes (`.container`, `.card`, `.section`)
- Used Flexbox (header, navigation, skills) and CSS Grid (projects)

## Week 3: Responsive Website

- Turned the page into a responsive landing page: **navigation, hero section, features ("What I Do"), projects, skills, contact and footer**
- Used a **mobile-first** approach: base styles are for phones, and media queries add layout for larger screens
- Added call-to-action buttons in the hero section

### Breakpoints

| Device | Width | Layout |
|--------|-------|--------|
| Phone | up to 767px | Stacked header and nav, 1-column grids, stacked hero buttons |
| Tablet | 768px and up | Header in one row, 2-column grids, buttons side by side |
| Desktop | 1024px and up | 3-column grids, larger heading and hero spacing |

### Responsive Checks

Tested using browser DevTools (F12, then device toolbar):

| Width | Device | Check | Result |
|-------|--------|-------|--------|
| 375px | Phone | No horizontal scroll, nav wraps, cards stacked | Pass |
| 768px | Tablet | Header in one row, 2-column grids | Pass |
| 1280px | Desktop | 3-column grids, content centered | Pass |

## Week 4: JavaScript Interactions

Added `script.js` with four interactions:

1. **Mobile navigation:** a Menu button opens and closes the nav on phones (`aria-expanded` is updated)
2. **Theme toggle:** switches between light and dark theme, and remembers the choice using `localStorage`
3. **FAQ accordion:** click a question to show or hide its answer
4. **Contact form validation:** checks name (min 2 characters), email (valid format) and message (min 10 characters)
   - Invalid input: red border and a clear error message under the field
   - Valid input: green border
   - Valid submit: success message (demo form, no data is sent anywhere)

The page still works without JavaScript (the menu stays visible).

## Week 5: Multi-Page Website

Split the single page into **4 linked pages** that share the same header, navigation, footer, colors, spacing and components:

| Page | File | Content |
|------|------|---------|
| Home | `index.html` | Hero, "What I Do", call-to-action |
| About | `about.html` | My story, skills, FAQ accordion |
| Projects | `projects.html` | Project cards (Grid) |
| Contact | `contact.html` | Contact details and validated form |

- The current page is highlighted in the navigation (`aria-current="page"`)
- Added a shared logo image (`images/logo.svg`) with alt text, also used as the favicon
- `script.js` is shared by all pages; the form code only runs on the contact page

### Link and Image Check

Checked every internal link, anchor and image on all 4 pages:

| Check | Result |
|-------|--------|
| Internal page links (`index`, `about`, `projects`, `contact`) point to existing files | Pass |
| Image paths (`images/logo.svg`) exist | Pass |
| All images have alt text | Pass |
| In-page anchors point to existing ids | Pass |

## Week 6: Accessibility and Quality

- Added a **skip link**, `aria-current` on the active nav link, and `aria-required` on form fields
- Made sure all controls work with the **keyboard**, with **visible focus states** (Escape closes the mobile menu)
- Checked **heading order** (one `h1` per page, no skipped levels) and image **alt text**
- Improved text **contrast** in light and dark theme
- Fixed possible **layout overflow** on very small screens (header controls now wrap)
- Respect `prefers-reduced-motion`
- Verified no JavaScript errors, no broken links, and no accessibility violations in an automated axe-core scan
- Full list in [QUALITY_CHECKLIST.md](QUALITY_CHECKLIST.md)

## Week 7: Capstone Build

Completed the responsive multi-page **portfolio website** using everything from Weeks 1 to 6.

- **Clear call to action:** "Let's Work Together" button in the hero, plus call-to-action sections on the Home, About and Projects pages
- **Working contact form demo:** name, email, topic and message with validation. On a valid submit it shows a summary of the message and a "Send with my email app" button that opens a ready-made email. No data is sent to any server, and there are no keys or private data in the code
- **Featured projects** on the home page, and project **tags** (Game / App) on the projects page
- **Footer navigation** on every page
- Re-tested: no JavaScript errors, no broken links, 0 accessibility violations in an automated scan, correct heading order

### Deployment

Deployed as a static site with **GitHub Pages** (free):

1. Repository, Settings, Pages
2. Source: "Deploy from a branch", branch `main`, folder `/ (root)`
3. Save and wait 1 to 2 minutes

Live link: https://zain-rafaqat.github.io/nextbyte-frontend-internship/

## Setup Steps

1. Clone the repository:
   ```bash
   git clone https://github.com/zain-rafaqat/nextbyte-frontend-internship.git
   ```
2. Open the folder:
   ```bash
   cd nextbyte-frontend-internship
   ```
3. Open `index.html` in any browser (double-click it, or use the VS Code Live Server extension).

No installation or build step is needed.

## Screenshots

### Week 1
![Week 1 desktop view](screenshots/week1-desktop.png)

### Week 2
![Week 2 desktop view](screenshots/week2-desktop.png)
![Week 2 mobile view](screenshots/week2-mobile.png)

### Week 3
![Week 3 phone view](screenshots/week3-phone.png)
![Week 3 tablet view](screenshots/week3-tablet.png)
![Week 3 desktop view](screenshots/week3-desktop.png)

### Week 4
![Week 4 form errors](screenshots/week4-form-errors.png)
![Week 4 form success](screenshots/week4-form-success.png)
![Week 4 dark theme](screenshots/week4-dark-theme.png)
![Week 4 mobile menu](screenshots/week4-mobile-menu.png)

### Week 5
![Week 5 home page](screenshots/week5-home.png)
![Week 5 about page](screenshots/week5-about.png)
![Week 5 projects page](screenshots/week5-projects.png)
![Week 5 contact page](screenshots/week5-contact.png)

### Week 6
![Week 6 skip link and focus state](screenshots/week6-focus.png)
![Week 6 Lighthouse scores](screenshots/week6-lighthouse.png)

### Week 7
![Week 7 home page](screenshots/week7-home.png)
![Week 7 contact form summary](screenshots/week7-contact.png)
![Week 7 live site](screenshots/week7-live.png)

## Folder Structure

```
nextbyte-frontend-internship/
├── index.html
├── about.html
├── projects.html
├── contact.html
├── style.css
├── script.js
├── QUALITY_CHECKLIST.md
├── README.md
├── images/
│   └── logo.svg
└── screenshots/
    ├── week1-desktop.png
    ├── week2-desktop.png
    ├── week2-mobile.png
    ├── week3-phone.png
    ├── week3-tablet.png
    ├── week3-desktop.png
    ├── week4-form-errors.png
    ├── week4-form-success.png
    ├── week4-dark-theme.png
    ├── week4-mobile-menu.png
    ├── week5-home.png
    ├── week5-about.png
    ├── week5-projects.png
    ├── week5-contact.png
    ├── week6-focus.png
    ├── week6-lighthouse.png
    ├── week7-home.png
    ├── week7-contact.png
    └── week7-live.png
```

## Tools Used

- HTML5
- CSS3 (Variables, Flexbox, Grid, Media Queries)
- JavaScript (DOM, events, form validation, localStorage)
- Git and GitHub
- VS Code

## Progress

| Week | Topic | Status |
|------|-------|--------|
| 1 | Semantic HTML and Setup | Done |
| 2 | CSS Foundations and Layout | Done |
| 3 | Responsive Website | Done |
| 4 | JavaScript Interactions | Done |
| 5 | Multi-Page Website | Done |
| 6 | Accessibility and Quality | Done |
| 7 | Capstone Build | Done |
| 8 | Final Polish and Presentation | Pending |

## Author

Zain Rafaqat, Skipes Interactive
