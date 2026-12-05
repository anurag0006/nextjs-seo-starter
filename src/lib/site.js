/**
 * Single source of truth for site-wide SEO settings.
 * Every canonical URL, Open Graph tag, JSON-LD @id, sitemap entry, robots.txt
 * and llms.txt line is built from these values, so change them here only.
 */
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://www.acmestudio.example").replace(/\/$/, "");

export const siteConfig = {
  name: "Acme Studio",
  // Default <title> for pages that don't set their own.
  title: "Acme Studio | Web Design and SEO for Small Businesses",
  description:
    "Acme Studio is a fictional web design and SEO studio used to demonstrate production SEO patterns in Next.js: structured data, sitemaps, robots.txt and llms.txt.",
  url: SITE_URL,
  locale: "en_US",
  language: "en-US",
  // Used for <meta name="author"> and as the default Article author.
  author: { name: "Sam Rivera", url: `${SITE_URL}/about` },
  logoPath: "/logo.png",
  ogImagePath: "/og-image.png",
  ogImageAlt: "Acme Studio - web design and SEO",
  twitterHandle: "",
  foundingDate: "2020",
  // Profiles that represent the same organization (sameAs). Use real, public URLs only.
  sameAs: ["https://github.com/acme-studio-example"],
  nav: [
    { name: "Home", path: "" },
    { name: "Services", path: "/services" },
    { name: "Blog", path: "/blog" },
    { name: "About", path: "/about" },
  ],
};

/**
 * Absolute URL for a site path ("" or "/about"). Leaves absolute URLs unchanged.
 * The home page always ends in "/" so it matches what browsers and crawlers request.
 */
export function getAbsoluteUrl(path = "") {
  if (/^https?:\/\//.test(path)) return path;
  if (!path || path === "/") return `${SITE_URL}/`;
  return `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;
}

/** Cache header for generated text routes (sitemaps, robots.txt, llms.txt). */
export const TEXT_CACHE_CONTROL = "public, max-age=0, s-maxage=3600, stale-while-revalidate=86400";
