import { Link } from "@tanstack/react-router";
export function SiteFooter() {
  return (
    <footer className="border-t border-border/60 px-6 py-12 md:px-12">
      <div className="mx-auto max-w-5xl">
        <div className="grid gap-10 md:grid-cols-4">
          <div className="md:col-span-2">
            <span className="font-heading text-xl text-primary">Meridian</span>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-muted-foreground">Forandringsledelseskonsulent, der hjælper organisationer med at navigere forandringer med klarhed, retning og varige resultater.</p>
          </div>
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-accent">Udforsk</p>
            <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
              <li><Link to="/about" className="hover:text-foreground">Om os</Link></li>
              <li><Link to="/case-studies" className="hover:text-foreground">Cases</Link></li>
              <li><Link to="/contact" className="hover:text-foreground">Kontakt</Link></li>
            </ul>
          </div>
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-accent">Kontakt</p>
            <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
              <li>alejandrodiazrivera@outlook.com</li>
              <li>+45 26492616</li>
              <li>cvr.nr: 12345678</li>
            </ul>
          </div>
        </div>
        <div className="mt-12 border-t border-border/60 pt-6 text-xs text-muted-foreground">&copy; {new Date().getFullYear()} Meridian Consultancy. All rights reserved.</div>
      </div>
    </footer>
  );
}
