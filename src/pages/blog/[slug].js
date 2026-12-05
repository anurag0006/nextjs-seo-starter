import Breadcrumbs from "@/components/Breadcrumbs";
import Seo from "@/components/Seo";
import { getPost, posts, postPath } from "@/data/posts";
import { buildArticle, buildAuthor, buildPageJsonLd } from "@/lib/jsonld";
import { siteConfig } from "@/lib/site";

const formatDate = (iso) =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" });

export default function BlogPost({ post }) {
  const path = postPath(post);
  const breadcrumbs = [
    { name: "Blog", path: "/blog" },
    { name: post.title, path },
  ];
  const article = buildArticle(post, path);
  const jsonLd = buildPageJsonLd({
    path,
    title: post.title,
    description: post.description,
    breadcrumbs,
    image: post.image,
    nodes: [article, buildAuthor()],
  });

  return (
    <>
      <Seo
        title={`${post.title} | ${siteConfig.name}`}
        description={post.description}
        path={path}
        type="article"
        image={post.image}
        imageAlt={post.title}
        article={{ published: post.published, modified: post.updated, section: post.section, tags: post.tags }}
        jsonLd={jsonLd}
      />
      <Breadcrumbs items={[{ name: "Home", path: "" }, ...breadcrumbs]} />
      <article>
        <header>
          <h1 className="text-4xl font-bold tracking-tight">{post.title}</h1>
          {/* Visible byline and dates should match datePublished / dateModified in the schema. */}
          <p className="mt-3 text-sm text-ink/60">
            By {siteConfig.author.name} · Published <time dateTime={post.published}>{formatDate(post.published)}</time>
            {post.updated && post.updated !== post.published && (
              <>
                {" "}
                · Updated <time dateTime={post.updated}>{formatDate(post.updated)}</time>
              </>
            )}
          </p>
          <p className="mt-6 text-lg leading-relaxed text-ink/80">{post.description}</p>
        </header>
        {post.body.map((section) => (
          <section key={section.heading} className="mt-8">
            <h2 className="text-2xl font-bold">{section.heading}</h2>
            {section.paragraphs.map((text) => (
              <p key={text} className="mt-3 leading-relaxed text-ink/80">
                {text}
              </p>
            ))}
          </section>
        ))}
      </article>
    </>
  );
}

export function getStaticPaths() {
  return { paths: posts.map((p) => ({ params: { slug: p.slug } })), fallback: false };
}

export function getStaticProps({ params }) {
  const post = getPost(params.slug);
  if (!post) return { notFound: true };
  return { props: { post } };
}
