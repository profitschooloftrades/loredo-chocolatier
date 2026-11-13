import { cn } from "@/lib/utils";

/** Eight-pointed Moroccan star (khatam), drawn with currentColor. */
export function ZelligeStar({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={cn("h-4 w-4", className)} aria-hidden="true">
      <g fill="none" stroke="currentColor" strokeWidth="1">
        <rect x="9" y="9" width="22" height="22" />
        <rect x="9" y="9" width="22" height="22" transform="rotate(45 20 20)" />
        <circle cx="20" cy="20" r="3" />
      </g>
    </svg>
  );
}

export function Ornament({ className }: { className?: string }) {
  return (
    <div className={cn("flex items-center gap-4", className)} aria-hidden="true">
      <span className="h-px w-12 bg-current opacity-40" />
      <ZelligeStar className="h-3.5 w-3.5 opacity-80" />
      <span className="h-px w-12 bg-current opacity-40" />
    </div>
  );
}
