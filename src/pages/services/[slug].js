import Breadcrumbs from "@/components/Breadcrumbs";
import FaqList from "@/components/FaqList";
import Seo from "@/components/Seo";
import { getService, services, servicePath } from "@/data/services";
import { buildFaqPage, buildPageJsonLd, buildService } from "@/lib/jsonld";

export default function ServicePage({ service }) {
  const path = servicePath(service);
  const breadcrumbs = [
    { name: "Services", path: "/services" },
    { name: service.name, path },
  ];
  const serviceNode = buildService(service, path);
  const jsonLd = buildPageJsonLd({
    path,
    title: service.title,
    description: service.description,
    breadcrumbs,
    about: serviceNode["@id"],
    nodes: [serviceNode, service.faqs.length ? buildFaqPage(path, service.faqs) : null],
  });

  return (
    <>
      <Seo title={service.title} description={service.description} path={path} jsonLd={jsonLd} />
      <Breadcrumbs items={[{ name: "Home", path: "" }, ...breadcrumbs]} />
      <h1 className="text-4xl font-bold tracking-tight">{service.name}</h1>
      {/* Answer first: a short, quotable passage that directly answers the query. */}
      <p className="mt-4 max-w-2xl text-lg leading-relaxed text-ink/80">{service.answer}</p>

      <section className="mt-10" aria-labelledby="included-heading">
        <h2 id="included-heading" className="text-2xl font-bold">
          What&apos;s included
        </h2>
        <ul className="mt-4 list-disc space-y-2 pl-6 text-ink/80">
          {service.highlights.map((h) => (
            <li key={h}>{h}</li>
          ))}
        </ul>
      </section>

      {service.faqs.length > 0 && (
        <section className="mt-10" aria-labelledby="faq-heading">
          <h2 id="faq-heading" className="mb-4 text-2xl font-bold">
            Frequently asked questions
          </h2>
          <FaqList faqs={service.faqs} />
        </section>
      )}
    </>
  );
}

export function getStaticPaths() {
  return {
    paths: services.map((s) => ({ params: { slug: s.slug } })),
    // Unknown slugs return a real 404 instead of an empty page.
    fallback: false,
  };
}

export function getStaticProps({ params }) {
  const service = getService(params.slug);
  if (!service) return { notFound: true };
  return { props: { service } };
}
