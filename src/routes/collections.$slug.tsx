import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { SiteHeader } from "@/components/loredo/SiteHeader";
import { SiteFooter } from "@/components/loredo/SiteFooter";
import { Palette } from "@/components/loredo/Palette";
import { Ornament, ZelligeStar } from "@/components/loredo/ZelligeStar";
import { getCollection, getNeighbours } from "@/lib/collections";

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
              <h1 className="display mt-6 text-6xl md:text-8xl">{c.name}</h1>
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

        {/* Signature pieces */}
        <section className="bg-c-soft py-24 md:py-32">
          <div className="mx-auto max-w-5xl px-6 md:px-10">
            <div className="flex flex-col items-center text-center">
              <Ornament className="text-c-accent" />
              <h2 className="display mt-8 text-4xl md:text-6xl">Pièces signature</h2>
            </div>
            <ol className="mt-16 divide-y divide-c-line border-y border-c-line">
              {c.pieces.map((p, i) => (
                <li
                  key={p.name}
                  className="grid grid-cols-[3rem_1fr] items-baseline gap-4 py-8 md:grid-cols-[4rem_1fr_1fr]"
                >
                  <span className="font-serif text-xl italic text-c-accent">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="font-serif text-3xl font-normal">{p.name}</h3>
                  <p className="col-start-2 text-sm opacity-75 md:col-start-3 md:text-right">
                    {p.note}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </section>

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
