// The site's link preview picture (public/og-image.png) - its address with a version. Social sites (LinkedIn, Facebook,
// X) cache a picture by its address, so a new og-image.png needs a new version here, or they keep the old one
// (2026-12-23). Used by astro.config.mjs (the docs) and layouts/Site.astro (the product pages).
export const OG_IMAGE_PATH = "/og-image.png?v=2026-12-22";
// A page's own link preview picture is a JPEG (lib Site.astro): a transparent render (the boards) would turn
// black - it is laid on the site's light background instead (2026-12-23)
export const OG_BACKGROUND = "#f6f8fa";
