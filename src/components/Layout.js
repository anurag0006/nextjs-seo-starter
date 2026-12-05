import Link from "next/link";
import { siteConfig } from "@/lib/site";

const href = (path) => path || "/";

export default function Layout({ children }) {
  return (
    <div className="flex min-h-screen flex-col">
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:rounded focus:bg-white focus:px-3 focus:py-2">
        Skip to content
      </a>
      <header className="border-b border-ink/10">
        <nav aria-label="Main" className="mx-auto flex max-w-4xl items-center justify-between px-6 py-4">
          <Link href="/" className="text-lg font-bold">
            {siteConfig.name}
          </Link>
          <ul className="flex gap-5 text-sm font-medium">
            {siteConfig.nav.slice(1).map((item) => (
              <li key={item.path}>
                <Link href={href(item.path)} className="hover:text-brand">
                  {item.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </header>
      <main id="main" className="mx-auto w-full max-w-4xl flex-1 px-6 py-12">
        {children}
      </main>
      <footer className="border-t border-ink/10">
        <div className="mx-auto flex max-w-4xl flex-wrap justify-between gap-4 px-6 py-6 text-sm text-ink/70">
          <p>
            &copy; {new Date().getFullYear()} {siteConfig.name}. Example site for the Next.js SEO Starter.
          </p>
          {/* Plain <a>: these are text/XML routes, not React pages, so next/link must not handle them. */}
          <p className="flex gap-4">
            {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
            <a href="/sitemap.xml">Sitemap</a>
            {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
            <a href="/llms.txt">llms.txt</a>
          </p>
        </div>
      </footer>
    </div>
  );
}
