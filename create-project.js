import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = __dirname;

function writeFile(filePath, content) {
  const fullPath = path.join(root, filePath);
  const dir = path.dirname(fullPath);
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(fullPath, content, "utf8");
  console.log(`Created: ${filePath}`);
}

// package.json
writeFile("package.json", JSON.stringify({
  name: "consultant-website",
  private: true,
  version: "0.0.0",
  type: "module",
  scripts: {
    dev: "vite",
    build: "tsc && vite build",
    preview: "vite preview",
  },
  dependencies: {
    "@tanstack/react-query": "^5.101.2",
    "@tanstack/react-router": "^1.170.17",
    react: "^19.2.7",
    "react-dom": "^19.2.7",
  },
  devDependencies: {
    "@tailwindcss/postcss": "^4.3.2",
    "@tanstack/router-vite-plugin": "^1.167.19",
    "@types/react": "^19.2.17",
    "@types/react-dom": "^19.2.3",
    "@vitejs/plugin-react": "^6.0.3",
    autoprefixer: "^10.5.2",
    postcss: "^8.5.16",
    tailwindcss: "^4.3.2",
    typescript: "~6.0.2",
    vite: "^8.1.1",
  },
}, null, 2));

// vite.config.ts
writeFile("vite.config.ts", `import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { TanStackRouterVite } from "@tanstack/router-vite-plugin";

export default defineConfig({
  plugins: [react(), TanStackRouterVite()],
  resolve: {
    alias: {
      "@": "/src",
    },
  },
});
`);

// postcss.config.js
writeFile("postcss.config.js", `export default {
  plugins: {
    '@tailwindcss/postcss': {},
    autoprefixer: {},
  },
}
`);

// tailwind.config.js
writeFile("tailwind.config.js", `/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: { DEFAULT: "hsl(var(--primary))", foreground: "hsl(var(--primary-foreground))" },
        accent: "hsl(var(--accent))",
        border: "hsl(var(--border))",
        "muted-foreground": "hsl(var(--muted-foreground))",
      },
      fontFamily: {
        heading: ["DM Serif Display", "serif"],
        body: ["Fira Sans", "sans-serif"],
      },
    },
  },
  plugins: [],
}
`);

// index.html
writeFile("index.html", `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Meridian Consultancy</title>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.tsx"></script>
  </body>
</html>
`);

// tsconfig.json
writeFile("tsconfig.json", JSON.stringify({
  compilerOptions: {
    target: "ES2020",
    useDefineForClassFields: true,
    lib: ["ES2020", "DOM", "DOM.Iterable"],
    module: "ESNext",
    skipLibCheck: true,
    moduleResolution: "bundler",
    allowImportingTsExtensions: true,
    resolveJsonModule: true,
    isolatedModules: true,
    noEmit: true,
    jsx: "react-jsx",
    strict: true,
    noUnusedLocals: true,
    noUnusedParameters: true,
    noFallthroughCasesInSwitch: true,
    baseUrl: ".",
    paths: { "@/*": ["./src/*"] },
  },
  include: ["src"],
  references: [{ path: "./tsconfig.node.json" }],
}, null, 2));

// tsconfig.node.json
writeFile("tsconfig.node.json", JSON.stringify({
  compilerOptions: {
    composite: true,
    module: "ESNext",
    moduleResolution: "bundler",
    allowSyntheticDefaultImports: true,
  },
  include: ["vite.config.ts"],
}, null, 2));

// ============== src/ files ==============
writeFile("src/styles.css", `@import "tailwindcss";
@layer base {
  :root {
    --background: 0 0% 100%;
    --foreground: 222.2 84% 4.9%;
    --primary: 222.2 47.4% 11.2%;
    --primary-foreground: 210 40% 98%;
    --accent: 210 40% 96.1%;
    --border: 214.3 31.8% 91.4%;
    --muted-foreground: 215.4 16.3% 46.9%;
  }
}
`);

writeFile("src/main.tsx", `import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { createRouter, RouterProvider } from "@tanstack/react-router";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { routeTree } from "./routeTree.gen";
import "./styles.css";

const queryClient = new QueryClient();
const router = createRouter({ routeTree, context: { queryClient } });

declare module "@tanstack/react-router" {
  interface Register { router: typeof router; }
}

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
      <RouterProvider router={router} />
    </QueryClientProvider>
  </StrictMode>
);
`);

writeFile("src/vite-env.d.ts", `/// <reference types="vite/client" />
`);

// routes/__root.tsx
writeFile("src/routes/__root.tsx", `import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Outlet, createRootRouteWithContext, HeadContent, Scripts } from "@tanstack/react-router";
import { type ReactNode } from "react";
import appCss from "../styles.css?url";

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Meridian — Forandringsledelseskonsulent" },
      { name: "description", content: "Helping organizations navigate transformation with clarity, purpose, and lasting impact." },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=DM+Serif+Display&family=Fira+Sans:wght@300;400;500;600&display=swap" },
      { rel: "icon", href: "/favicon.ico", type: "image/x-icon" },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head><HeadContent /></head>
      <body>{children}<Scripts /></body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  return (
    <QueryClientProvider client={queryClient}>
      <Outlet />
    </QueryClientProvider>
  );
}
`);

// routes/index.tsx
writeFile("src/routes/index.tsx", `import { createFileRoute } from "@tanstack/react-router";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import Hero from "@/components/home/Hero";
import Services from "@/components/home/Services";
import Process from "@/components/home/Process";
import CaseStudies from "@/components/home/CaseStudies";
import Testimonials from "@/components/home/Testimonials";
import CTA from "@/components/home/CTA";

export const Route = createFileRoute("/")({
  component: Home,
});

function Home() {
  return (
    <div className="min-h-screen bg-background font-body text-foreground">
      <SiteHeader />
      <Hero />
      <Services />
      <Process />
      <CaseStudies />
      <Testimonials />
      <CTA />
      <SiteFooter />
    </div>
  );
}
`);

// routes/case-studies.tsx (copy from earlier)
writeFile("src/routes/case-studies.tsx", `import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { FadeUp } from "@/components/fade-up";

export const Route = createFileRoute("/case-studies")({
  head: () => ({
    meta: [
      { title: "Case Studies — Meridian Consultancy" },
      { name: "description", content: "Reelle transformationer. Ærlige resultater." },
    ],
  }),
  component: CaseStudies,
});

const cases = [
  { client: "Northwind Logistics", sector: "Logistik · 4.200 medarbejdere", title: "Omstrukturering af en 40 år gammel driftsmodel uden at miste de mennesker, der havde opbygget den.", result: "Bevarede 94% af frontlinjepersonalet gennem en fuld organisationsomlægning; beslutningstiden blev reduceret med 38%." },
  { client: "Meridian Health", sector: "Sundhedsvæsen · 12 hospitaler", title: "Sammenføring af tolv regionale hospitaler under én klinisk kultur.", result: "Rapportering af patientsikkerhedshændelser op 3x inden for 18 måneder; klinikerengagementscores på rekordniveau." },
  { client: "Atlas & Co", sector: "Finansielle tjenester · 900 medarbejdere", title: "Coaching af en grundlæggerledet virksomhed gennem dens første professionelle CEO-overgang.", result: "Succesfuld 18-måneders ledelsesoverdragelse; frivillig afgang blandt seniorpartnere holdt under 5%." },
  { client: "Kestrel Aerospace", sector: "Fremstilling · 2.100 medarbejdere", title: "Genopbygning af tillid efter en offentlig kvalitets- og sikkerhedskrise.", result: "Nye sikkerhedsrutiner indført på alle steder; intern tillidsindeks genoprettet til niveauet før krisen på 14 måneder." },
];

function CaseStudies() {
  return (
    <div className="min-h-screen bg-background font-body text-foreground">
      <SiteHeader />
      <section className="px-6 pt-20 pb-16 md:px-12 md:pt-28 md:pb-20">
        <div className="mx-auto max-w-5xl">
          <FadeUp><p className="text-sm font-medium uppercase tracking-[0.2em] text-accent">Cases</p></FadeUp>
          <FadeUp delay={0.1}><h1 className="mt-6 max-w-3xl font-heading text-4xl leading-[1.15] text-foreground md:text-6xl">Reelle transformationer. Ærlige resultater.</h1></FadeUp>
          <FadeUp delay={0.2}><p className="mt-8 max-w-2xl text-lg leading-relaxed text-muted-foreground md:text-xl">Et udvalg af engagementer fra de sidste fem år. Navne og tal deles med vores klienters tilladelse.</p></FadeUp>
        </div>
      </section>
      <section className="px-6 pb-20 md:px-12 md:pb-28">
        <div className="mx-auto max-w-5xl">
          <div className="divide-y divide-border/60 border-y border-border/60">
            {cases.map((c, i) => (
              <FadeUp key={c.client} delay={i * 0.05}>
                <article className="grid gap-6 py-12 md:grid-cols-[220px_1fr] md:gap-12 md:py-16">
                  <div><p className="font-heading text-xl text-foreground">{c.client}</p><p className="mt-2 text-xs uppercase tracking-[0.15em] text-muted-foreground">{c.sector}</p></div>
                  <div><h2 className="font-heading text-2xl leading-snug text-foreground md:text-3xl">{c.title}</h2><p className="mt-6 text-base leading-relaxed text-muted-foreground md:text-lg"><span className="text-accent">Resultat — </span>{c.result}</p></div>
                </article>
              </FadeUp>
            ))}
          </div>
          <div className="mt-16 text-center">
            <Link to="/contact" className="inline-flex items-center justify-center rounded-md bg-primary px-8 py-3.5 text-sm font-medium text-primary-foreground transition-all duration-300 hover:bg-primary/90 hover:shadow-lg">Diskuter dit engagement</Link>
          </div>
        </div>
      </section>
      <SiteFooter />
    </div>
  );
}
`);

// components
writeFile("src/components/site-header.tsx", `import { Link } from "@tanstack/react-router";
export function SiteHeader() {
  return (
    <header className="border-b border-border/60 px-6 py-4 md:px-12">
      <div className="mx-auto flex max-w-5xl items-center justify-between">
        <Link to="/" className="font-heading text-xl text-primary">Meridian</Link>
        <nav className="flex items-center gap-6 text-sm font-medium">
          <Link to="/case-studies" className="text-muted-foreground hover:text-foreground">Cases</Link>
          <Link to="/contact" className="text-muted-foreground hover:text-foreground">Kontakt</Link>
        </nav>
      </div>
    </header>
  );
}
`);

writeFile("src/components/site-footer.tsx", `import { Link } from "@tanstack/react-router";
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
              <li>hello@meridian.consulting</li>
              <li>+1 (415) 555 0142</li>
              <li>San Francisco · London</li>
            </ul>
          </div>
        </div>
        <div className="mt-12 border-t border-border/60 pt-6 text-xs text-muted-foreground">&copy; {new Date().getFullYear()} Meridian Consultancy. All rights reserved.</div>
      </div>
    </footer>
  );
}
`);

writeFile("src/components/fade-up.tsx", `import { motion, type MotionProps } from "framer-motion";
import type { ReactNode } from "react";
const variants = {
  hidden: { opacity: 0, y: 24 },
  visible: (delay: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] as const },
  }),
};
export function FadeUp({ children, delay = 0, className, as = "div", once = true }: { children: ReactNode; delay?: number; className?: string; as?: "div" | "p" | "h1" | "h2" | "h3" | "span"; once?: boolean }) {
  const Comp = motion[as] as React.ComponentType<MotionProps & { className?: string }>;
  return (
    <Comp initial="hidden" whileInView="visible" viewport={{ once, margin: "-60px" }} custom={delay} variants={variants} className={className}>
      {children}
    </Comp>
  );
}
`);

// home components stubs
const homeComponents = ["Hero", "Services", "Process", "CaseStudies", "Testimonials", "CTA"];
for (const comp of homeComponents) {
  writeFile(`src/components/home/${comp}.tsx`, `export default function ${comp}() {
  return <section id="${comp.toLowerCase()}" className="py-16"><div className="mx-auto max-w-5xl px-6"><h2 className="font-heading text-3xl">${comp}</h2><p className="mt-2 text-muted-foreground">Replace with actual content.</p></div></section>;
}
`);
}

console.log("\n✅ All files created! Run the following commands:\n");
console.log("  npm install");
console.log("  npm run dev\n");
console.log("Then open http://localhost:5173");