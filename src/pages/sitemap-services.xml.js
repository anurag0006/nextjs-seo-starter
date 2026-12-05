import { sendText, serviceUrls, urlsetXml } from "@/lib/sitemaps";

/** /sitemap-services.xml: one URL per service page. */
export function getServerSideProps({ res }) {
  return sendText(res, urlsetXml(serviceUrls()));
}

export default function ServicesSitemap() {
  return null;
}
