import { createFileRoute, Link } from "@tanstack/react-router";
import hero from "@/assets/hero.jpg";
import packaging from "@/assets/packaging.jpg";
import { Button } from "@/components/ui/button";
import { SiteHeader } from "@/components/loredo/SiteHeader";
import { SiteFooter } from "@/components/loredo/SiteFooter";
import { Palette } from "@/components/loredo/Palette";
import { Ornament, ZelligeStar } from "@/components/loredo/ZelligeStar";
import { collections } from "@/lib/collections";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "LOREDO Chocolatier — Catalogue 2026" },
      {
        name: "description",
        content:
          "Neuf collections de chocolats de luxe, entre héritage marocain et élégance contemporaine.",
      },
      { property: "og:title", content: "LOREDO Chocolatier — Catalogue 2026" },
      {
        property: "og:description",
        content:
          "Neuf collections de chocolats de luxe, entre héritage marocain et élégance contemporaine.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const pillars = [
  {
    n: "I",
    title: "Héritage marocain",
    text: "Zellige, moucharabieh, tadelakt et laiton martelé — des savoir-faire évoqués avec retenue.",
  },
  {
    n: "II",
    title: "Luxe contemporain",
    text: "Des lignes épurées, des espaces généreux et une typographie d'une grande maison.",
  },
  {
    n: "III",
    title: "Chocolat d'exception",
    text: "Le chocolat reste toujours au centre : chaque pièce est le sujet, jamais le décor.",
  },
];

const packagingPoints = [
  { title: "Coffrets rigides", text: "Structures premium, fermeture aimantée, ruban satiné." },
  { title: "Embossage doré", text: "Filets de champagne gold et marquage à chaud discret." },
  { title: "Zellige revisité", text: "L'étoile à huit branches, gaufrée à sec, sans surcharge." },
  { title: "Intérieurs ivoire", text: "Calages accordés à la couleur de chaque collection." },
];

function Index() {
  return (
    <main>
      {/* Hero */}
      <section className="relative min-h-[100svh] overflow-hidden">
        <img
          src={hero}
          alt="Bonbons de chocolat noir sur un plateau en cuivre martelé dans un riad"
          width={1920}
          height={1088}
          className="absolute inset-0 h-full w-full animate-fade object-cover object-[70%_center]"
        />
        <div className="absolute inset-0 bg-hero-fade" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-fade-up" />
        <div className="absolute inset-x-0 top-0">
          <SiteHeader />
        </div>
        <div className="relative mx-auto flex min-h-[100svh] max-w-7xl flex-col justify-end px-6 pb-24 md:px-10 md:pb-32">
          <p className="eyebrow animate-rise text-muted-foreground">Catalogue — Collections 2026</p>
          <h1 className="display mt-6 max-w-3xl animate-rise text-6xl [animation-delay:150ms] md:text-8xl lg:text-[7.5rem]">
            L'élégance du chocolat, <em className="font-light text-primary">inspirée du Maroc.</em>
          </h1>
          <div className="mt-10 flex animate-rise flex-wrap gap-4 [animation-delay:300ms]">
            <Button asChild variant="luxe-solid" size="luxe">
              <Link to="/" hash="collections">
                Découvrir les collections
              </Link>
            </Button>
            <Button asChild variant="luxe" size="luxe">
              <Link to="/" hash="maison">
                La Maison
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Manifeste */}
      <section id="maison" className="relative scroll-mt-8 overflow-hidden py-28 md:py-40">
        <div className="zellige pointer-events-none absolute -right-24 top-0 h-full w-1/3 text-primary opacity-[0.08]" />
        <div className="relative mx-auto max-w-5xl px-6 text-center md:px-10">
          <Ornament className="justify-center text-gold" />
          <p className="eyebrow mt-8 text-muted-foreground">La Maison</p>
          <h2 className="display mx-auto mt-6 max-w-4xl text-4xl md:text-6xl">
            Une rencontre entre l'art de la chocolaterie internationale et la{" "}
            <em>richesse esthétique</em> du Maroc contemporain.
          </h2>
        </div>
        <div className="relative mx-auto mt-24 grid max-w-6xl gap-px bg-border px-0 md:grid-cols-3">
          {pillars.map((p) => (
            <div key={p.n} className="bg-background px-8 py-10 text-center md:px-12">
              <span className="font-serif text-2xl italic text-gold">{p.n}</span>
              <h3 className="mt-4 font-serif text-3xl font-normal">{p.title}</h3>
              <p className="mx-auto mt-4 max-w-xs text-sm leading-relaxed text-muted-foreground">
                {p.text}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Collections */}
      <section id="collections" className="scroll-mt-8 bg-tadelakt py-28 md:py-36">
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          <div className="flex flex-col items-start justify-between gap-6 border-b border-border pb-10 md:flex-row md:items-end">
            <div>
              <p className="eyebrow text-muted-foreground">Neuf univers chromatiques</p>
              <h2 className="display mt-4 text-5xl md:text-7xl">Les Collections</h2>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">
              Chaque collection possède sa propre palette, née de la rencontre entre les tons du
              cacao et les couleurs du Maroc.
            </p>
          </div>

          <div className="mt-16 grid gap-x-10 gap-y-20 sm:grid-cols-2 lg:grid-cols-3">
            {collections.map((c, i) => (
              <Link
                key={c.slug}
                to="/collections/$slug"
                params={{ slug: c.slug }}
                data-collection={c.slug}
                className={`group block ${i % 3 === 1 ? "lg:mt-16" : ""}`}
              >
                <div className="arch relative aspect-[4/5] bg-c-soft">
                  <img
                    src={c.image}
                    alt={`Collection ${c.name}`}
                    loading="lazy"
                    width={1024}
                    height={1280}
                    className="h-full w-full object-cover transition-transform duration-[1.6s] ease-out group-hover:scale-[1.04]"
                  />
                </div>
                <Palette names={c.palette} size="sm" className="mt-5" />
                <div className="mt-5 flex items-baseline justify-between gap-4">
                  <h3 className="font-serif text-3xl font-normal text-foreground">{c.name}</h3>
                  <span className="font-serif text-lg italic text-muted-foreground">{c.number}</span>
                </div>
                <p className="mt-2 text-sm text-muted-foreground">{c.ambiance}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Packaging */}
      <section id="packaging" className="scroll-mt-8 py-28 md:py-36">
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          <div className="grid gap-10 md:grid-cols-[1fr_1.2fr] md:items-end">
            <div>
              <p className="eyebrow text-muted-foreground">L'Écrin</p>
              <h2 className="display mt-4 text-5xl md:text-7xl">
                Un packaging <em>marocain contemporain.</em>
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-muted-foreground md:justify-self-end">
              Des coffrets modernes et luxueux, sans aspect artisanal bas de gamme. Le logo LOREDO
              reste parfaitement cohérent sur chaque écrin.
            </p>
          </div>
        </div>
        <div className="mx-auto mt-16 max-w-[110rem] px-0 md:px-10">
          <img
            src={packaging}
            alt="Coffrets LOREDO ivoire, émeraude, sauge, grenat et noir sur une console en pierre"
            loading="lazy"
            width={1920}
            height={1088}
            className="aspect-[16/9] w-full object-cover md:aspect-[21/9]"
          />
        </div>
        <div className="mx-auto mt-16 grid max-w-7xl gap-12 px-6 sm:grid-cols-2 md:px-10 lg:grid-cols-4">
          {packagingPoints.map((p) => (
            <div key={p.title} className="border-t border-border pt-6">
              <ZelligeStar className="h-4 w-4 text-gold" />
              <h3 className="mt-4 font-serif text-2xl font-normal">{p.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{p.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Fin d'année */}
      <section data-collection="fin-annee" className="relative overflow-hidden bg-c-bg text-c-fg">
        <div className="zellige pointer-events-none absolute inset-0 text-c-accent opacity-[0.07]" />
        <div className="relative mx-auto flex max-w-4xl flex-col items-center px-6 py-28 text-center md:py-36">
          <Ornament className="text-c-accent" />
          <p className="eyebrow mt-8 text-c-accent">Édition limitée</p>
          <h2 className="display mt-6 text-5xl md:text-7xl">
            Fin d'Année <em>2026</em>
          </h2>
          <p className="mt-6 max-w-lg text-sm leading-relaxed opacity-80">
            Rouge profond, vert sapin et lueur des lanternes : une collection festive inspirée de
            l'élégance des réceptions marocaines.
          </p>
          <Button asChild variant="luxe" size="luxe" className="mt-10">
            <Link to="/collections/$slug" params={{ slug: "fin-annee" }}>
              Découvrir l'édition
            </Link>
          </Button>
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}
