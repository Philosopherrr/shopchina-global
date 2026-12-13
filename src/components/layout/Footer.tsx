import Link from "next/link";
import { Logo } from "@/components/ui/Logo";
import { FOOTER_GROUPS, SITE } from "@/lib/site";

export function Footer() {
  return (
    <footer className="bg-navy text-white">
      <div className="container-page grid gap-10 py-12 md:grid-cols-4">
        <div className="md:col-span-1">
          <Logo light />
          <p className="mt-4 text-sm font-semibold text-gold">{SITE.slogan}</p>
          <p className="mt-3 text-sm text-white/70">
            Based in {SITE.country}. Serving customers worldwide as a purchasing and shipping intermediary.
          </p>
        </div>
        {FOOTER_GROUPS.map((g) => (
          <nav key={g.title} aria-label={g.title}>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white/60">{g.title}</h3>
            <ul className="mt-4 space-y-2.5">
              {g.links.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-sm text-white/85 hover:text-gold">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>
      <div className="border-t border-white/10">
        <div className="container-page py-5 text-xs text-white/60">
          <p>
            © {new Date().getFullYear()} {SITE.name}. ShopChina Global is an independent purchasing intermediary and is
            not affiliated with, or endorsed by, 1688, Taobao, Pinduoduo or Xianyu. Marketplace names belong to their
            respective owners.
          </p>
        </div>
      </div>
    </footer>
  );
}
