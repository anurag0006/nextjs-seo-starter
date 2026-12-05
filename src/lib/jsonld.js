/**
 * JSON-LD builders that produce one connected @graph per page.
 *
 * Every node has a stable @id (canonical URL + fragment). Nodes reference each
 * other by @id instead of repeating data, so search engines can tell that the
 * publisher of an Article, the provider of a Service and the publisher of the
 * WebSite are the same Organization.
 *
 *   https://site/#organization   Organization (publisher, provider)
 *   https://site/#website        WebSite
 *   https://site/#logo           ImageObject
 *   https://site/#author         Person (default author)
 *   <page url>#webpage           WebPage / AboutPage / CollectionPage
 *   <page url>#breadcrumb        BreadcrumbList
 *   <page url>#service           Service
 *   <page url>#faq               FAQPage
 *   <page url>#article           BlogPosting
 */
import { getAbsoluteUrl, siteConfig, SITE_URL } from "./site";

export const organizationId = `${SITE_URL}/#organization`;
export const websiteId = `${SITE_URL}/#website`;
export const logoId = `${SITE_URL}/#logo`;
export const authorId = `${SITE_URL}/#author`;

const idFor = (path, fragment) => `${getAbsoluteUrl(path)}#${fragment}`;

export function buildOrganization() {
  return {
    "@type": "Organization",
    "@id": organizationId,
    name: siteConfig.name,
    url: getAbsoluteUrl(""),
    description: siteConfig.description,
    logo: { "@type": "ImageObject", "@id": logoId, url: getAbsoluteUrl(siteConfig.logoPath), width: 512, height: 512 },
    image: { "@id": logoId },
    foundingDate: siteConfig.foundingDate,
    sameAs: siteConfig.sameAs,
  };
}

export function buildWebSite() {
  return {
    "@type": "WebSite",
    "@id": websiteId,
    url: getAbsoluteUrl(""),
    name: siteConfig.name,
    description: siteConfig.description,
    inLanguage: siteConfig.language,
    publisher: { "@id": organizationId },
  };
}

export function buildAuthor() {
  return {
    "@type": "Person",
    "@id": authorId,
    name: siteConfig.author.name,
    url: siteConfig.author.url,
    worksFor: { "@id": organizationId },
  };
}

/** items: [{ name, path }], starting with Home. The last item is the current page. */
export function buildBreadcrumbList(items) {
  const last = items[items.length - 1];
  return {
    "@type": "BreadcrumbList",
    "@id": idFor(last.path, "breadcrumb"),
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: getAbsoluteUrl(item.path),
    })),
  };
}

export function buildWebPage({ path, title, description, type = "WebPage", breadcrumb, about, image }) {
  const node = {
    "@type": type,
    "@id": idFor(path, "webpage"),
    url: getAbsoluteUrl(path),
    name: title,
    description,
    isPartOf: { "@id": websiteId },
    inLanguage: siteConfig.language,
  };
  if (breadcrumb) node.breadcrumb = { "@id": breadcrumb["@id"] };
  if (about) node.about = { "@id": about };
  if (image) node.primaryImageOfPage = { "@type": "ImageObject", url: getAbsoluteUrl(image) };
  return node;
}

export function buildService(service, path) {
  return {
    "@type": "Service",
    "@id": idFor(path, "service"),
    name: service.name,
    serviceType: service.serviceType,
    description: service.answer || service.description,
    url: getAbsoluteUrl(path),
    provider: { "@id": organizationId },
    mainEntityOfPage: { "@id": idFor(path, "webpage") },
  };
}

/** faqs: [{ q, a }]. Must match the questions and answers visible on the page. */
export function buildFaqPage(path, faqs) {
  return {
    "@type": "FAQPage",
    "@id": idFor(path, "faq"),
    url: getAbsoluteUrl(path),
    isPartOf: { "@id": websiteId },
    mainEntity: faqs.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };
}

export function buildArticle(post, path) {
  return {
    "@type": "BlogPosting",
    "@id": idFor(path, "article"),
    headline: post.title,
    description: post.description,
    image: [getAbsoluteUrl(post.image || siteConfig.ogImagePath)],
    datePublished: post.published,
    dateModified: post.updated || post.published,
    author: { "@id": authorId },
    publisher: { "@id": organizationId },
    mainEntityOfPage: { "@id": idFor(path, "webpage") },
    isPartOf: { "@id": websiteId },
    articleSection: post.section,
    keywords: post.tags,
    inLanguage: siteConfig.language,
  };
}

/** Site-wide nodes included on every page so every @id reference resolves. */
export const buildCoreNodes = () => [buildOrganization(), buildWebSite()];

/** Wraps nodes in a single JSON-LD document. */
export const buildGraph = (nodes) => ({
  "@context": "https://schema.org",
  "@graph": [...buildCoreNodes(), ...nodes.filter(Boolean)],
});

/**
 * Convenience for ordinary pages: WebPage + BreadcrumbList (+ any extra nodes).
 * breadcrumbs: [{ name, path }] after Home; omit for the home page.
 */
export function buildPageJsonLd({ path, title, description, type = "WebPage", breadcrumbs = [], about, image, nodes = [] }) {
  const breadcrumb = breadcrumbs.length ? buildBreadcrumbList([{ name: "Home", path: "" }, ...breadcrumbs]) : null;
  return buildGraph([buildWebPage({ path, title, description, type, breadcrumb, about, image }), breadcrumb, ...nodes]);
}
