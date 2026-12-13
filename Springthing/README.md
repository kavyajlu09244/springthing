# Spring Thing 🌷 — Small Vendor Website

A 4-page website for **Spring Thing**, a fictional neighborhood flower & plant studio.
Built with HTML, one external CSS file (flexbox layouts), and a little optional JavaScript.

**Live site:** `https://<your-github-username>.github.io/spring-thing/` ← replace after publishing

## Pages
| Page | File | What's on it |
|---|---|---|
| Home | `index.html` | Menu, banner (hero), features, about preview, featured products, testimonial, footer |
| About | `about.html` | Story, values, process steps, opening hours |
| Shop (work/products) | `shop.html` | 6 products with prices + 2 workshops, "Order" buttons |
| Contact | `contact.html` | Contact details, order form with validation, FAQ |

## Folder structure
```
Springthing/
├── index.html  about.html  shop.html  contact.html
├── css/style.css        ← all styling (external stylesheet)
├── js/main.js           ← mobile menu, form validation, product pre-select
├── images/              ← SVG illustrations (all have alt text in the HTML)
└── docs/
    ├── PLAN.md              ← topic, client brief, sketches/wireframes
    ├── AI-PROCESS-NOTE.md   ← bonus: AI process note + sample prompts
    └── CHECKLIST.md         ← final checklist, demo script, code talking points
```

## Run it locally (VS Code + Live Server)
1. Open the `Springthing` folder in VS Code.
2. Install the **Live Server** extension (by Ritwick Dey) if you don't have it.
3. Right-click `index.html` → **Open with Live Server**.
4. Test phone size: press `F12` in Chrome → click the device icon (Ctrl+Shift+M).

## Publish on GitHub Pages (no Git install needed)
1. Sign in at <https://github.com> → **New repository** → name it `spring-thing` → **Public** → *Create repository*.
2. On the new repo page click **uploading an existing file**.
3. Open the `Springthing` folder in File Explorer, select **everything inside it** (the 4 HTML files + `css`, `js`, `images`, `docs` folders) and drag it into the browser. `index.html` must be at the top level, not inside another folder.
4. Click **Commit changes**.
5. Go to **Settings → Pages**. Under *Build and deployment* choose **Deploy from a branch**, branch **main**, folder **/(root)** → **Save**.
6. Wait 1–2 minutes and refresh. Your link appears at the top: `https://<username>.github.io/spring-thing/`.
7. Open the link, click every menu item, and paste the link into this README and your submission.

> Tip: file names on GitHub Pages are **case-sensitive**. All file names here are lowercase, so links work.

## Credits
- Illustrations: original SVGs made for this project.
- Fonts: [Fraunces](https://fonts.google.com/specimen/Fraunces) and [Nunito Sans](https://fonts.google.com/specimen/Nunito+Sans) from Google Fonts.
- Spring Thing, its address, phone and email are fictional (the `.example` email domain is reserved for examples).
