import Link from "next/link";
import { SITE } from "@/lib/site";

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link href="/" className="inline-flex items-center gap-2.5" aria-label={`${SITE.name} home`}>
      <span
        aria-hidden
        className="flex h-9 w-9 items-center justify-center rounded-lg bg-navy text-base font-extrabold text-gold"
      >
        S
      </span>
      <span className="flex flex-col leading-none">
        <span className={`text-base font-bold ${light ? "text-white" : "text-navy"}`}>ShopChina</span>
        <span className={`text-[11px] font-semibold tracking-[0.2em] ${light ? "text-gold" : "text-royal"}`}>
          GLOBAL
        </span>
      </span>
    </Link>
  );
}
