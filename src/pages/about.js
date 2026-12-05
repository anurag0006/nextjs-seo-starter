import Breadcrumbs from "@/components/Breadcrumbs";
import Seo from "@/components/Seo";
import { buildAuthor, buildPageJsonLd, organizationId } from "@/lib/jsonld";
import { siteConfig } from "@/lib/site";

const PATH = "/about";
const TITLE = "About Acme Studio | Small Business Web Design and SEO Team";
const DESCRIPTION =
  "Acme Studio is a small web design and SEO team that builds fast, accessible websites and fixes technical SEO for small businesses.";
const BREADCRUMBS = [{ name: "About", path: PATH }];

export default function About() {
  return (
    <>
      <Seo
        title={TITLE}
        description={DESCRIPTION}
        path={PATH}
        jsonLd={buildPageJsonLd({
          path: PATH,
          title: TITLE,
          description: DESCRIPTION,
          type: "AboutPage",
          breadcrumbs: BREADCRUMBS,
          about: organizationId,
          nodes: [buildAuthor()],
        })}
      />
      <Breadcrumbs items={[{ name: "Home", path: "" }, ...BREADCRUMBS]} />
      <h1 className="text-4xl font-bold tracking-tight">About {siteConfig.name}</h1>
      <div className="mt-6 max-w-2xl space-y-4 text-lg leading-relaxed text-ink/80">
        <p>
          {siteConfig.name} is a small web design and SEO team founded in {siteConfig.foundingDate}. We build marketing
          sites for small businesses and make sure search engines can crawl, index and understand them.
        </p>
        <p>
          {siteConfig.author.name} leads the team and writes the blog. {siteConfig.name} is fictional: it exists to show
          how an About page, an Organization node and a Person node fit together in one JSON-LD graph.
        </p>
      </div>
    </>
  );
}
