import { Link } from "@tanstack/react-router";
import { collections } from "@/lib/collections";
import { contacts, email, instagram } from "@/lib/catalogue-data";
import { Logo } from "./Logo";
import { Ornament } from "./ZelligeStar";

export function SiteFooter() {
  return (
    <footer className="relative overflow-hidden bg-ink text-background">
      <div className="zellige pointer-events-none absolute inset-0 text-gold opacity-[0.07]" />
      <div className="relative mx-auto max-w-7xl px-6 py-20 md:px-10">
        <div className="flex flex-col items-center text-center">
          <Logo className="h-28 w-auto" />
          <Ornament className="mt-10 text-gold" />
          <p className="mt-8 max-w-xl font-serif text-3xl font-light italic leading-snug md:text-4xl">
            L'élégance du chocolat, inspirée du Maroc.
          </p>
        </div>

        <div className="mx-auto mt-16 grid max-w-3xl gap-10 text-center text-sm sm:grid-cols-2">
          {contacts.map((c) => (
            <div key={c.ville}>
              <p className="eyebrow text-gold">{c.ville}</p>
              <p className="mt-3 opacity-80">{c.adresse}</p>
              <a
                href={`https://wa.me/${c.wa}`}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-1 inline-block opacity-80 transition-opacity hover:opacity-100"
              >
                {c.tel} · WhatsApp
              </a>
            </div>
          ))}
        </div>
        <p className="mt-8 text-center text-sm opacity-70">
          <a href={`mailto:${email}`} className="hover:opacity-100">
            {email}
          </a>
          <span className="mx-3">·</span>
          <a
            href={`https://www.instagram.com/${instagram}/`}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:opacity-100"
          >
            @{instagram}
          </a>
        </p>

        <nav className="eyebrow mt-14 flex flex-wrap justify-center gap-x-8 gap-y-3 opacity-70">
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
          <Link to="/collection-2027" className="transition-opacity hover:opacity-100">
            Collection 2027
          </Link>
        </nav>
        <p className="mt-14 text-center text-[0.65rem] tracking-[0.3em] uppercase opacity-50">
          LOREDO Chocolatier — Casablanca · Fès
        </p>
      </div>
    </footer>
  );
}
