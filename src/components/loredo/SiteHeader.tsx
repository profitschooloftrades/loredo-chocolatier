import { Link } from "@tanstack/react-router";
import { Logo } from "./Logo";

const link = "opacity-80 transition-opacity hover:opacity-100";

export function SiteHeader() {
  return (
    <header className="relative z-20 text-c-fg">
      <div className="mx-auto grid max-w-7xl grid-cols-[1fr_auto_1fr] items-start px-6 md:px-10">
        <nav className="eyebrow hidden gap-8 pt-9 md:flex">
          <Link to="/" hash="maison" className={link}>
            La Maison
          </Link>
          <Link to="/" hash="collections" className={link}>
            Collections
          </Link>
        </nav>
        <div className="col-start-2 bg-ink px-5 pb-4 pt-5 shadow-sm md:px-7">
          <Logo className="h-14 w-auto md:h-20" />
        </div>
        <nav className="eyebrow hidden justify-end gap-8 pt-9 md:flex">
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
