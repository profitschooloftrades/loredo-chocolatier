import { ballotins, coffrets, composer, packs } from "@/lib/catalogue-data";

/** A product shown as a catalogue sheet: photo, contents, price. */
export type Fiche = {
  ref: string;
  name: string;
  subtitle: string;
  price: number;
  old?: number;
  priceLabel: string;
  image: string;
  rows: { item: string; qty: string }[];
  text: string[];
  gallery?: { name: string; weight: string; image: string }[];
};

/** A numbered piece to choose for a ballotin. */
export type Piece = { number: number; name: string; desc: string; tag: string; image: string };

export type Collection = {
  slug: string;
  number: string;
  name: string;
  short: string;
  ambiance: string;
  intro: string;
  /** Exactly five colours, in the order of the art direction. Values live in styles.css as --s1..--s5. */
  palette: [string, string, string, string, string];
  image: string;
  kind: "fiches" | "pieces" | "ballotin";
  fiches?: Fiche[];
  pieces?: Piece[];
  /** Ballotin prices that apply to the pieces of this collection. */
  prices?: { name: string; prices: Record<string, number> }[];
};

const toFiche = (p: (typeof packs)[number]): Fiche => ({
  ref: p.ref,
  name: p.name,
  subtitle: p.subtitle,
  price: p.price,
  old: "old" in p ? (p.old as number) : undefined,
  priceLabel: p.label,
  image: p.img,
  rows: p.contents.map((r) => ({ item: r.item, qty: r.qty })),
  text: [...p.text],
});

const bySection = (...sections: string[]) =>
  packs.filter((p) => sections.includes(p.section)).map(toFiche);

const coffretFiches: Fiche[] = coffrets.map((c) => ({
  ref: c.ref,
  name: c.name,
  subtitle: `${c.items.length} gourmandises dans un écrin en métal`,
  price: c.price,
  priceLabel: "Le coffret",
  image: c.img,
  rows: c.items.map((i) => ({ item: i.name, qty: i.weight })),
  text: [],
  gallery: c.items.map((i) => ({ name: i.name, weight: i.weight, image: i.img })),
}));

const pieces = (group: keyof typeof composer): Piece[] =>
  composer[group].map((p) => ({
    number: p.number,
    name: p.name,
    desc: p.desc,
    tag: p.tag,
    image: p.img,
  }));

const price = (...names: string[]) =>
  ballotins
    .filter((b) => names.includes(b.name))
    .map((b) => ({ name: b.name, prices: { ...b.prices } as Record<string, number> }));

export const collections: Collection[] = [
  {
    slug: "packs",
    number: "01",
    name: "Collection Packs",
    short: "Packs",
    ambiance: "Des attentions prêtes à offrir.",
    intro:
      "Tablettes, coffrets et ballotins réunis en packs : huit compositions, du Pack Irrésistible à l'Offre du Jour.",
    palette: ["Crème", "Beige sable", "Caramel", "Terracotta", "Cacao"],
    image: "/img/collections/packs.webp",
    kind: "fiches",
    fiches: bySection("COLLECTION PACKS"),
  },
  {
    slug: "tablettes",
    number: "02",
    name: "Nos Tablettes",
    short: "Tablettes",
    ambiance: "Fines, grandes et généreuses.",
    intro:
      "Cinq tablettes fines aux saveurs nouvelles, de grandes tablettes gourmandes et la tablette kunefe pistache en noir, lait ou dulcey.",
    palette: ["Beige amande", "Brun noisette", "Caramel doré", "Terracotta", "Crème"],
    image: "/img/collections/tablettes.webp",
    kind: "fiches",
    fiches: bySection("NOS TABLETTES", "NOS GRANDES TABLETTES"),
  },
  {
    slug: "coffrets",
    number: "03",
    name: "Coffrets & Valises",
    short: "Coffrets",
    ambiance: "L'art d'offrir.",
    intro:
      "Le coffret Galets, le Coffret Escale, la Valise Azure et la Valise Néo : des écrins garnis de chocolats, dragées et tablettes.",
    palette: ["Vert émeraude", "Bleu Majorelle", "Noir élégant", "Ivoire", "Champagne Gold"],
    image: "/img/collections/coffrets.webp",
    kind: "fiches",
    fiches: [...bySection("NOS COFFRETS"), ...coffretFiches],
  },
  {
    slug: "ballotin",
    number: "04",
    name: "Composez votre ballotin",
    short: "Ballotin",
    ambiance: "Votre sélection, au poids.",
    intro:
      "Choisissez le poids, le ballotin, puis vos pièces parmi nos 59 chocolats, dragées et galets numérotés.",
    palette: ["Rose poudré", "Bleu marine", "Ivoire", "Or", "Crème"],
    image: "/img/collections/ballotin.webp",
    kind: "ballotin",
    prices: ballotins.map((b) => ({
      name: b.name,
      prices: { ...b.prices } as Record<string, number>,
    })),
  },
  {
    slug: "chocolats",
    number: "05",
    name: "Les Chocolats",
    short: "Chocolats",
    ambiance: "Vingt-sept bonbons de chocolat.",
    intro:
      "Ganaches, pralinés, rochers et caramels, enrobés de chocolat noir, lait, blanc ou Dulcey. Pièces n°1 à 27.",
    palette: ["Noir profond", "Brun cacao", "Rouge Fès", "Cuivre", "Champagne Gold"],
    image: "/img/collections/chocolats.webp",
    kind: "pieces",
    pieces: pieces("chocolats"),
    prices: price("Ballotin chocolat"),
  },
  {
    slug: "dragees",
    number: "06",
    name: "Pécan, réglisse & caramels",
    short: "Dragées",
    ambiance: "Fruits secs enrobés et gourmandises.",
    intro: "Noix de pécan, macadamia, réglisse et caramels enrobés de chocolat. Pièces n°28 à 44.",
    palette: ["Ambre", "Caramel doré", "Miel", "Beige sable", "Brun toffee"],
    image: "/img/collections/dragees.webp",
    kind: "pieces",
    pieces: pieces("dragees"),
    prices: price("Ballotin pécan, réglisse, macadamia, caramels"),
  },
  {
    slug: "galets",
    number: "07",
    name: "Les Galets",
    short: "Galets",
    ambiance: "Amandes et noisettes enrobées.",
    intro:
      "Amandes et noisettes enrobées de chocolat, en couleurs et en saveurs. Pièces n°45 à 59.",
    palette: ["Vert pistache", "Vert olive", "Vert sauge", "Ivoire", "Laiton doré"],
    image: "/img/collections/galets.webp",
    kind: "pieces",
    pieces: pieces("galets"),
    prices: price("Ballotin galets amandes", "Mélange de galets dégustation"),
  },
];

export function getCollection(slug: string) {
  return collections.find((c) => c.slug === slug);
}

export function getNeighbours(slug: string) {
  const i = collections.findIndex((c) => c.slug === slug);
  const n = collections.length;
  return {
    prev: collections[(i - 1 + n) % n] as Collection,
    next: collections[(i + 1) % n] as Collection,
  };
}
