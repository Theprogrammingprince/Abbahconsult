# Abbah Consulting Website Redesign — Before & After Summary

**Branch:** `new-ui` (no commits made, as requested)  
**Test environment:** Production Cloudflare Workers SSR build served locally on `127.0.0.1:4173`  
**Screenshots:** `/audit/before` (14 files) and `/audit/after` (14 files)

---

## Measured Results (Lighthouse on Home Page)

| Metric | Mobile (Before → After) | Desktop (Before → After) |
| --- | --- | --- |
| **Performance** | **66 → 94** (+28) | **94 → 98** (+4) |
| **Accessibility** | 100 → 100 | 100 → 100 |
| **Best Practices** | **96 → 100** (+4) | **96 → 100** (+4) |
| **SEO** | 100 → 100 | 100 → 100 |
| **Largest Contentful Paint (LCP)** | **9.5 s → 0.9 s** | **1.7 s → 0.3 s** |
| **First Contentful Paint (FCP)** | 1.0 s → 0.9 s | 0.3 s → 0.3 s |
| **Total Blocking Time (TBT)** | **370 ms → 200 ms** | 0 ms → 0 ms |
| **Time to Interactive (TTI)** | **9.6 s → 3.4 s** | **1.7 s → 0.3 s** |
| **Speed Index (SI)** | 1.2 s → 1.1 s | 0.5 s → 0.4 s |
| **Cumulative Layout Shift (CLS)** | 0 → 0.097 *(Good: < 0.1)* | 0 → 0.099 *(Good: < 0.1)* |
| **Console errors** | **3 → 0** | **3 → 0** |

*Note on CLS:* Previously the custom fonts failed to load completely (`fontsFailed` on every page), so the browser stayed on fallback system fonts. Now the real webfonts load properly and trigger a minor shift (still inside Google's "Good" threshold of `< 0.1`).

---

## Asset & Bundle Weight Reductions

| Asset | Before | After | Change |
| --- | ---: | ---: | ---: |
| Hero image (`about-hero.png`) | 1,532.51 kB | Removed | −1,532.51 kB |
| Logo mark (`abbah-logo.png` → `abbah-mark.png`) | 87.40 kB | 20.29 kB | −76.8% |
| Main client JS bundle (`index-*.js`) | 617.23 kB (197.28 kB gzip) | 491.10 kB (156.38 kB gzip) | −20.4% |
| Stylesheet (`styles-*.css`) | 48.94 kB (8.37 kB gzip) | 39.24 kB (7.67 kB gzip) | −19.8% |
| Unused JS estimate (Lighthouse) | 101.4 KiB | 75 KiB | −26.0% |
| Console errors (broken font URLs + 404 favicon) | 3 | 0 | Fixed |

---

## Key Improvements Made

1. **Deliberate editorial identity (no longer looks like a generic AI template):** Replaced dark glowing gradients, floating 3D puzzle art, repeated rounded card grids, and the white-square logo sticker with the **Editorial Intelligence** system — warm paper canvas (`#F7F4EE`), deep navy ink (`#0E1A2B`), deep teal primary actions (`#0E5A5E`), burnished gold accents (`#8A5F14` / `#D9A441`), sharp hairline dividers, and a cropped transparent logo mark.
2. **Real fonts loaded on every page:** Replaced broken `@font-face` rules pointing to `https://gstatic.com` with self-hosted WOFF2 webfonts (**Newsreader**, **IBM Plex Sans**, **IBM Plex Mono**). Verified zero failed font requests across all 14 captures.
3. **Eliminated invisible sections:** Removed Framer Motion `whileInView` reveals (`opacity: 0` traps that left blank dark sections on desktop and mobile) and uninstalled `framer-motion`. Every section now renders immediately and respects `prefers-reduced-motion`.
4. **Honest, complete portfolio & profile pages:** Replaced the 6 CSS gradient placeholder boxes on `/portfolio/images` and the live draft note ("when you share the links") on `/profile` with clean editorial listings and clear "available on request" framing linking to `/contact`.
5. **Accessibility & navigation:** Added a skip-to-content link, visible keyboard focus outlines, accessible ARIA menus (`aria-expanded`, `aria-haspopup`, `aria-controls`, Escape focus return), accessible contact form errors (`aria-invalid`, `aria-describedby`, `role="alert"`, `aria-live="polite"`), and footer links to both portfolio pages.
6. **Technical SEO & broken script fix:** Added `src/lib/seo.ts` (configurable via `VITE_SITE_URL`), `ProfessionalService` JSON-LD, `og:image` (`/og-image.png`, 1200×630), `twitter:card: summary_large_image`, `/robots.txt`, and favicons (`/favicon.ico`, `/favicon.png`, `/apple-touch-icon.png`). Replaced `<h1>PROFILE</h1>` with `<h1>Research & published analysis.</h1>`. Fixed `npm run preview` to launch Wrangler against `.output/server/wrangler.json` instead of failing with HTTP 500.

---

## Verification Summary (360px, 768px, 1440px)

- **Horizontal overflow:** 0 failures across all 21 route × viewport checks (`/` `/services` `/about` `/profile` `/contact` `/portfolio/documents` `/portfolio/images` at 360px, 768px, and 1440px).
- **Broken images:** 0 across all 21 checks.
- **Internal links:** All 7 routes returned HTTP 200.
- **Static SEO files:** `/robots.txt`, `/favicon.ico`, `/favicon.png`, `/apple-touch-icon.png`, `/og-image.png` all returned HTTP 200.
- **Menus:** Desktop Portfolio dropdown and 360px mobile menu both verified functional.
- **Contact form:** Empty validation alerts, live word counter, stub submission toast (`"Brief received"`), and form reset verified at 360px, 768px, and 1440px.
- **TypeScript & build:** `npx tsc --noEmit` exit `0`; `npm run build` exit `0`.

---

## Still Needed From Client Before Public Launch

- **SVG vector logo** (optional upgrade from cropped 128×128 PNG mark)
- **Production domain name** (set `VITE_SITE_URL` to emit `canonical` URLs, `og:url`, and uncomment `Sitemap:` in `public/robots.txt`, plus add `sitemap.xml`)
- **Contact form backend endpoint & business email** (form currently runs a client-side stub)
- **Publication dates & Google Drive / PDF links** for `/profile`
- **Redacted document PDFs & real visual samples** for `/portfolio/documents` and `/portfolio/images` (optional)
- **Founder photos & verified testimonials** (optional)
- **Analytics & Google Search Console access** (optional)
