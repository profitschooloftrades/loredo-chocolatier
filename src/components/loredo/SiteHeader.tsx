import { Link } from "@tanstack/react-router";
import { Logo } from "./Logo";

export function SiteHeader() {
  return (
    <header className="relative z-20 text-c-fg">
      <div className="mx-auto grid max-w-7xl grid-cols-[1fr_auto_1fr] items-center px-6 py-6 md:px-10">
        <nav className="hidden gap-8 eyebrow md:flex">
          <Link to="/" hash="maison" className="opacity-80 transition-opacity hover:opacity-100">
            La Maison
          </Link>
          <Link to="/" hash="collections" className="opacity-80 transition-opacity hover:opacity-100">
            Collections
          </Link>
        </nav>
        <div className="col-start-2">
          <Logo />
        </div>
        <nav className="hidden justify-end gap-8 eyebrow md:flex">
          <Link to="/" hash="packaging" className="opacity-80 transition-opacity hover:opacity-100">
            L'Écrin
          </Link>
          <Link
            to="/collections/$slug"
            params={{ slug: "fin-annee" }}
            className="opacity-80 transition-opacity hover:opacity-100"
          >
            Fêtes 2026
          </Link>
        </nav>
      </div>
    </header>
  );
}
