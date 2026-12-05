import Link from "next/link";
import Seo from "@/components/Seo";

/**
 * Static 404 page. Next.js serves it with a real 404 status code (not a "soft 404"),
 * and noindex keeps it out of search results. No canonical is emitted for noindex pages.
 */
export default function NotFound() {
  return (
    <>
      <Seo title="Page not found | Acme Studio" description="The page you were looking for does not exist." path="/404" noindex />
      <h1 className="text-4xl font-bold tracking-tight">Page not found</h1>
      <p className="mt-4 text-lg text-ink/75">The page you were looking for has moved or never existed.</p>
      <ul className="mt-6 flex gap-5 font-medium">
        <li><Link href="/" className="text-brand">Home</Link></li>
        <li><Link href="/services" className="text-brand">Services</Link></li>
        <li><Link href="/blog" className="text-brand">Blog</Link></li>
      </ul>
    </>
  );
}
