import { Link } from "@tanstack/react-router";
import { collections } from "@/lib/collections";
import { Logo } from "./Logo";
import { Ornament } from "./ZelligeStar";

export function SiteFooter() {
  return (
    <footer className="relative overflow-hidden bg-ink text-background">
      <div className="zellige pointer-events-none absolute inset-0 text-gold opacity-[0.07]" />
      <div className="relative mx-auto max-w-7xl px-6 py-20 md:px-10">
        <div className="flex flex-col items-center text-center">
          <Logo />
          <Ornament className="mt-10 text-gold" />
          <p className="mt-8 max-w-xl font-serif text-3xl font-light italic leading-snug md:text-4xl">
            L'élégance du chocolat, inspirée du Maroc.
          </p>
        </div>
        <nav className="mt-16 flex flex-wrap justify-center gap-x-8 gap-y-3 eyebrow opacity-70">
          {collections.map((c) => (
            <Link
              key={c.slug}
              to="/collections/$slug"
              params={{ slug: c.slug }}
              className="transition-opacity hover:opacity-100"
            >
              {c.short}
            </Link>
          ))}
        </nav>
        <p className="mt-16 text-center text-[0.65rem] tracking-[0.3em] uppercase opacity-50">
          LOREDO Chocolatier — Catalogue 2026
        </p>
      </div>
    </footer>
  );
}
