# Dr. Ajay Nainawasti, MBBS — Official Medical Portfolio

Clean, modular, SEO-optimized static frontend website for **Dr. Ajay Nainawasti, MBBS** (Nepal Medical Council Reg. No. **41972** · Medical Officer at **Dumre Basic Hospital**).

## Project Structure

```text
dr-ajay-portfolio/
├── index.html                    # Semantic HTML5 + JSON-LD Physician Schema + Open Graph SEO
├── sitemap.xml                   # XML Sitemap (with Google Image Sitemap extension)
├── robots.txt                    # Search crawler rules pointing to sitemap.xml
├── site.webmanifest              # Web App Manifest for mobile/search branding
├── css/
│   ├── variables.css             # Design tokens, color palette & typography resets
│   ├── hero.css                  # Full-screen Landing Page & 3-column architectural grid
│   └── sections.css              # Clinical experience, skills, education & footer styles
├── js/
│   ├── data.js                   # Structured clinical rotation data
│   └── main.js                   # ES module UI interactions (tabs, filters, copy, signature)
└── assets/
    ├── icons/
    │   └── favicon.svg           # (A)[N] geometric monogram favicon
    └── images/
        ├── hero-wide.jpg         # 3840 × 2160 widescreen hero photograph
        ├── hero-portrait.jpg     # 3000 × 4000 mobile/portrait hero photograph
        └── og-preview.jpg        # 1200 × 630 Open Graph / WhatsApp / LinkedIn share card
```

## Updating Your Custom Domain for SEO

Before publishing to your live domain, replace the placeholder domain `https://drajaynainawasti.com.np` with your actual domain in:
1. `index.html` (`canonical`, `og:url`, `og:image`, `twitter:image`, and `application/ld+json`)
2. `sitemap.xml` (`<loc>` and `<image:loc>`)
3. `robots.txt` (`Sitemap:` URL)

## Deployment

Upload or drag-and-drop `dr-ajay-portfolio/` directly to **Cloudflare Pages**, **Netlify**, **Vercel**, or **GitHub Pages** — zero backend or build step needed.
