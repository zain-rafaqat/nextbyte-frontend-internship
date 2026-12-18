# Quality Checklist (Week 6)

Accessibility and quality checks for all 4 pages (`index.html`, `about.html`, `projects.html`, `contact.html`).

## Accessibility

- [x] Page language set (`<html lang="en">`) and every page has a unique `<title>`
- [x] Landmarks used: `header`, `nav` (with `aria-label`), `main`, `footer`
- [x] "Skip to main content" link at the top of every page (visible when focused)
- [x] Heading order is correct: one `h1` per page, no skipped levels
- [x] Images have `alt` attributes. The logo sits next to the text "Zain Rafaqat", so it is decorative and uses `alt=""` to avoid repeating the name for screen readers
- [x] Every form field has a visible `<label>` linked with `for`/`id`
- [x] Form fields marked required (`required`, `aria-required`) with a visible "All fields are required" note
- [x] Form errors are linked to fields (`aria-describedby`), announced (`aria-live`), and fields get `aria-invalid`
- [x] All controls work with the keyboard: links, menu button, theme button, accordion buttons, form
- [x] Visible focus state on links, buttons and form fields (light ring on the purple areas)
- [x] Menu button uses `aria-expanded`; Escape closes the menu and returns focus to the button
- [x] Accordion buttons use `aria-expanded` and `aria-controls`
- [x] Current page marked with `aria-current="page"` in the navigation
- [x] Smooth scrolling is turned off for users who prefer reduced motion
- [x] Text colors chosen for readable contrast in both light and dark theme (muted text, success and error messages, and hero label were darkened/lightened in Week 6)

## Quality

- [x] No JavaScript errors in the page scripts (tested with a simulated browser)
- [x] Menu, theme toggle, accordion and form validation (empty and valid submit) tested
- [x] No broken internal links, missing images or bad in-page anchors
- [x] Layout overflow fix: header controls wrap on very small screens, grids use `minmax(0, 1fr)`
- [x] Automated accessibility scan (axe-core) on all 4 pages: 0 violations (the color contrast rule is not supported in that tool, so contrast was checked by hand)

## Manual checks to repeat in the browser

- [ ] Press **Tab** through each page and confirm the focus ring is always visible
- [ ] Resize to 320px, 375px, 768px and 1280px: no horizontal scroll
- [ ] Open DevTools Console on each page: no red errors
- [ ] Run Lighthouse (Accessibility and Best Practices) and record the scores below

| Page | Accessibility | Best Practices |
|------|---------------|----------------|
| index.html | 100 | 96 |
| about.html | 100 | 96 |
| projects.html | 100 | 96 |
| contact.html | 100 | 96 |
