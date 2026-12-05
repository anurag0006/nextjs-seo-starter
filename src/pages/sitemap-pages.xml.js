import { pageUrls, sendText, urlsetXml } from "@/lib/sitemaps";

/** /sitemap-pages.xml: core pages and blog posts. */
export function getServerSideProps({ res }) {
  return sendText(res, urlsetXml(pageUrls()));
}

export default function PagesSitemap() {
  return null;
}
