import type { Collection, Piece } from "@/lib/collections";
import { dh } from "@/lib/whatsapp";

/** Grid of numbered pieces to choose for a ballotin. Sits inside a [data-collection] scope. */
export function PieceGrid({ pieces }: { pieces: Piece[] }) {
  return (
    <ul className="grid grid-cols-2 gap-x-6 gap-y-12 sm:grid-cols-3 lg:grid-cols-4">
      {pieces.map((p) => (
        <li key={p.number} className="flex flex-col">
          <div className="relative overflow-hidden bg-white">
            <img
              src={p.image}
              alt={p.name}
              loading="lazy"
              width={320}
              height={320}
              className="aspect-square w-full object-contain p-3"
            />
            <span className="absolute left-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-c-fg font-serif text-sm text-c-bg">
              {p.number}
            </span>
          </div>
          {p.tag && <p className="eyebrow mt-4 text-c-accent">{p.tag}</p>}
          <h3 className="mt-2 font-serif text-2xl leading-tight">{p.name}</h3>
          <p className="mt-1 text-sm leading-relaxed opacity-75">{p.desc}</p>
        </li>
      ))}
    </ul>
  );
}

/** Ballotin prices by weight (250 g, 500 g, 1 kg). */
export function PriceTable({ prices }: { prices: NonNullable<Collection["prices"]> }) {
  const weights = Object.keys(prices[0]?.prices ?? {});
  return (
    <table className="w-full text-sm">
      <thead>
        <tr className="border-b border-c-line">
          <th className="eyebrow py-3 text-left font-normal opacity-70">Ballotin</th>
          {weights.map((w) => (
            <th key={w} className="eyebrow py-3 text-right font-normal opacity-70">
              {w}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {prices.map((b) => (
          <tr key={b.name} className="border-b border-c-line">
            <td className="py-4 pr-4 font-serif text-xl">{b.name}</td>
            {weights.map((w) => (
              <td key={w} className="py-4 text-right font-medium whitespace-nowrap">
                {dh(b.prices[w])}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}
