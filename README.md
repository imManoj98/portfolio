# Manoj Salunke — Portfolio (2026)

Clean, modular static site extracted from `manoj_salunke_folio_26_v2.html`.

## Folder Structure

```text
manoj-salunke-portfolio/
├── index.html                  # Semantic HTML markup (cleaned of prototype export attributes)
├── README.md                   # Project structure & deployment notes
├── assets/
│   ├── icons/
│   │   ├── favicon.svg         # Extracted browser tab favicon
│   │   └── logo.svg            # Standalone brand monogram SVG
│   └── images/
│       └── hero-workspace.webp # Extracted & optimized hero image (WebP, 1376x768)
├── css/
│   └── styles.css              # Custom base styles, icon utility rules & reduced-motion support
└── js/
    ├── tailwind.config.js      # Design tokens (colors, typography, spacing, motion)
    ├── main.js                 # Application entrypoint
    ├── data/
    │   └── projects.js         # Featured projects data array
    └── modules/
        ├── work-stage.js       # Featured Work interactive tabs & scroll-linked runway
        ├── accordion.js        # Capabilities <details> Web Animations API accordion
        └── contact-form.js     # Contact form submission handler
```

## Local Preview & Deployment

- **Open locally:** Double-click `index.html` or run any local static server (e.g., `npx serve .` or `python3 -m http.server 8000`). Standard deferred scripts are used so interactive modules work even over `file://`.
- **Deploy:** Upload the folder directly to GitHub Pages, Netlify, Vercel, or Cloudflare Pages—no build step is required.

## Recommended Next Steps

1. **Self-host the remaining 5 external images:** Five images (`Digital product interface detail`, `Fleet Management`, `Mirana App`, `Backgammon Galaxy`, and the `About` portrait) currently reference external `lh3.googleusercontent.com` URLs from the original export. Save those images into `assets/images/` and update their `src` paths in `index.html` and `js/data/projects.js` so they never expire.
2. **Connect the contact form:** Point `#contact-form` in `index.html` / `js/modules/contact-form.js` to a form backend such as Formspree, Web3Forms, or Netlify Forms to receive real submissions.
3. **Optional production Tailwind build:** `js/tailwind.config.js` already includes `module.exports`, so you can compile a static CSS bundle with Tailwind CLI later without rewriting your design tokens.
