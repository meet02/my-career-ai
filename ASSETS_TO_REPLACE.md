# Asset Files to Replace

This document lists all placeholder asset files that should be replaced with your actual images and documents.

## Required Replacements

### 1. Logo
**File:** `public/assets/logo.svg` (or `public/assets/logo.png`)
- **Current:** Placeholder SVG with "MA" initials
- **Replace with:** Your professional logo (SVG or PNG)
- **Recommended size:** 120x120px minimum, transparent background
- **Usage:** Header logo, favicon

### 2. Portrait/Profile Photo
**File:** `public/assets/portrait.png` (or `public/assets/portrait.jpg`)
- **Current:** Placeholder SVG
- **Replace with:** Professional headshot or portrait photo
- **Recommended size:** 480x560px (or similar aspect ratio)
- **Format:** PNG or JPG
- **Usage:** Hero section on homepage

### 3. Resume PDF
**File:** `public/assets/meet_aghera_resume_cv_v1.pdf`
- **Current:** Minimal placeholder PDF
- **Replace with:** Your actual resume/CV PDF
- **Format:** PDF
- **Usage:** Resume download page (`/resume`)

### 4. Project Screenshots/Images

Replace the placeholder SVG files in each project folder with actual screenshots or mockups:

#### Stact AI
- **File:** `public/assets/projects/stact-ai/1.png` (or `.jpg`)
- **Current:** Placeholder SVG
- **Replace with:** Screenshot of Stact AI platform, dashboard, or key feature
- **Recommended size:** 800x480px or 16:9 aspect ratio

#### Enactify
- **File:** `public/assets/projects/enactify/1.png` (or `.jpg`)
- **Current:** Placeholder SVG
- **Replace with:** Screenshot of Enactify document platform
- **Recommended size:** 800x480px or 16:9 aspect ratio

#### Online Exam Portable
- **File:** `public/assets/projects/online-exam/1.png` (or `.jpg`)
- **Current:** Placeholder SVG
- **Replace with:** Screenshot of exam platform interface
- **Recommended size:** 800x480px or 16:9 aspect ratio

#### Esther's Influencer Commerce
- **File:** `public/assets/projects/esther/1.png` (or `.jpg`)
- **Current:** Placeholder SVG
- **Replace with:** Screenshot of influencer platform
- **Recommended size:** 800x480px or 16:9 aspect ratio

#### QuickRide
- **File:** `public/assets/projects/quickride/1.png` (or `.jpg`)
- **Current:** Placeholder SVG
- **Replace with:** Screenshot of ride-hailing app
- **Recommended size:** 800x480px or 16:9 aspect ratio

#### TogoExpress
- **File:** `public/assets/projects/togoexpress/1.png` (or `.jpg`)
- **Current:** Placeholder SVG
- **Replace with:** Screenshot of food delivery platform
- **Recommended size:** 800x480px or 16:9 aspect ratio

## Optional Enhancements

### Additional Project Images
You can add more images per project (e.g., `2.png`, `3.png`) and update the `images` array in `src/data/site.ts` for each project.

### Favicon
**File:** `src/app/favicon.ico`
- Replace with your logo or a custom favicon
- **Recommended size:** 32x32px or 16x16px

### Social Media Images
Consider adding Open Graph images for better social sharing:
- `public/og-image.png` (1200x630px recommended)

## How to Update

1. **Replace files directly:** Overwrite the placeholder files in `public/assets/` with your actual assets
2. **Update file paths if needed:** If you use different filenames, update the paths in `src/data/site.ts`
3. **Optimize images:** Use tools like ImageOptim, TinyPNG, or Next.js Image Optimization
4. **Test:** Run `npm run dev` and verify all images load correctly

## Image Optimization Tips

- Use WebP format for better compression (Next.js will serve optimized versions)
- Keep file sizes under 500KB per image when possible
- Use appropriate dimensions (don't use 4K images for thumbnails)
- Consider using Next.js `<Image>` component for automatic optimization

## Notes

- All placeholder SVGs are lightweight and will work until replaced
- The site will function with placeholders, but replacing them will make it look professional
- Ensure all images are properly licensed for use on your portfolio site

