import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import Seo from "@/components/Seo";
import { posts, postPath } from "@/data/posts";
import { buildPageJsonLd } from "@/lib/jsonld";

const PATH = "/blog";
const TITLE = "Blog | Next.js and Technical SEO Guides | Acme Studio";
const DESCRIPTION = "Practical guides on Next.js SEO: structured data, sitemaps, robots.txt, llms.txt and Core Web Vitals.";
const BREADCRUMBS = [{ name: "Blog", path: PATH }];

export default function Blog() {
  return (
    <>
      <Seo
        title={TITLE}
        description={DESCRIPTION}
        path={PATH}
        jsonLd={buildPageJsonLd({ path: PATH, title: TITLE, description: DESCRIPTION, type: "CollectionPage", breadcrumbs: BREADCRUMBS })}
      />
      <Breadcrumbs items={[{ name: "Home", path: "" }, ...BREADCRUMBS]} />
      <h1 className="text-4xl font-bold tracking-tight">Blog</h1>
      <ul className="mt-8 space-y-6">
        {posts.map((p) => (
          <li key={p.slug}>
            <h2 className="text-xl font-semibold">
              <Link href={postPath(p)} className="hover:text-brand">
                {p.title}
              </Link>
            </h2>
            <p className="mt-1 text-ink/70">{p.description}</p>
          </li>
        ))}
      </ul>
    </>
  );
}
