import { indexXml, sendText, sitemapIndexEntries } from "@/lib/sitemaps";

/** /sitemap.xml: sitemap index pointing at the child sitemaps. */
export function getServerSideProps({ res }) {
  return sendText(res, indexXml(sitemapIndexEntries()));
}

export default function SitemapIndex() {
  return null;
}
