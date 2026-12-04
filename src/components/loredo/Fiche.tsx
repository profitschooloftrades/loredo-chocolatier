import type { Fiche } from "@/lib/collections";
import { dh, waLink } from "@/lib/whatsapp";
import { Button } from "@/components/ui/button";
import { ZelligeStar } from "./ZelligeStar";

/** One product, laid out like a page of the printed catalogue. Sits inside a [data-collection] scope. */
export function FicheSheet({ fiche: f, flip = false }: { fiche: Fiche; flip?: boolean }) {
  return (
    <article
      id={f.ref}
      className="grid scroll-mt-10 gap-10 py-16 md:grid-cols-2 md:items-center md:gap-16 md:py-24"
    >
      <div className={flip ? "md:order-2" : ""}>
        <div className="overflow-hidden bg-c-soft">
          <img
            src={f.image}
            alt={f.name}
            loading="lazy"
            width={1100}
            height={1100}
            className="aspect-square w-full object-cover"
          />
        </div>
      </div>

      <div>
        <p className="eyebrow flex items-center gap-3 text-c-accent">
          <ZelligeStar className="h-3 w-3" /> Réf. {f.ref}
        </p>
        <h3 className="display mt-5 text-5xl md:text-6xl">{f.name}</h3>
        <p className="mt-3 font-serif text-xl italic opacity-80">{f.subtitle}</p>

        <ul className="mt-8 space-y-3 text-sm">
          {f.rows.map((r) => (
            <li key={r.item} className="flex items-baseline gap-3">
              <span className="opacity-85">{r.item}</span>
              <span className="leader" />
              {r.qty && <span className="font-medium">{r.qty}</span>}
            </li>
          ))}
        </ul>

        <div className="mt-8 flex items-baseline gap-3 border-t border-c-line pt-6">
          <span className="eyebrow opacity-70">{f.priceLabel}</span>
          <span className="leader" />
          {f.old && (
            <span className="text-sm opacity-60">
              <s>{dh(f.old)}</s>
            </span>
          )}
          <span className="font-serif text-3xl">{dh(f.price)}</span>
        </div>
        {f.old && <p className="mt-2 text-right text-xs opacity-60">au lieu de {dh(f.old)}</p>}

        {f.text.length > 0 && (
          <div className="mt-8 space-y-3 font-serif text-xl italic leading-snug text-c-accent">
            {f.text.map((t) => (
              <p key={t}>{t}</p>
            ))}
          </div>
        )}

        {f.gallery && (
          <ul className="mt-8 grid grid-cols-3 gap-3 sm:grid-cols-4">
            {f.gallery.map((g) => (
              <li key={g.image} className="text-center">
                <img
                  src={g.image}
                  alt={g.name}
                  loading="lazy"
                  className="aspect-square w-full bg-white object-contain"
                />
                <p className="mt-2 text-[0.7rem] leading-tight opacity-80">{g.name}</p>
                <p className="text-[0.7rem] font-medium">{g.weight}</p>
              </li>
            ))}
          </ul>
        )}

        <Button
          asChild
          variant="luxe-solid"
          size="luxe"
          className="mt-10 border-c-fg bg-c-fg text-c-bg hover:bg-c-accent hover:border-c-accent"
        >
          <a
            href={waLink(`Bonjour LOREDO, je souhaite commander : ${f.name} (réf. ${f.ref}).`)}
            target="_blank"
            rel="noopener noreferrer"
          >
            Commander sur WhatsApp
          </a>
        </Button>
      </div>
    </article>
  );
}
