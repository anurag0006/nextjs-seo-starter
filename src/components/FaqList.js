/**
 * Accessible FAQ accordion built on native <details>/<summary>.
 * Keyboard and screen-reader support come from the browser, and every answer
 * stays in the server-rendered HTML, so search engines and AI crawlers read it
 * even while it is collapsed. Pair with buildFaqPage() using the same `faqs`.
 */
export default function FaqList({ faqs, headingLevel = 3 }) {
  const Heading = `h${headingLevel}`;
  return (
    <div className="divide-y divide-ink/10 rounded-xl border border-ink/10">
      {faqs.map((item, index) => (
        <details key={item.q} className="group px-5 py-4" open={index === 0}>
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold [&::-webkit-details-marker]:hidden">
            <Heading className="text-base">{item.q}</Heading>
            <span aria-hidden="true" className="text-xl leading-none transition-transform group-open:rotate-45">
              +
            </span>
          </summary>
          <p className="mt-3 leading-relaxed text-ink/75">{item.a}</p>
        </details>
      ))}
    </div>
  );
}
