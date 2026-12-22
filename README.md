# AURELIA — Handbag Catalogue & Editorial Journal

> *A Little Romance in Every Detail.*

A romantic European editorial handbag catalogue and styling journal featuring seven timeless handbag categories (`Shoulder Bags`, `Crossbody Bags`, `Mini Bags`, `Structured Bags`, `Hobo Bags`, `Tote Bags`, and `Evening Bags`), indicative pricing in Indian Rupees (`₹`), private enquiry workflows (no fake checkout/payment gateway), and complete on-page & technical SEO implementation.

## Stack & Build Configuration

- **Framework:** React 19 + TypeScript + Vite 8 + Tailwind CSS v4
- **Icons:** `lucide-react`
- **Build Command:** `npm run build`
- **Output Directory:** `dist`
- **Dev Server:** `npm run dev` (port 3000)

## Pages & Clean Routes

- `/` — Homepage
- `/shop` — Handbag Catalogue (all 7 categories, search, sort, wishlist)
- `/shop/:slug` — Individual Product Detail Pages (9 handbags, INR pricing, specs, styling note)
- `/about` — About AURELIA
- `/journal` — The AURELIA Journal Index
- `/journal/choosing-the-perfect-handbag` — Complete Editorial Guide 1
- `/journal/day-to-night-styling` — Complete Editorial Guide 2 (based on original Stitch design)
- `/journal/seven-timeless-styles` — Complete Editorial Guide 3
- `/faq` — Comprehensive Q&A Accordion (7 topics)
- `/enquiry` — Dedicated Product Enquiry Form (with validation + Enquiry Bag attachment)
- `/contact` — Contact Form (with validation)

## GitHub & Vercel Deployment Instructions

1. **Push to GitHub:**
   ```bash
   git init
   git add .
   git commit -m "Build AURELIA handbag catalogue with full SEO implementation"
   git branch -M main
   git remote add origin https://github.com/<your-username>/<your-repo>.git
   git push -u origin main
   ```
2. **Deploy on Vercel:**
   - Sign in at [vercel.com](https://vercel.com) and click **Add New → Project**.
   - Import your GitHub repository.
   - Vercel automatically detects Vite (`vercel.json` is included for SPA rewrites and SEO headers):
     - **Framework Preset:** Vite
     - **Build Command:** `npm run build`
     - **Output Directory:** `dist`
   - Click **Deploy**.
3. **Post-Deployment SEO Updates:**
   - Replace `https://your-aurelia-domain.vercel.app` inside `public/robots.txt` and `public/sitemap.xml` with your live Vercel URL, commit, and push.
   - Verify `https://<your-domain>/robots.txt` and `https://<your-domain>/sitemap.xml` open directly at the root.
   - Submit the live sitemap in Google Search Console.
   - Optionally connect the `/enquiry` and `/contact` forms to Formspree, EmailJS, Web3Forms, or Resend to receive live email submissions.

See `SEO_AUDIT_REPORT.md` for the full verification table and off-page SEO strategy.
