/**
 * Example blog posts. In a real project these would come from Markdown files
 * or a CMS; the SEO wiring (Article schema, sitemap lastmod, llms.txt) stays the same.
 * Dates are ISO 8601. Update `updated` only when the content really changes.
 */
export const posts = [
  {
    slug: "json-ld-structured-data-nextjs",
    title: "How to Add JSON-LD Structured Data to a Next.js Site",
    description:
      "A practical guide to adding JSON-LD structured data in Next.js: one @graph per page, stable @id values and builders for Organization, WebSite, BreadcrumbList and Article.",
    published: "2026-01-12",
    updated: "2026-03-02",
    section: "Technical SEO",
    tags: ["Next.js", "JSON-LD", "Structured data"],
    image: "/og-image.png",
    body: [
      {
        heading: "Why use a single @graph",
        paragraphs: [
          "Search engines read every JSON-LD block on a page, but separate blocks can't reference each other unless they share @id values. Putting every node in one @graph, with stable @id URLs, lets the Article point to its publisher and the WebPage point to its breadcrumb without repeating data.",
        ],
      },
      {
        heading: "Stable @id values",
        paragraphs: [
          "Use the canonical URL plus a fragment, such as https://example.com/#organization or https://example.com/blog/post#article. The fragment never changes, so the same entity is recognised across every page of the site.",
        ],
      },
      {
        heading: "Validate before you ship",
        paragraphs: [
          "Run each page template through Google's Rich Results Test and the Schema.org validator. Fix errors first, then warnings that apply to rich results you want.",
        ],
      },
    ],
  },
  {
    slug: "sitemap-robots-llms-txt-nextjs",
    title: "Sitemaps, robots.txt and llms.txt in the Next.js Pages Router",
    description:
      "Generate a sitemap index, child sitemaps, robots.txt and llms.txt in the Next.js Pages Router with getServerSideProps, from the same data that renders your pages.",
    published: "2026-02-20",
    updated: "2026-02-20",
    section: "Technical SEO",
    tags: ["Next.js", "Sitemap", "robots.txt", "llms.txt"],
    image: "/og-image.png",
    body: [
      {
        heading: "Generate files from page data",
        paragraphs: [
          "When sitemaps are built from the same data files that render pages, a new page appears in the sitemap the moment it goes live, and a removed page disappears with it.",
        ],
      },
      {
        heading: "Use a sitemap index",
        paragraphs: [
          "A sitemap index with one child sitemap per content type makes Search Console coverage reports easier to read, because you can see at a glance which group of pages has indexing problems.",
        ],
      },
      {
        heading: "Add llms.txt for AI assistants",
        paragraphs: [
          "llms.txt is a short Markdown summary of the site with links to the most useful pages. It is a proposed convention, not a ranking factor, but it is cheap to generate and gives AI assistants a clean map of your content.",
        ],
      },
    ],
  },
];

export const getPost = (slug) => posts.find((p) => p.slug === slug) || null;
export const postPath = (post) => `/blog/${post.slug}`;
