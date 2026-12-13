import Link from "next/link";
import { toQueryString, type SearchParams } from "@/lib/products/search";

export function Pagination({ params, page, pageCount }: { params: SearchParams; page: number; pageCount: number }) {
  if (pageCount <= 1) return null;
  const href = (p: number) => `/search${toQueryString(params, { page: p })}`;

  // Window of up to 5 page numbers around the current page.
  const start = Math.max(1, Math.min(page - 2, pageCount - 4));
  const pages = Array.from({ length: Math.min(5, pageCount) }, (_, i) => start + i);
  const base = "inline-flex min-h-11 min-w-11 items-center justify-center rounded-lg border px-3 text-sm font-semibold";

  return (
    <nav aria-label="Pagination" className="mt-8 flex flex-wrap items-center justify-center gap-2">
      {page > 1 ? (
        <Link href={href(page - 1)} rel="prev" className={`${base} border-navy/20 text-navy hover:bg-mist`}>
          Previous
        </Link>
      ) : (
        <span className={`${base} border-navy/10 text-charcoal/40`} aria-disabled>
          Previous
        </span>
      )}
      {pages.map((p) => (
        <Link
          key={p}
          href={href(p)}
          aria-current={p === page ? "page" : undefined}
          className={`${base} ${p === page ? "border-navy bg-navy text-white" : "border-navy/20 text-navy hover:bg-mist"}`}
        >
          {p}
        </Link>
      ))}
      {page < pageCount ? (
        <Link href={href(page + 1)} rel="next" className={`${base} border-navy/20 text-navy hover:bg-mist`}>
          Next
        </Link>
      ) : (
        <span className={`${base} border-navy/10 text-charcoal/40`} aria-disabled>
          Next
        </span>
      )}
    </nav>
  );
}
