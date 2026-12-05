import Link from "next/link";
import Seo from "@/components/Seo";
import { posts, postPath } from "@/data/posts";
import { services, servicePath } from "@/data/services";
import { buildPageJsonLd } from "@/lib/jsonld";
import { siteConfig } from "@/lib/site";

export default function Home() {
  return (
    <>
      <Seo
        title={siteConfig.title}
        description={siteConfig.description}
        path=""
        jsonLd={buildPageJsonLd({ path: "", title: siteConfig.title, description: siteConfig.description })}
      />
      <h1 className="text-4xl font-bold tracking-tight">Web design and SEO for small businesses</h1>
      <p className="mt-4 max-w-2xl text-lg text-ink/75">
        {siteConfig.name} builds fast, accessible websites and fixes the technical SEO issues that keep good pages out of
        search results. This is an example site: view the page source to see the tags and structured data.
      </p>

      <section className="mt-12" aria-labelledby="services-heading">
        <h2 id="services-heading" className="text-2xl font-bold">
          Services
        </h2>
        <ul className="mt-4 grid gap-4 sm:grid-cols-2">
          {services.map((s) => (
            <li key={s.slug} className="rounded-xl border border-ink/10 p-5">
              <h3 className="font-semibold">
                <Link href={servicePath(s)} className="hover:text-brand">
                  {s.name}
                </Link>
              </h3>
              <p className="mt-2 text-ink/70">{s.summary}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-12" aria-labelledby="blog-heading">
        <h2 id="blog-heading" className="text-2xl font-bold">
          From the blog
        </h2>
        <ul className="mt-4 space-y-3">
          {posts.map((p) => (
            <li key={p.slug}>
              <Link href={postPath(p)} className="font-medium hover:text-brand">
                {p.title}
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
