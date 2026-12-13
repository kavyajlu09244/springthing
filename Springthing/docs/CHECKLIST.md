# Final Checklist ✅

## Requirements
- [x] Topic: small vendor (Spring Thing flower studio)
- [x] Format: website of 4 pages (Home, About, Shop, Contact)
- [x] **Menu** on every page (`<header>` + `<nav>`), hamburger on phones
- [x] **Banner**: hero on Home, page banner on other pages
- [x] **About**: preview on Home + full `about.html`
- [x] **Work / Products**: 6 products + 2 workshops on `shop.html`
- [x] **Contact**: `contact.html` with details, `tel:` and `mailto:` links, form
- [x] **Footer** on every page
- [x] HTML with **external CSS** (`css/style.css`, linked in every `<head>`)
- [x] **Flexbox** for header, hero, cards, features, split sections, form, footer
- [x] **Alt text** on every `<img>`
- [x] **Working links**: automatic check found 0 broken links or anchors
- [x] JavaScript (optional): menu toggle, form validation, product pre-select, footer year
- [x] Responsive: 900px / 768px / 480px breakpoints

## Before you submit (do these yourself)
- [ ] Open with **Live Server**, click every menu and footer link on every page
- [ ] Click an **Order** button on Shop → Contact form opens with that product selected
- [ ] Submit the empty form → see error messages; fill it in → see the thank-you message
- [ ] DevTools phone view (Ctrl+Shift+M): hamburger opens/closes, nothing overflows
- [ ] Publish to GitHub Pages (see `README.md`) and test the **live link**
- [ ] Put the live link in `README.md`
- [ ] Edit `docs/AI-PROCESS-NOTE.md` reflection in your own words
- [ ] Record the screen demo (script below)
- [ ] Zip the master folder: right-click `Springthing` → *Send to* → *Compressed (zipped) folder*

## What to submit
1. Hosted link: https://kavyajlu09244.github.io/springthing/
2. `Springthing.zip`
3. Screen-recorded demo (Windows: **Win + Alt + R** with Xbox Game Bar, or **Snipping Tool → Record**)
4. Bonus: `docs/AI-PROCESS-NOTE.md` + design link (Figma) if you made one

---

## Demo script (about 2 minutes)
1. **Intro (10s):** "This is Spring Thing, a website for a small flower shop. It has 4 pages."
2. **Home (30s):** Show the menu, banner, buttons, features, about preview, featured products and testimonial. Scroll to the footer.
3. **About (15s):** Story, values, the 4-step process, opening hours.
4. **Shop (20s):** Product cards and workshops. Click **Order** on the Tulip Bouquet.
5. **Contact (25s):** The product is already selected. Submit empty to show the errors, then fill in the form and send to show the thank-you message. Open an FAQ.
6. **Responsive (20s):** DevTools phone view. Open and close the hamburger menu and show the cards stacking.
7. **Code (20s):** Show `style.css` (flexbox on `.navbar` and `.cards`, the media queries) and the GitHub Pages link.

---

## Talking points: be ready to explain your code
| Question | Answer |
|---|---|
| How is the CSS linked? | `<link rel="stylesheet" href="css/style.css">` in each page's `<head>`. One external file styles all pages. |
| How does the menu work? | `.navbar` is `display: flex` with `justify-content: space-between`: logo on the left, links on the right. `.nav-links` is also flex, so the links sit in a row. |
| How do cards wrap? | `.cards { display:flex; flex-wrap:wrap }` and each `.card { flex: 1 1 300px }`, which means "grow, shrink, start at 300px". When a row can't fit 300px cards, they move to the next line. |
| Why are prices aligned at the bottom? | The card is a flex column, and `.card-footer { margin-top:auto }` pushes it to the bottom. |
| How does it become mobile-friendly? | Media queries: under 900px, `flex-direction: column` stacks the hero, split and contact layouts. Under 768px the hamburger appears. |
| What does the JavaScript do? | (1) toggles the `open` class on the menu, (2) reads `?product=` from the URL to pre-select the dropdown, (3) checks name, email and message before showing a thank-you message, (4) sets the footer year. |
| Why the `js` class? | JS adds `class="js"` to `<html>`. The CSS only hides the phone menu when that class exists, so the links still work if JavaScript is off. |
| Why alt text? | Screen readers read it to blind users, and it shows if an image fails to load. It describes what the image shows. |
| What is the sticky footer? | `body` is a flex column with `min-height: 100vh` and `main { flex: 1 }`, so the footer stays at the bottom on short pages. |
| Why `aria-current="page"`? | It marks the current page for screen readers. CSS uses it to highlight the active menu link. |
