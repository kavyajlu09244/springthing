# Spring Thing — Project Plan

## Step 1 · Pick (Topic & Client Brief)

**Topic:** Small vendor — *Spring Thing*, a neighborhood flower & plant studio.

| Brief item | Details |
|---|---|
| **Client** | Spring Thing — a small, family-run flower & plant shop |
| **Goal** | Show seasonal products, build trust with the shop's story, and get customers to order or visit |
| **Audience** | Local residents, college students buying gifts, people planning small events |
| **Pages** | Home · About · Shop · Contact (4 pages) |
| **Content** | Banner with call-to-action, shop story & values, 6 products + 2 workshops, contact details, order form, FAQ |
| **Tone** | Warm, fresh, friendly, simple |

## Step 2 · Sketch

### Sitemap

```
            index.html (Home)
     ┌──────────┼──────────┐
 about.html  shop.html  contact.html
```
Every page shares the same **menu (header)** and **footer**.

### Wireframes (desktop)

**Home — index.html**
```
┌──────────────────────────────────────────────┐
│ [logo] Spring Thing      Home About Shop Contact │  ← menu (flex row)
├──────────────────────────────────────────────┤
│  BANNER                                       │
│  ┌───────────────────┐ ┌──────────────────┐   │
│  │ H1 headline       │ │  hero image      │   │  ← flex row
│  │ tagline           │ │  (tulips)        │   │
│  │ [Shop] [Contact]  │ │                  │   │
│  └───────────────────┘ └──────────────────┘   │
├──────────────────────────────────────────────┤
│  [feature] [feature] [feature]                │  ← flex row, wraps
├──────────────────────────────────────────────┤
│  ABOUT PREVIEW  [image] | text + link         │
├──────────────────────────────────────────────┤
│  FEATURED  [card] [card] [card]               │
├──────────────────────────────────────────────┤
│  testimonial quote                            │
├──────────────────────────────────────────────┤
│  FOOTER  brand | links | contact | social     │  ← flex row
└──────────────────────────────────────────────┘
```

**About — about.html**
```
│ page banner (title + intro)                   │
│ Our story: [image] | text                     │
│ Values: [card] [card] [card]                  │
│ Process: (1) → (2) → (3) → (4)                │
│ Visit us: hours | address                     │
```

**Shop — shop.html**
```
│ page banner                                   │
│ Products: [card][card][card]                  │
│           [card][card][card]   (img, name,    │
│                                 price, Order) │
│ Workshops: [card] [card]                      │
```

**Contact — contact.html**
```
│ page banner                                   │
│ [contact info box] | [order / message form]   │
│ FAQ (expandable)                              │
```

### Mobile sketch (< 768px)
```
┌──────────────┐
│ logo     [≡] │ ← menu button opens a stacked menu
├──────────────┤
│ H1           │
│ buttons      │
│ image        │ ← flex-direction: column
│ card         │
│ card         │
│ footer cols  │ ← stacked
└──────────────┘
```

### Style guide
| Token | Value | Use |
|---|---|---|
| Deep green | `#2f4a35` | Headings, header, footer |
| Sage | `#5f7f5a` | Buttons, accents |
| Blush | `#f4a6a0` | Highlights |
| Butter | `#f6d97a` | Small accents |
| Cream | `#fdf8f1` | Page background |
| Fonts | Fraunces (headings), Nunito Sans (body) | Google Fonts |

## Steps 3–6 (see the code)
- **Structure:** semantic HTML (`header`, `nav`, `main`, `section`, `footer`) in 4 pages
- **Style:** one external stylesheet `css/style.css`, flexbox layouts, media queries
- **JavaScript:** `js/main.js` — mobile menu, form validation, product pre-select, footer year
- **Test:** Live Server in Chrome + DevTools device mode; link/alt-text check (see `CHECKLIST.md`)
- **Publish:** GitHub Pages (see `README.md`)
