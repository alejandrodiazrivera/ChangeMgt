import { Link } from "@tanstack/react-router";

export function SiteHeader() {
  const navLink =
    "text-sm text-muted-foreground transition-colors hover:text-foreground";
  const active = { className: "text-foreground" };
  return (
    <header className="border-b border-border/60 px-6 py-6 md:px-12">
      <div className="mx-auto flex max-w-5xl items-center justify-between">
        <Link to="/" className="font-heading text-xl tracking-wide text-primary">
          Meridian
        </Link>
        <nav className="flex items-center gap-8">
          <Link to="/about" className={navLink} activeProps={active}>
            About
          </Link>
          <Link to="/case-studies" className={navLink} activeProps={active}>
            Case Studies
          </Link>
          <Link to="/contact" className={navLink} activeProps={active}>
            Contact
          </Link>
        </nav>
      </div>
    </header>
  );
}