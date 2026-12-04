import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { SiteHeader } from "@/components/loredo/SiteHeader";
import { SiteFooter } from "@/components/loredo/SiteFooter";
import { Palette } from "@/components/loredo/Palette";
import { Ornament, ZelligeStar } from "@/components/loredo/ZelligeStar";
import { collections, getCollection, getNeighbours } from "@/lib/collections";
import { FicheSheet } from "@/components/loredo/Fiche";
import { PieceGrid, PriceTable } from "@/components/loredo/Pieces";
import { waLink } from "@/lib/whatsapp";

const ballotinSteps = [
  { title: "Choisissez le poids", text: "250 g, 500 g ou 1 kg." },
  {
    title: "Choisissez le ballotin",
    text: "Chocolats, dragées (pécan, réglisse, macadamia, caramels) ou galets amandes.",
  },
  {
    title: "Choisissez vos pièces",
    text: "Notez les numéros de vos pièces préférées et envoyez-les-nous sur WhatsApp.",
  },
];

export const Route = createFileRoute("/collections/$slug")({
  loader: ({ params }) => {
    const collection = getCollection(params.slug);
    if (!collection) throw notFound();
    return { collection };
  },
  head: ({ loaderData }) => {
    const c = loaderData?.collection;
    const title = c ? `${c.name} — LOREDO Chocolatier` : "Collection — LOREDO Chocolatier";
    const description = c ? `${c.ambiance} ${c.intro}` : "Une collection LOREDO Chocolatier.";
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:type", content: "article" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
    };
  },
  notFoundComponent: () => (
    <div className="flex min-h-screen flex-col items-center justify-center gap-6 px-6 text-center">
      <h1 className="display text-5xl">Collection introuvable</h1>
      <Button asChild variant="luxe" size="luxe">
        <Link to="/" hash="collections">
          Toutes les collections
        </Link>
      </Button>
    </div>
  ),
  component: CollectionPage,
});

function CollectionPage() {
  const { collection: c } = Route.useLoaderData();
  const { prev, next } = getNeighbours(c.slug);

  return (
    <div data-collection={c.slug} className="min-h-screen bg-c-bg text-c-fg">
      <SiteHeader />

      <main>
        {/* Opening spread */}
        <section className="relative overflow-hidden">
          <div className="zellige pointer-events-none absolute -left-16 top-0 h-full w-1/4 text-c-accent opacity-[0.08]" />
          <div
            key={c.slug}
            className="relative mx-auto grid max-w-7xl gap-14 px-6 pb-24 pt-10 md:grid-cols-[1fr_1.05fr] md:items-center md:px-10 md:pb-32"
          >
            <div className="animate-rise">
              <p className="eyebrow flex items-center gap-3 text-c-accent">
                <ZelligeStar className="h-3 w-3" /> Collection {c.number}
              </p>
              <h1 className="display mt-6 text-5xl md:text-7xl">{c.name}</h1>
              <p className="mt-6 font-serif text-2xl italic opacity-90 md:text-3xl">{c.ambiance}</p>
              <p className="mt-8 max-w-md text-sm leading-relaxed opacity-75">{c.intro}</p>
              <div className="mt-12 max-w-md">
                <p className="eyebrow mb-5 opacity-70">Palette de la collection</p>
                <Palette names={c.palette} />
              </div>
            </div>
            <div className="relative animate-fade">
              <div className="arch-outline absolute -inset-4 hidden md:block" />
              <div className="arch aspect-[4/5] bg-c-soft">
                <img
                  src={c.image}
                  alt={`Chocolats de la collection ${c.name}`}
                  width={1024}
                  height={1280}
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Contenu de la collection */}
        {c.kind === "fiches" && c.fiches && (
          <section className="bg-c-bg">
            <div className="mx-auto max-w-6xl divide-y divide-c-line border-t border-c-line px-6 md:px-10">
              {c.fiches.map((f, i) => (
                <FicheSheet key={f.ref} fiche={f} flip={i % 2 === 1} />
              ))}
            </div>
          </section>
        )}

        {c.kind === "pieces" && c.pieces && (
          <section className="bg-c-soft py-24 md:py-32">
            <div className="mx-auto max-w-6xl px-6 md:px-10">
              <div className="flex flex-col items-center text-center">
                <Ornament className="text-c-accent" />
                <h2 className="display mt-8 text-4xl md:text-6xl">À choisir pour votre ballotin</h2>
                <p className="mt-5 max-w-lg text-sm leading-relaxed opacity-75">
                  Notez les numéros de vos pièces préférées et envoyez-les-nous : nous composons
                  votre ballotin au poids.
                </p>
              </div>
              {c.prices && (
                <div className="mx-auto mt-14 max-w-3xl">
                  <PriceTable prices={c.prices} />
                </div>
              )}
              <div className="mt-16">
                <PieceGrid pieces={c.pieces} />
              </div>
              <div className="mt-16 flex flex-wrap justify-center gap-4">
                <Button
                  asChild
                  variant="luxe-solid"
                  size="luxe"
                  className="border-c-fg bg-c-fg text-c-bg hover:bg-c-accent hover:border-c-accent"
                >
                  <a
                    href={waLink(
                      `Bonjour LOREDO, je souhaite composer un ballotin (${c.short}). Poids : … Numéros choisis : …`,
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Envoyer mes numéros
                  </a>
                </Button>
                <Button asChild variant="luxe" size="luxe">
                  <Link to="/collections/$slug" params={{ slug: "ballotin" }}>
                    Comment composer
                  </Link>
                </Button>
              </div>
            </div>
          </section>
        )}

        {c.kind === "ballotin" && c.prices && (
          <section className="bg-c-soft py-24 md:py-32">
            <div className="mx-auto max-w-6xl px-6 md:px-10">
              <ol className="grid gap-px bg-c-line md:grid-cols-3">
                {ballotinSteps.map((step, i) => (
                  <li key={step.title} className="bg-c-soft px-8 py-10">
                    <span className="font-serif text-3xl italic text-c-accent">{i + 1}</span>
                    <h3 className="mt-4 font-serif text-3xl font-normal">{step.title}</h3>
                    <p className="mt-3 text-sm leading-relaxed opacity-75">{step.text}</p>
                  </li>
                ))}
              </ol>

              <div className="mx-auto mt-20 max-w-3xl">
                <p className="eyebrow mb-4 text-center opacity-70">Nos ballotins · prix au poids</p>
                <PriceTable prices={c.prices} />
              </div>

              <div className="mt-20 grid gap-10 sm:grid-cols-3">
                {collections
                  .filter((x) => x.kind === "pieces")
                  .map((x) => (
                    <Link
                      key={x.slug}
                      to="/collections/$slug"
                      params={{ slug: x.slug }}
                      data-collection={x.slug}
                      className="group block"
                    >
                      <div className="arch aspect-[4/5] bg-c-soft">
                        <img
                          src={x.image}
                          alt={x.name}
                          loading="lazy"
                          className="h-full w-full object-cover transition-transform duration-[1.6s] ease-out group-hover:scale-[1.04]"
                        />
                      </div>
                      <h3 className="mt-5 font-serif text-3xl font-normal">{x.name}</h3>
                      <p className="mt-1 text-sm opacity-75">{x.intro}</p>
                    </Link>
                  ))}
              </div>

              <div className="mt-16 flex flex-wrap justify-center gap-4">
                <Button
                  asChild
                  variant="luxe-solid"
                  size="luxe"
                  className="border-c-fg bg-c-fg text-c-bg hover:bg-c-accent hover:border-c-accent"
                >
                  <a
                    href={waLink(
                      "Bonjour LOREDO, je souhaite composer un ballotin. Poids : … Ballotin : … Numéros choisis : …",
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Commander mon ballotin
                  </a>
                </Button>
              </div>
              <p className="mt-8 text-center text-xs opacity-60">
                Liste des ingrédients et des allergènes disponible en boutique.
              </p>
            </div>
          </section>
        )}

        {/* Colour band */}
        <section aria-label="Bande chromatique" className="grid h-40 grid-cols-5 md:h-56">
          {c.palette.map((name, i) => (
            <div
              key={name}
              className="flex items-end p-4"
              style={{ backgroundColor: `var(--s${i + 1})` }}
            >
              <span className="sr-only">{name}</span>
            </div>
          ))}
        </section>

        {/* Navigation between collections */}
        <nav className="mx-auto grid max-w-7xl grid-cols-2 px-6 py-16 md:px-10">
          <Link
            to="/collections/$slug"
            params={{ slug: prev.slug }}
            className="group flex flex-col gap-2"
          >
            <span className="eyebrow opacity-60">← Précédente</span>
            <span className="font-serif text-2xl transition-opacity group-hover:opacity-70 md:text-4xl">
              {prev.name}
            </span>
          </Link>
          <Link
            to="/collections/$slug"
            params={{ slug: next.slug }}
            className="group flex flex-col items-end gap-2 text-right"
          >
            <span className="eyebrow opacity-60">Suivante →</span>
            <span className="font-serif text-2xl transition-opacity group-hover:opacity-70 md:text-4xl">
              {next.name}
            </span>
          </Link>
        </nav>
      </main>

      <SiteFooter />
    </div>
  );
}
