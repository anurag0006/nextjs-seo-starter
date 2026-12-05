import Link from "next/link";

/**
 * Visible breadcrumb trail. Pass the same items you pass to buildBreadcrumbList
 * so the markup and the BreadcrumbList schema always match.
 * items: [{ name, path }] starting with Home.
 */
export default function Breadcrumbs({ items }) {
  return (
    <nav aria-label="Breadcrumb" className="mb-6 text-sm text-ink/60">
      <ol className="flex flex-wrap gap-2">
        {items.map((item, index) => {
          const isLast = index === items.length - 1;
          return (
            <li key={item.path || "home"} className="flex gap-2">
              {isLast ? (
                <span aria-current="page" className="text-ink">
                  {item.name}
                </span>
              ) : (
                <>
                  <Link href={item.path || "/"} className="hover:text-brand">
                    {item.name}
                  </Link>
                  <span aria-hidden="true">/</span>
                </>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
