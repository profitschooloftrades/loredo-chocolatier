import { Link } from "@tanstack/react-router";

/** The official LOREDO logo (white and gold). It always sits on dark brown. */
export function Logo({ className = "h-20 w-auto" }: { className?: string }) {
  return (
    <Link to="/" className="block" aria-label="LOREDO Chocolatier — accueil">
      <img
        src="/img/logo-loredo.png"
        alt="LOREDO Chocolatier"
        width={504}
        height={414}
        className={className}
      />
    </Link>
  );
}
