import { Link } from "@tanstack/react-router";
import { ZelligeStar } from "./ZelligeStar";

export function Logo() {
  return (
    <Link to="/" className="group flex flex-col items-center leading-none" aria-label="LOREDO Chocolatier — accueil">
      <span className="flex items-center gap-2 font-serif text-2xl font-medium tracking-[0.34em]">
        LOREDO
      </span>
      <span className="mt-1 flex items-center gap-2 text-[0.55rem] tracking-[0.5em] uppercase opacity-80">
        <ZelligeStar className="h-2 w-2" />
        Chocolatier
        <ZelligeStar className="h-2 w-2" />
      </span>
    </Link>
  );
}
