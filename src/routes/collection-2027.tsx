import { createFileRoute, Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { SiteHeader } from "@/components/loredo/SiteHeader";
import { SiteFooter } from "@/components/loredo/SiteFooter";
import { Ornament, ZelligeStar } from "@/components/loredo/ZelligeStar";
import { catalogue2027Url, collection2027 } from "@/lib/collection-2027";
import { dh, waLink } from "@/lib/whatsapp";

const total = collection2027.reduce((n, g) => n + g.items.length, 0);

export const Route = createFileRoute("/collection-2027")({
  head: () => ({
    meta: [
      { title: "Collection 2027 — LOREDO Chocolatier" },
      {
        name: "description",
        content: `Les ${total} coffrets de la Collection 2027 LOREDO, avec leurs références, formats et prix.`,
      },
      { property: "og:title", content: "Collection 2027 — LOREDO Chocolatier" },
      { property: "og:type", content: "website" },
    ],
  }),
  component: Collection2027,
});

const size = { GM: "Grand modèle", MM: "Moyen modèle", PM: "Petit modèle" } as Record<
  string,
  string
>;

function Collection2027() {
  return (
    <main>
      <section data-collection="catalogue" className="relative overflow-hidden bg-c-bg text-c-fg">
        <div className="zellige pointer-events-none absolute inset-0 text-c-accent opacity-[0.06]" />
        <SiteHeader />
        <div className="relative mx-auto max-w-4xl px-6 pb-24 pt-16 text-center md:pb-32 md:pt-24">
          <Ornament className="justify-center text-c-accent" />
          <p className="eyebrow mt-8 text-c-accent">Le deuxième catalogue</p>
          <h1 className="display mt-6 text-5xl md:text-7xl">
            Collection <em>2027</em>
          </h1>
          <p className="mx-auto mt-6 max-w-lg text-sm leading-relaxed opacity-80">
            {total} coffrets en {collection2027.length} collections, de L'Olivier de Marrakech à
            Lazuli. Chaque coffret avec sa photo, sa référence, son format et son prix.
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <Button asChild variant="luxe" size="luxe">
              <a href={catalogue2027Url} target="_blank" rel="noopener noreferrer">
                Feuilleter le catalogue 2027
              </a>
            </Button>
            <Button asChild variant="luxe" size="luxe">
              <Link to="/" hash="catalogue">
                Catalogue packs &amp; tablettes
              </Link>
            </Button>
          </div>
          <nav className="eyebrow mt-14 flex flex-wrap justify-center gap-x-6 gap-y-3 opacity-80">
            {collection2027.map((g, i) => (
              <a key={g.name} href={`#c${i}`} className="hover:text-c-accent">
                {g.name}
              </a>
            ))}
          </nav>
        </div>
      </section>

      <section className="bg-tadelakt py-20 md:py-28">
        <div className="mx-auto max-w-6xl space-y-24 px-6 md:px-10">
          {collection2027.map((g, i) => (
            <div key={g.name} id={`c${i}`} className="scroll-mt-8">
              <div className="flex items-baseline justify-between gap-4 border-b border-border pb-4">
                <h2 className="display text-4xl md:text-5xl">{g.name}</h2>
                <span className="eyebrow text-muted-foreground">
                  {g.items.length} {g.items.length > 1 ? "références" : "référence"}
                </span>
              </div>
              <ul className="mt-10 grid grid-cols-2 gap-x-6 gap-y-12 lg:grid-cols-3">
                {g.items.map((p, k) => (
                  <li key={`${p.ref}-${k}`} className="flex flex-col">
                    <img
                      src={p.image}
                      alt={`${p.name}${p.variant ? ` ${p.variant}` : ""}`}
                      loading="lazy"
                      width={1000}
                      height={1000}
                      className="aspect-square w-full object-cover"
                    />
                    <p className="eyebrow mt-4 text-muted-foreground">
                      Réf. {p.ref} · {p.format}
                    </p>
                    <h3 className="mt-2 font-serif text-2xl leading-tight">
                      {p.name}
                      {p.variant && (
                        <span className="ml-2 text-base italic text-muted-foreground">
                          {size[p.variant] ?? p.variant}
                        </span>
                      )}
                    </h3>
                    <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
                      <span className="whitespace-nowrap font-serif text-xl sm:text-2xl">
                        {dh(p.price)}
                      </span>
                      <a
                        href={waLink(
                          `Bonjour LOREDO, je souhaite commander : ${p.name}${p.variant ? ` ${p.variant}` : ""} (réf. ${p.ref}, Collection 2027).`,
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Commander ${p.name} sur WhatsApp`}
                        className="eyebrow shrink-0 border border-current px-3 py-2 text-[0.6rem] transition-colors hover:bg-ink hover:text-background"
                      >
                        Commander
                      </a>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          ))}
          <p className="flex items-center justify-center gap-3 text-center text-xs text-muted-foreground">
            <ZelligeStar className="h-3 w-3 text-gold" /> GM : grand modèle · MM : moyen modèle · PM
            : petit modèle
          </p>
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}
