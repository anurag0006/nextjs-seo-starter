/**
 * Example service pages. Each entry renders /services/[slug] and feeds the
 * Service + FAQPage JSON-LD, the services sitemap and llms.txt.
 * Keep FAQ answers identical to what the page shows: structured data must
 * describe visible content.
 */
export const services = [
  {
    slug: "web-design",
    name: "Web Design",
    serviceType: "Website design and development",
    title: "Web Design for Small Businesses | Fast, Accessible Sites | Acme Studio",
    description:
      "Acme Studio designs and builds fast, accessible websites for small businesses, with SEO set up from day one: clean URLs, structured data and Core Web Vitals in the green.",
    // A one or two sentence answer at the top of the page. Search engines and AI assistants quote passages like this.
    answer:
      "Acme Studio designs and builds fast, accessible websites for small businesses. Every site ships with clean URLs, structured data, a sitemap and Core Web Vitals in the green.",
    summary: "Fast, accessible marketing sites built on Next.js.",
    highlights: [
      "Custom design based on your brand and audience",
      "Built with Next.js for fast page loads",
      "Accessible markup that follows WCAG 2.2 AA",
      "SEO foundations: titles, canonicals, schema and sitemaps",
    ],
    faqs: [
      {
        q: "How long does a small business website take?",
        a: "Most small business websites take three to six weeks from the first call to launch, depending on the number of pages and how quickly content is ready.",
      },
      {
        q: "Will my new website be mobile friendly?",
        a: "Yes. Every page is designed for phones first and tested on common screen sizes before launch.",
      },
      {
        q: "Can I edit the website myself after launch?",
        a: "Yes. Content lives in simple data files or a headless CMS, so text, images and new pages can be updated without touching the layout.",
      },
    ],
  },
  {
    slug: "technical-seo",
    name: "Technical SEO",
    serviceType: "Search engine optimization",
    title: "Technical SEO Audit and Fixes | Crawl, Index, Rank | Acme Studio",
    description:
      "Technical SEO from Acme Studio: crawl and index audits, structured data, sitemaps, robots.txt, redirects and Core Web Vitals fixes, delivered as a prioritised plan.",
    answer:
      "Acme Studio's technical SEO service finds and fixes the issues that stop search engines from crawling, indexing and understanding a site, then hands over a prioritised plan.",
    summary: "Crawl, index and structured data audits with fixes.",
    highlights: [
      "Crawl and indexing audit against Google Search Console data",
      "JSON-LD structured data with a connected @id graph",
      "Sitemap index, robots.txt and llms.txt setup",
      "Redirect maps and canonical clean-up",
    ],
    faqs: [
      {
        q: "What is included in a technical SEO audit?",
        a: "The audit covers crawlability, indexing, canonical tags, redirects, sitemaps, robots.txt, structured data, internal links and Core Web Vitals, with each issue ranked by impact.",
      },
      {
        q: "How soon will I see results from technical SEO?",
        a: "Fixes to crawling and indexing are often picked up within a few weeks, but ranking changes usually take two to three months as search engines recrawl the site.",
      },
      {
        q: "Do you need access to Google Search Console?",
        a: "Yes, read access to Google Search Console is needed to see how Google crawls and indexes the site.",
      },
    ],
  },
];

export const getService = (slug) => services.find((s) => s.slug === slug) || null;
export const servicePath = (service) => `/services/${service.slug}`;
