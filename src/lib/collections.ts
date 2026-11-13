import noir from "@/assets/collection-noir.jpg";
import lait from "@/assets/collection-lait.jpg";
import blanc from "@/assets/collection-blanc.jpg";
import praline from "@/assets/collection-praline.jpg";
import pistache from "@/assets/collection-pistache.jpg";
import fruitsRouges from "@/assets/collection-fruits-rouges.jpg";
import caramel from "@/assets/collection-caramel.jpg";
import coffrets from "@/assets/collection-coffrets.jpg";
import finAnnee from "@/assets/collection-fin-annee.jpg";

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
  pieces: { name: string; note: string }[];
};

export const collections: Collection[] = [
  {
    slug: "noir",
    number: "01",
    name: "Chocolat Noir",
    short: "Noir",
    ambiance: "Mystérieuse, intense et luxueuse.",
    intro:
      "Des grands crus travaillés comme une nuit à Fès : profondeur du cacao, éclat du cuivre, une note de rouge qui s'attarde.",
    palette: ["Noir profond", "Brun cacao", "Rouge Fès", "Cuivre", "Champagne Gold"],
    image: noir,
    pieces: [
      { name: "Nuit de Fès", note: "Ganache 72 %, cacao d'Équateur" },
      { name: "Cuivre", note: "Praliné cacao et grué torréfié" },
      { name: "Médina", note: "Ganache aux épices douces" },
    ],
  },
  {
    slug: "lait",
    number: "02",
    name: "Chocolat au Lait",
    short: "Lait",
    ambiance: "Chaleureuse, douce et gourmande.",
    intro:
      "La douceur d'un après-midi de riad : lait onctueux, miel marocain et chaleur de la terre cuite.",
    palette: ["Caramel", "Beige sable", "Miel marocain", "Terracotta", "Crème"],
    image: lait,
    pieces: [
      { name: "Miel d'Atlas", note: "Ganache lait et miel de thym" },
      { name: "Sable", note: "Lait 40 %, sablé breton" },
      { name: "Terre", note: "Caramel au beurre, lait fondant" },
    ],
  },
  {
    slug: "blanc",
    number: "03",
    name: "Chocolat Blanc",
    short: "Blanc",
    ambiance: "Lumineuse, délicate et élégante.",
    intro:
      "Une collection de lumière : ivoire perlé, rose poudrée et la délicatesse d'un patio baigné de soleil.",
    palette: ["Blanc ivoire", "Blanc perlé", "Beige nacré", "Rose poudré", "Champagne"],
    image: blanc,
    pieces: [
      { name: "Perle", note: "Blanc vanille de Madagascar" },
      { name: "Rose de Kelaâ", note: "Ganache blanche à l'eau de rose" },
      { name: "Nacre", note: "Blanc, amande et fleur d'oranger" },
    ],
  },
  {
    slug: "praline",
    number: "04",
    name: "Praliné & Noisette",
    short: "Praliné",
    ambiance: "Naturelle, artisanale et généreuse.",
    intro:
      "Noisettes et amandes torréfiées lentement, broyées à l'ancienne pour un praliné au caractère franc.",
    palette: ["Beige amande", "Brun noisette", "Caramel doré", "Terracotta", "Crème"],
    image: praline,
    pieces: [
      { name: "Noisette du Rif", note: "Praliné 60 % fruits" },
      { name: "Amandine", note: "Amande torréfiée et fleur de sel" },
      { name: "Gianduja", note: "Noisette et chocolat lait" },
    ],
  },
  {
    slug: "pistache",
    number: "05",
    name: "Pistache",
    short: "Pistache",
    ambiance: "Fraîche, raffinée, inspirée des jardins marocains.",
    intro:
      "La fraîcheur des jardins Majorelle : pistache vive, olivier argenté et reflets de laiton.",
    palette: ["Vert pistache", "Vert olive", "Vert sauge", "Ivoire", "Laiton doré"],
    image: pistache,
    pieces: [
      { name: "Jardin", note: "Praliné pistache pure" },
      { name: "Olivier", note: "Ganache pistache et huile d'olive" },
      { name: "Laiton", note: "Pistache et fleur d'oranger" },
    ],
  },
  {
    slug: "fruits-rouges",
    number: "06",
    name: "Fruits Rouges",
    short: "Fruits Rouges",
    ambiance: "Fruitée, expressive et sophistiquée.",
    intro:
      "Grenade, framboise et cerise : des coques brillantes au cœur acidulé, comme un velours de Marrakech.",
    palette: ["Rouge grenat", "Rouge framboise", "Rose poudré", "Burgundy", "Ivoire"],
    image: fruitsRouges,
    pieces: [
      { name: "Grenade", note: "Pâte de fruit grenade, ganache noire" },
      { name: "Framboise", note: "Coulis framboise, chocolat 64 %" },
      { name: "Velours", note: "Cerise griotte et vanille" },
    ],
  },
  {
    slug: "caramel",
    number: "07",
    name: "Caramel",
    short: "Caramel",
    ambiance: "Gourmande et chaleureuse.",
    intro:
      "Un caramel coulant cuit à l'ambre, relevé de fleur de sel et de miel de montagne.",
    palette: ["Ambre", "Caramel doré", "Miel", "Beige sable", "Brun toffee"],
    image: caramel,
    pieces: [
      { name: "Ambre", note: "Caramel coulant fleur de sel" },
      { name: "Toffee", note: "Caramel beurre salé, lait" },
      { name: "Miel d'Or", note: "Caramel au miel d'euphorbe" },
    ],
  },
  {
    slug: "coffrets",
    number: "08",
    name: "Coffrets Premium",
    short: "Coffrets",
    ambiance: "Luxe marocain contemporain.",
    intro:
      "Coffrets rigides vert émeraude, zellige embossé et filet doré : l'art d'offrir selon LOREDO.",
    palette: ["Vert émeraude", "Bleu Majorelle", "Noir élégant", "Ivoire", "Champagne Gold"],
    image: coffrets,
    pieces: [
      { name: "Riad — 16 pièces", note: "Sélection des collections signature" },
      { name: "Majorelle — 24 pièces", note: "Grands crus et pralinés" },
      { name: "Palais — 48 pièces", note: "Coffret de réception" },
    ],
  },
  {
    slug: "fin-annee",
    number: "09",
    name: "Fin d'Année 2026",
    short: "Fin d'Année",
    ambiance: "Festive, raffinée, inspirée des réceptions marocaines.",
    intro:
      "Une édition limitée pour les fêtes : rouge profond, vert sapin et lueur des lanternes de laiton.",
    palette: ["Rouge profond", "Vert sapin", "Burgundy", "Champagne Gold", "Ivoire"],
    image: finAnnee,
    pieces: [
      { name: "Lanterne", note: "Ganache épices de fête" },
      { name: "Sapin", note: "Praliné pistache et pin" },
      { name: "Réception", note: "Coffret édition limitée" },
    ],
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
