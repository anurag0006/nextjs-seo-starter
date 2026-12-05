# Next.js SEO Starter: Structured Data, Sitemaps, robots.txt & llms.txt

This is a small, working Next.js 16 (Pages Router) starter that shows the SEO patterns production sites need: a reusable `<Seo>` component for titles, meta descriptions, canonical URLs, Open Graph and Twitter cards; a connected JSON-LD `@graph` with Organization, WebSite, BreadcrumbList, Service, FAQPage and Article (BlogPosting) schema; a sitemap index with child sitemaps; and generated `robots.txt` and `llms.txt` routes. Everything is built from one config file and plain data files, so new pages show up in the sitemap, structured data and `llms.txt` automatically. The example content is a fictional site called "Acme Studio".

Stack: Next.js 16, React 19, plain JavaScript, Tailwind CSS 3. No SEO libraries.

## Features

| Pattern | Where | Done |
| --- | --- | :---: |
| Title, meta description, canonical URL | `src/components/Seo.js` | ✓ |
| Open Graph and Twitter card tags | `src/components/Seo.js` | ✓ |
| Robots meta (`index`/`noindex`, `max-image-preview:large`) | `src/components/Seo.js` | ✓ |
| JSON-LD `@graph` with stable `@id` values | `src/lib/jsonld.js` | ✓ |
| Organization and WebSite schema on every page | `buildCoreNodes()` | ✓ |
| BreadcrumbList schema + visible breadcrumbs | `src/components/Breadcrumbs.js` | ✓ |
| Service schema | `src/pages/services/[slug].js` | ✓ |
| FAQPage schema + accessible `<details>` FAQ | `src/components/FaqList.js` | ✓ |
| Article (BlogPosting) schema + `article:*` meta | `src/pages/blog/[slug].js` | ✓ |
| Sitemap index + child sitemaps | `src/pages/sitemap*.xml.js` | ✓ |
| `robots.txt` with AI crawler rules | `src/pages/robots.txt.js` | ✓ |
| `llms.txt` for AI assistants | `src/pages/llms.txt.js` | ✓ |
| Real 404 status with `noindex` | `src/pages/404.js` | ✓ |
| Security headers, `noindex` on non-production hosts | `next.config.js` | ✓ |

## Quick start

```bash
git clone https://github.com/anurag0006/nextjs-seo-starter.git nextjs-seo-starter
cd nextjs-seo-starter
npm install
cp .env.example .env.local   # set NEXT_PUBLIC_SITE_URL to your domain
npm run dev
```

Open http://localhost:3000 and view the page source, or check:

- http://localhost:3000/sitemap.xml
- http://localhost:3000/robots.txt
- http://localhost:3000/llms.txt

Requires Node.js 20.9 or newer.

## Project structure

```
src/
  lib/site.js          siteConfig, SITE_URL, getAbsoluteUrl()
  lib/jsonld.js        JSON-LD builders (@graph with @id references)
  lib/sitemaps.js      sitemap XML builders and URL lists
  components/Seo.js    all <head> SEO tags
  components/FaqList.js, Breadcrumbs.js, Layout.js
  data/services.js     example service pages with FAQs
  data/posts.js        example blog posts
  pages/               index, about, services/, blog/, 404, sitemaps, robots.txt, llms.txt
```

## 1. One site config

Every absolute URL comes from `src/lib/site.js`, so canonicals, Open Graph URLs, JSON-LD `@id` values and sitemap entries can never disagree.

```js
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://www.acmestudio.example").replace(/\/$/, "");

export function getAbsoluteUrl(path = "") {
  if (/^https?:\/\//.test(path)) return path;
  if (!path || path === "/") return `${SITE_URL}/`;
  return `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;
}
```

## 2. The `<Seo>` component

One component per page sets the title, description, canonical, Open Graph, Twitter and JSON-LD tags.

```jsx
<Seo
  title="About Acme Studio | Small Business Web Design and SEO Team"
  description="Acme Studio is a small web design and SEO team..."
  path="/about"
  jsonLd={buildPageJsonLd({ path: "/about", title, description, type: "AboutPage", breadcrumbs })}
/>
```

- The canonical is built from `path`, never from the request URL, so query strings and tracking parameters don't create duplicates.
- `noindex` pages (like the 404) get `noindex, follow` and **no canonical**, because the two signals conflict.
- JSON-LD is serialised with `<` escaped to `<`, so content can't break out of the `<script>` tag.

## 3. JSON-LD structured data with an `@id` graph

Each page outputs a single `@graph`. Nodes link to each other by `@id` instead of repeating data:

```js
// src/pages/services/[slug].js
const serviceNode = buildService(service, path);
const jsonLd = buildPageJsonLd({
  path,
  title: service.title,
  description: service.description,
  breadcrumbs: [{ name: "Services", path: "/services" }, { name: service.name, path }],
  about: serviceNode["@id"],
  nodes: [serviceNode, buildFaqPage(path, service.faqs)],
});
```

Output (shortened):

```json
{
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "Organization", "@id": "https://www.acmestudio.example/#organization", "name": "Acme Studio" },
    { "@type": "WebSite", "@id": "https://www.acmestudio.example/#website", "publisher": { "@id": "https://www.acmestudio.example/#organization" } },
    { "@type": "WebPage", "@id": ".../services/web-design#webpage", "breadcrumb": { "@id": ".../services/web-design#breadcrumb" } },
    { "@type": "BreadcrumbList", "@id": ".../services/web-design#breadcrumb", "itemListElement": [] },
    { "@type": "Service", "@id": ".../services/web-design#service", "provider": { "@id": "https://www.acmestudio.example/#organization" } },
    { "@type": "FAQPage", "@id": ".../services/web-design#faq", "mainEntity": [] }
  ]
}
```

Available builders in `src/lib/jsonld.js`: `buildOrganization`, `buildWebSite`, `buildAuthor`, `buildWebPage`, `buildBreadcrumbList`, `buildService`, `buildFaqPage`, `buildArticle`, `buildGraph` and the `buildPageJsonLd` helper.

## 4. FAQ section with FAQPage schema

`FaqList` uses native `<details>`/`<summary>`, so it is keyboard and screen-reader accessible with no JavaScript, and every answer stays in the server-rendered HTML. The same `faqs` array feeds the visible list and the schema, so they always match.

```jsx
<FaqList faqs={service.faqs} />
// and in the graph:
buildFaqPage(path, service.faqs)
```

Note: Google currently shows FAQ rich results only for a small set of authoritative government and health sites. FAQPage markup is still valid and helps other search engines and AI assistants understand the page, but don't expect FAQ snippets in Google.

## 5. Article schema for blog posts

```js
buildArticle(post, path);
// BlogPosting with headline, image, datePublished, dateModified,
// author -> #author (Person), publisher -> #organization
```

The page also renders a visible byline and `<time>` elements with the same dates, and `<Seo type="article" article={{ published, modified, section, tags }}>` adds the `article:*` Open Graph tags.

## 6. Sitemap index and child sitemaps

The Pages Router doesn't have `sitemap.js` file conventions, so each sitemap is a page whose `getServerSideProps` writes XML and ends the response:

```js
// src/pages/sitemap-services.xml.js
export function getServerSideProps({ res }) {
  return sendText(res, urlsetXml(serviceUrls()));
}
export default function ServicesSitemap() { return null; }
```

- `/sitemap.xml` is a sitemap index pointing to `/sitemap-pages.xml` and `/sitemap-services.xml`. Split by content type so Search Console shows indexing per group.
- URLs come from the same data files that render the pages.
- Only posts carry `<lastmod>`, with their real `updated` date. A date that changes on every request teaches Google to ignore it. `<changefreq>` and `<priority>` are left out because Google ignores them.

## 7. robots.txt

```text
User-agent: *
Allow: /
Disallow: /api/

# AI search and assistant crawlers. Site summary for LLMs: https://www.acmestudio.example/llms.txt
User-agent: GPTBot
Allow: /
Disallow: /api/
...

Sitemap: https://www.acmestudio.example/sitemap.xml
```

AI crawlers (GPTBot, OAI-SearchBot, ClaudeBot, PerplexityBot, Google-Extended and others) are listed explicitly so you can block any of them by changing `Allow: /` to `Disallow: /`. Remember that `robots.txt` controls crawling, not indexing: use `noindex` to keep a page out of results.

## 8. llms.txt

`/llms.txt` follows the proposed [llmstxt.org](https://llmstxt.org) format: a Markdown summary with links to the most useful pages, generated from your data files.

```js
const line = (title, path, note) => `- [${title}](${getAbsoluteUrl(path)})${note ? `: ${note}` : ""}`;

return `# ${siteConfig.name}

> ${siteConfig.description}

## Services
${services.map((s) => line(s.name, servicePath(s), s.answer)).join("\n")}
`;
```

`llms.txt` is not a Google ranking factor. It is cheap to maintain and gives AI assistants a clean map of the site.

## 9. Headers in next.config.js

```js
async headers() {
  return [
    { source: "/:path*", headers: securityHeaders },
    // Preview deployments, staging and raw hosting domains get noindex.
    { source: "/:path*", missing: [{ type: "host", value: PRODUCTION_HOST }], headers: [{ key: "X-Robots-Tag", value: "noindex" }] },
  ];
}
```

Also set: `poweredByHeader: false`, `trailingSlash: false` (one URL per page) and an example 301 redirect.

## Checklist before launch

- [ ] Set `NEXT_PUBLIC_SITE_URL` to the final production URL (including `www` or not, matching your canonical host).
- [ ] Replace Acme Studio content in `src/lib/site.js`, `src/data/services.js` and `src/data/posts.js`.
- [ ] Replace `public/og-image.png` (1200x630) and `public/logo.png` (512x512) with real images.
- [ ] Every page has a unique `<title>` (about 50 to 60 characters) and meta description (about 150 characters).
- [ ] Each page has one `<h1>` that matches the search intent.
- [ ] Test each page template in Google's Rich Results Test and the Schema.org validator.
- [ ] Structured data matches visible content (FAQ answers, dates, author, breadcrumbs).
- [ ] `/sitemap.xml` lists only canonical, indexable, 200-status URLs.
- [ ] `/robots.txt` doesn't block CSS, JS or pages you want indexed.
- [ ] Preview and staging URLs return `X-Robots-Tag: noindex`; production does not.
- [ ] Unknown URLs return a real 404 status.
- [ ] Old URLs 301 to their new location.
- [ ] Submit `/sitemap.xml` in Google Search Console and Bing Webmaster Tools.
- [ ] Check Core Web Vitals with PageSpeed Insights after deploy.

## License

MIT. See [LICENSE](LICENSE).

---

Maintained by [Anurag Kamboj](https://anuragkamboj.com/website-development). Need help? [Get SEO help](https://anuragkamboj.com/seo-services).
