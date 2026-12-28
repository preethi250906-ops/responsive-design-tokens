# Nova Dashboard — Responsive Design Tokens & Mobile-First CSS Architecture

A responsive dashboard demo built with semantic HTML, CSS custom properties, and a small amount of vanilla JavaScript. It demonstrates a reusable design-token system and a mobile-first layout across phone, tablet, laptop, and wide-desktop screens.

## Features

- Centralized design tokens in `:root` for brand colours, typography, spacing, radii, shadows, and layout widths.
- Responsive dashboard cards, project list, sidebar navigation, and activity feed.
- Mobile-first CSS with breakpoints at **320px, 768px, 1024px, and 1440px** (the 320px baseline is handled by the base styles and small-phone refinements).
- Light and dark theme variables (`body[data-theme="dark"]`). Click the top-right notification/theme control to preview the theme switch.
- Glass-like layered surfaces, subtle borders, soft shadows, and hover transitions.
- Reduced-motion support and horizontal-overflow prevention.
- No framework or build step required.

## Project structure

```text
responsive-design-tokens/
├── index.html
├── style.css
├── script.js
├── README.md
└── screenshots/
    ├── desktop.png
    └── mobile.png
```

## Run locally

1. Download or clone this repository.
2. Open `index.html` in a modern browser.
3. Resize the browser to check the responsive breakpoints.

No package installation is needed. Google Fonts are loaded from the web; system sans-serif fallbacks are provided by the browser if offline.

## Responsive breakpoints

| Viewport | Layout |
| --- | --- |
| 320px and above | Compact, single-column mobile layout |
| 768px and above | Four statistic cards and two-column content area |
| 1024px and above | Fixed-width navigation sidebar appears |
| 1440px and above | Wider spacing and content proportions |

## Design-token example

```css
:root {
  --color-brand: #6d5ce8;
  --font-body: 'DM Sans', sans-serif;
  --space-4: 1rem;
  --radius-md: 16px;
  --shadow-card: 0 8px 28px rgba(37, 33, 75, .045);
}
```

Change the values in `:root` to update the visual system consistently. Dark theme overrides are grouped under `body[data-theme="dark"]`.

## Proof / screenshots

See the `screenshots/` folder for desktop and mobile previews of the responsive dashboard.

## Technologies

- HTML5
- CSS3 (custom properties, Grid, Flexbox, media queries)
- Vanilla JavaScript
