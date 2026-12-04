import { Link } from "@tanstack/react-router";
import { Logo } from "./Logo";

const link = "opacity-75 transition-colors hover:text-gold hover:opacity-100";

export function SiteHeader() {
  return (
    <header className="relative z-20 border-b border-gold/30 bg-ink text-background">
      <div className="mx-auto grid max-w-7xl grid-cols-[1fr_auto_1fr] items-center px-6 py-2 md:px-10">
        <nav className="eyebrow hidden gap-8 md:flex">
          <Link to="/" hash="maison" className={link}>
            La Maison
          </Link>
          <Link to="/" hash="collections" className={link}>
            Collections
          </Link>
        </nav>
        <div className="col-start-2">
          <Logo className="h-12 w-auto md:h-14" />
        </div>
        <nav className="eyebrow hidden justify-end gap-8 md:flex">
          <Link to="/" hash="catalogue" className={link}>
            Catalogue
          </Link>
          <Link to="/collection-2027" className={link}>
            Collection 2027
          </Link>
          <Link to="/" hash="contact" className={link}>
            Contact
          </Link>
        </nav>
      </div>
    </header>
  );
}
