import { cn } from "@/lib/utils";

/** Renders a collection's five swatches. Must sit inside a [data-collection] scope. */
export function Palette({
  names,
  size = "md",
  className,
}: {
  names: readonly string[];
  size?: "sm" | "md";
  className?: string;
}) {
  if (size === "sm") {
    return (
      <div className={cn("flex", className)} aria-label={`Palette : ${names.join(", ")}`}>
        {names.map((n, i) => (
          <span
            key={n}
            title={n}
            className="h-2.5 flex-1 first:rounded-l-full last:rounded-r-full"
            style={{ backgroundColor: `var(--s${i + 1})` }}
          />
        ))}
      </div>
    );
  }
  return (
    <ul className={cn("grid grid-cols-5 gap-3", className)}>
      {names.map((n, i) => (
        <li key={n} className="flex flex-col gap-3">
          <span
            className="arch block aspect-[3/4] w-full border border-c-line"
            style={{ backgroundColor: `var(--s${i + 1})` }}
          />
          <span className="text-[0.65rem] leading-tight tracking-[0.18em] uppercase opacity-80">
            {n}
          </span>
        </li>
      ))}
    </ul>
  );
}
