import { createFileRoute, Link } from "@tanstack/react-router";
import hero from "@/assets/hero.jpg";
import { Button } from "@/components/ui/button";
import { SiteHeader } from "@/components/loredo/SiteHeader";
import { SiteFooter } from "@/components/loredo/SiteFooter";
import { Palette } from "@/components/loredo/Palette";
import { Ornament, ZelligeStar } from "@/components/loredo/ZelligeStar";
import { collections } from "@/lib/collections";
import { contacts, ecrin } from "@/lib/catalogue-data";
import { waLink } from "@/lib/whatsapp";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "LOREDO Chocolatier — Catalogue 2026" },
      {
        name: "description",
        content:
          "Packs, tablettes, coffrets et ballotins à composer parmi 59 pièces numérotées. Boutiques à Casablanca et Fès, commande sur WhatsApp.",
      },
      { property: "og:title", content: "LOREDO Chocolatier — Catalogue 2026" },
      {
        property: "og:description",
        content:
          "Packs, tablettes, coffrets et ballotins à composer parmi 59 pièces numérotées. Boutiques à Casablanca et Fès, commande sur WhatsApp.",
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
    title: "Deux boutiques",
    text: "À Casablanca, quartier des Hôpitaux, et à Fès, rue Ait Skato.",
  },
  {
    n: "II",
    title: "59 pièces numérotées",
    text: "Chocolats, dragées et galets à choisir un par un pour composer votre ballotin.",
  },
  {
    n: "III",
    title: "Commande sur WhatsApp",
    text: "Envoyez la référence d'un pack ou les numéros de vos pièces : nous préparons votre commande.",
  },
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
          <p className="eyebrow animate-rise text-muted-foreground">
            Chocolatier — Casablanca · Fès
          </p>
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
              <a
                href={waLink("Bonjour LOREDO, je souhaite passer une commande.")}
                target="_blank"
                rel="noopener noreferrer"
              >
                Commander sur WhatsApp
              </a>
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
              <p className="eyebrow text-muted-foreground">Sept univers</p>
              <h2 className="display mt-4 text-5xl md:text-7xl">Les Collections</h2>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">
              Packs prêts à offrir, tablettes, coffrets et valises, et trois familles de pièces pour
              composer votre ballotin au poids.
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
                  <span className="font-serif text-lg italic text-muted-foreground">
                    {c.number}
                  </span>
                </div>
                <p className="mt-2 text-sm text-muted-foreground">{c.ambiance}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* L'Écrin */}
      <section id="ecrin" className="scroll-mt-8 py-28 md:py-36">
        <div className="mx-auto grid max-w-7xl gap-14 px-6 md:grid-cols-[1.3fr_1fr] md:items-center md:px-10">
          <img
            src={ecrin.img}
            alt="Sac LOREDO crème, cordon marine et papier de soie bleu nuit"
            loading="lazy"
            width={1400}
            height={874}
            className="w-full object-cover"
          />
          <div>
            <p className="eyebrow text-muted-foreground">L'Écrin LOREDO</p>
            <h2 className="display mt-4 text-5xl md:text-6xl">{ecrin.accroche}</h2>
            <p className="mt-6 max-w-md text-sm leading-relaxed text-muted-foreground">
              {ecrin.texte}
            </p>
          </div>
        </div>
      </section>

      {/* Catalogue */}
      <section
        id="catalogue"
        data-collection="catalogue"
        className="relative scroll-mt-8 overflow-hidden bg-c-bg text-c-fg"
      >
        <div className="zellige pointer-events-none absolute inset-0 text-c-accent opacity-[0.06]" />
        <div className="relative mx-auto grid max-w-6xl gap-14 px-6 py-28 md:grid-cols-[1fr_auto] md:items-center md:px-10 md:py-36">
          <div>
            <Ornament className="text-c-accent" />
            <p className="eyebrow mt-8 text-c-accent">Nos catalogues</p>
            <h2 className="display mt-6 text-5xl md:text-7xl">
              À feuilleter, <em>page par page.</em>
            </h2>
            <p className="mt-6 max-w-md text-sm leading-relaxed opacity-80">
              Tous nos packs, tablettes, coffrets et les 59 pièces du ballotin réunis en 23 pages.
              Téléchargez-le ou partagez-le.
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <Button asChild variant="luxe" size="luxe">
                <a href="/media/catalogue-loredo.pdf" download>
                  Télécharger le PDF
                </a>
              </Button>
              <Button asChild variant="luxe" size="luxe">
                <a
                  href={waLink("Bonjour LOREDO, je souhaite commander depuis votre catalogue.")}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Commander sur WhatsApp
                </a>
              </Button>
            </div>
            <div className="mt-14 border-t border-c-accent/30 pt-8">
              <p className="eyebrow text-c-accent">Le deuxième catalogue</p>
              <p className="mt-3 font-serif text-3xl">Collection 2027</p>
              <p className="mt-2 max-w-md text-sm leading-relaxed opacity-80">
                81 coffrets : L'Olivier de Marrakech, Nuance d'Or, Signature, Lazuli, Iconic et
                plus, avec leurs prix.
              </p>
              <Button asChild variant="luxe" size="luxe" className="mt-6">
                <Link to="/collection-2027">Voir la Collection 2027</Link>
              </Button>
            </div>
          </div>
          <video
            src="/media/flipbook.mp4"
            poster="/media/flipbook-poster.jpg"
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            width={1080}
            height={1920}
            className="mx-auto aspect-[9/16] w-64 bg-c-soft md:w-80"
          />
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="scroll-mt-8 bg-tadelakt py-28 md:py-36">
        <div className="mx-auto max-w-5xl px-6 text-center md:px-10">
          <ZelligeStar className="mx-auto h-4 w-4 text-gold" />
          <p className="eyebrow mt-6 text-muted-foreground">Nos boutiques</p>
          <h2 className="display mt-4 text-5xl md:text-6xl">Casablanca &amp; Fès</h2>
        </div>
        <div className="mx-auto mt-16 grid max-w-5xl gap-px bg-border md:grid-cols-2">
          {contacts.map((c) => (
            <div key={c.ville} className="bg-tadelakt px-8 py-10 text-center">
              <h3 className="font-serif text-3xl font-normal">{c.ville}</h3>
              <p className="mt-3 text-sm text-muted-foreground">{c.adresse}</p>
              <p className="mt-1 text-sm text-muted-foreground">{c.tel}</p>
              <Button asChild variant="luxe-solid" size="luxe" className="mt-8">
                <a
                  href={waLink("Bonjour LOREDO, je souhaite passer une commande.", c.ville)}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  WhatsApp {c.ville}
                </a>
              </Button>
            </div>
          ))}
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}
