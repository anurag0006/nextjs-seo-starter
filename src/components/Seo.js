import Head from "next/head";
import { getAbsoluteUrl, siteConfig } from "@/lib/site";

/**
 * All per-page SEO tags in one place.
 *
 * <Seo
 *   title="Page title | Acme Studio"
 *   description="One or two sentences, about 150 characters."
 *   path="/about"                  // canonical path; never include query strings
 *   jsonLd={buildPageJsonLd(...)}  // object or array of objects
 * />
 */
export default function Seo({
  title,
  description,
  path = "",
  image,
  imageAlt,
  type = "website",
  noindex = false,
  article,
  jsonLd,
}) {
  const pageTitle = title || siteConfig.title;
  const pageDescription = description || siteConfig.description;
  const canonicalUrl = getAbsoluteUrl(path);
  const imageUrl = getAbsoluteUrl(image || siteConfig.ogImagePath);
  const alt = imageAlt || siteConfig.ogImageAlt;
  const jsonLdItems = jsonLd ? (Array.isArray(jsonLd) ? jsonLd : [jsonLd]) : [];

  return (
    <Head>
      <title>{pageTitle}</title>
      <meta name="description" content={pageDescription} />
      <meta
        name="robots"
        content={noindex ? "noindex, follow" : "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1"}
      />
      {/* A noindex page should not declare a canonical: the two signals conflict. */}
      {!noindex && <link rel="canonical" href={canonicalUrl} />}

      <meta property="og:type" content={type} />
      <meta property="og:site_name" content={siteConfig.name} />
      <meta property="og:locale" content={siteConfig.locale} />
      <meta property="og:title" content={pageTitle} />
      <meta property="og:description" content={pageDescription} />
      <meta property="og:url" content={canonicalUrl} />
      <meta property="og:image" content={imageUrl} />
      <meta property="og:image:alt" content={alt} />

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={pageTitle} />
      <meta name="twitter:description" content={pageDescription} />
      <meta name="twitter:image" content={imageUrl} />
      <meta name="twitter:image:alt" content={alt} />
      {siteConfig.twitterHandle && <meta name="twitter:site" content={siteConfig.twitterHandle} />}

      {article?.published && <meta property="article:published_time" content={article.published} />}
      {article?.modified && <meta property="article:modified_time" content={article.modified} />}
      {article?.section && <meta property="article:section" content={article.section} />}
      {(article?.tags || []).map((tag) => (
        <meta key={tag} property="article:tag" content={tag} />
      ))}

      {jsonLdItems.map((data, index) => (
        <script
          key={`jsonld-${index}`}
          type="application/ld+json"
          // Escape "<" so content can never close the script tag early.
          dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
        />
      ))}
    </Head>
  );
}
