import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import Seo from "@/components/Seo";
import { services, servicePath } from "@/data/services";
import { buildPageJsonLd } from "@/lib/jsonld";

const PATH = "/services";
const TITLE = "Services | Web Design and Technical SEO | Acme Studio";
const DESCRIPTION = "Web design and technical SEO services from Acme Studio for small businesses.";
const BREADCRUMBS = [{ name: "Services", path: PATH }];

export default function Services() {
  return (
    <>
      <Seo
        title={TITLE}
        description={DESCRIPTION}
        path={PATH}
        jsonLd={buildPageJsonLd({ path: PATH, title: TITLE, description: DESCRIPTION, type: "CollectionPage", breadcrumbs: BREADCRUMBS })}
      />
      <Breadcrumbs items={[{ name: "Home", path: "" }, ...BREADCRUMBS]} />
      <h1 className="text-4xl font-bold tracking-tight">Services</h1>
      <ul className="mt-8 grid gap-4 sm:grid-cols-2">
        {services.map((s) => (
          <li key={s.slug} className="rounded-xl border border-ink/10 p-5">
            <h2 className="text-lg font-semibold">
              <Link href={servicePath(s)} className="hover:text-brand">
                {s.name}
              </Link>
            </h2>
            <p className="mt-2 text-ink/70">{s.summary}</p>
          </li>
        ))}
      </ul>
    </>
  );
}
