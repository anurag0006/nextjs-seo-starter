/**
 * Sitemap index + child sitemaps, generated from the same data that renders the pages.
 *
 *   /sitemap.xml            index of the child sitemaps below
 *   /sitemap-pages.xml      core pages and blog posts
 *   /sitemap-services.xml   service pages
 *
 * Static pages carry no <lastmod>: a date that changes on every request teaches
 * Google to ignore it. Posts use their real `updated` date.
 * <changefreq> and <priority> are left out because Google ignores them.
 */
import { posts, postPath } from "@/data/posts";
import { services, servicePath } from "@/data/services";
import { getAbsoluteUrl, siteConfig, TEXT_CACHE_CONTROL } from "@/lib/site";

const xml = (s) =>
  String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&apos;");

/** Only indexable, canonical URLs belong here: no redirects, no noindex pages, no 404s. */
export const pageUrls = () => [
  { path: "", images: [{ url: getAbsoluteUrl(siteConfig.ogImagePath), title: siteConfig.ogImageAlt }] },
  { path: "/about" },
  { path: "/services" },
  { path: "/blog", lastmod: latestPostDate() },
  ...posts.map((p) => ({ path: postPath(p), lastmod: p.updated || p.published })),
];

export const serviceUrls = () => services.map((s) => ({ path: servicePath(s) }));

function latestPostDate() {
  return posts.map((p) => p.updated || p.published).sort().pop();
}

export function urlsetXml(entries) {
  const hasImages = entries.some((e) => e.images?.length);
  const body = entries
    .map((e) => {
      const parts = [`    <loc>${xml(getAbsoluteUrl(e.path))}</loc>`];
      if (e.lastmod) parts.push(`    <lastmod>${e.lastmod}</lastmod>`);
      (e.images || []).forEach((img) => parts.push(`    <image:image>\n      <image:loc>${xml(img.url)}</image:loc>\n    </image:image>`));
      return `  <url>\n${parts.join("\n")}\n  </url>`;
    })
    .join("\n");
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"${hasImages ? ' xmlns:image="http://www.google.com/schemas/sitemap-image/1.1"' : ""}>
${body}
</urlset>
`;
}

export function indexXml(sitemaps) {
  return `<?xml version="1.0" encoding="UTF-8"?>
<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${sitemaps
  .map((s) => `  <sitemap>\n    <loc>${xml(getAbsoluteUrl(s.path))}</loc>${s.lastmod ? `\n    <lastmod>${s.lastmod}</lastmod>` : ""}\n  </sitemap>`)
  .join("\n")}
</sitemapindex>
`;
}

export const sitemapIndexEntries = () => [
  { path: "/sitemap-pages.xml", lastmod: latestPostDate() },
  { path: "/sitemap-services.xml" },
];

/** Writes a plain-text or XML body from getServerSideProps and ends the response. */
export function sendText(res, body, contentType = "application/xml; charset=utf-8") {
  res.setHeader("Content-Type", contentType);
  res.setHeader("Cache-Control", TEXT_CACHE_CONTROL);
  // Sitemaps and text files should be fetched, not shown in search results.
  res.setHeader("X-Robots-Tag", "noindex");
  res.write(body);
  res.end();
  return { props: {} };
}
