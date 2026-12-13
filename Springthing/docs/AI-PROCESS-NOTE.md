# AI Process Note (Bonus)

**Project:** Spring Thing — small vendor website
**AI tool used:** Claude Code (Anthropic) inside VS Code
**Design link:** _add your Figma / Figma Make link here if you make one_

> ✏️ Edit this note so it matches what *you* actually did: add your own review steps, changes you made, and what you learned.

## 1. Process
| Step | What I did | What the AI did |
|---|---|---|
| Pick | Chose a small-vendor topic (flower shop) that matched my project name | Suggested a client brief: goal, audience, pages, content |
| Sketch | Reviewed the wireframes and sitemap | Drew ASCII wireframes for desktop + mobile (`docs/PLAN.md`) |
| Structure | Checked every page has menu, banner, about, products, contact, footer | Wrote semantic HTML for 4 pages + SVG illustrations |
| Style | Reviewed colors/fonts and the flexbox layout | Wrote one external CSS file with flexbox + 3 breakpoints |
| JavaScript | Tested the menu and form | Wrote optional JS: mobile menu, form validation, product pre-select |
| Test | Clicked every link in Live Server; tested phone view in DevTools | Ran an automatic check of links, anchors and alt text (0 problems) and screenshots at desktop and 390px phone width |
| Publish | Uploaded to GitHub Pages and checked the live link | Wrote step-by-step publish instructions |

## 2. Sample prompts
**Main prompt (what I gave the AI):**
> "Build and host a working website. Topic: portfolio, small vendor or college. Single page or 3–5 pages. Must include menu, banner, about, work or products, contact and footer. HTML with external CSS, flexbox, image alt text and working links. Plan all and execute one by one, step by step."

**Follow-up prompts that are useful:**
> "Explain how the `.cards` flexbox layout wraps from 3 columns to 1 column."
> "Make the navigation turn into a hamburger menu under 768px, but keep the links usable if JavaScript is off."
> "Check that every image has descriptive alt text and every link points to a real file."

## 3. Responsive design approach
- **Mobile-friendly flexbox:** cards use `flex: 1 1 300px`, so they shrink and wrap on their own.
- **Breakpoints:** `900px` (stack hero/split/contact layouts), `768px` (hamburger menu), `480px` (full-width buttons, tighter padding).
- **Accessibility:** alt text on every image, `aria-expanded` on the menu button, visible focus outlines, `prefers-reduced-motion` support, form errors announced with `aria-live`.

## 4. Reflection (fill in)
- What the AI did well: _…_
- What I had to fix or change: _…_
- What I learned about HTML/CSS/flexbox: _…_
- How I checked that I understand the code: I can explain the header flexbox, the card wrapping, the media queries, and the form validation (see `CHECKLIST.md` → talking points).
