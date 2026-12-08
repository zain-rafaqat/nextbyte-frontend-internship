# NextByte Frontend Internship

Project repository for the **NextByte Studio Frontend Web Development** remote internship (8 weeks).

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

## Folder Structure

```
nextbyte-frontend-internship/
├── index.html
├── style.css
├── script.js
├── README.md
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
    └── week4-mobile-menu.png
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
| 5 | Multi-Page Website | Pending |
| 6 | Accessibility and Quality | Pending |
| 7 | Capstone Build | Pending |
| 8 | Final Polish and Presentation | Pending |

## Author

Zain Rafaqat, Skipes Interactive
