import Link from "next/link";
import { notFound } from "next/navigation";
import { PLANNED_PAGES } from "@/lib/site";

type Props = { params: Promise<{ slug: string[] }> };

/**
 * Temporary catch-all for routes that exist in the navigation but whose phase
 * has not been built yet. Unknown paths still return a real 404.
 * Delete an entry from PLANNED_PAGES when you add its real page.
 */
export default async function PlannedPage({ params }: Props) {
  const { slug } = await params;
  const page = PLANNED_PAGES[slug[0]];
  if (!page) notFound();

  return (
    <section className="container-page py-20">
      <p className="eyebrow">Coming in phase {page.phase}</p>
      <h1 className="mt-2 text-3xl font-bold text-navy">{page.title}</h1>
      <p className="mt-3 max-w-xl text-charcoal/80">This page is not built yet. It is scheduled for phase {page.phase} of development.</p>
      <Link href="/" className="btn-primary mt-6">
        Back to homepage
      </Link>
    </section>
  );
}
