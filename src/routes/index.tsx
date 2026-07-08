import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { FadeUp } from "@/components/fade-up";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Meridian — Forandringsledelseskonsulent" },
      { name: "description", content: "Helping organizations navigate transformation with clarity, purpose, and lasting impact." },
    ],
  }),
  component: Index,
});

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (delay: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] as const },
  }),
};

const stats = [
  { value: "200+", label: "Gennemførte transformationer" },
  { value: "18", label: "Års erfaring med forandringsledelse" },
  { value: "96%", label: "Tilfredse kunder" },
  { value: "12", label: "Brancher betjent" },
];

const clients = [
  "NORTHWIND", "ATLAS & CO", "MERIDIAN HEALTH", "KESTREL", "OAKLINE", "HARBOR"
];

const testimonials = [
  {
    quote:
      "Meridian gav os ikke en playbook — de gik ved vores side. Vores omstrukturering landede hos vores medarbejdere, ikke omkring dem.",
    name: "Elena Marsh",
    role: "COO, Northwind Logistics",
  },
  {
    quote:
      "Den klarhed, de bragte til et rodet kulturelt øjeblik, var ekstraordinær. Vi kom ud af det mere aligned, end vi nogensinde har været.",
    name: "David Okafor",
    role: "CEO, Atlas & Co",
  },
];

function Index() {
  return (
    <div className="min-h-screen bg-background font-body text-foreground">
      <SiteHeader />

      {/* Hero */}
      <section className="px-6 pt-16 pb-24 md:px-12 md:pt-24 md:pb-32">
        <div className="mx-auto max-w-5xl">
          <motion.p
            initial="hidden"
            animate="visible"
            custom={0}
            variants={fadeUp}
            className="text-sm font-medium uppercase tracking-[0.2em] text-accent"
          >
            Forandringsledelseskonsulent
          </motion.p>
          <motion.h1
            initial="hidden"
            animate="visible"
            custom={0.1}
            variants={fadeUp}
            className="mt-6 font-heading text-4xl leading-[1.15] text-foreground md:text-6xl lg:text-7xl"
          >
            Naviger forandring
            <br />
            med klarhed &amp; formål
          </motion.h1>
          <motion.p
            initial="hidden"
            animate="visible"
            custom={0.2}
            variants={fadeUp}
            className="mt-8 max-w-xl text-lg leading-relaxed text-muted-foreground md:text-xl"
          >
            Vi hjælper organisationer med at gennemføre forandringer med omtanke — ved at skabe sammenhæng mellem mennesker, strategi og kultur, så forandringerne får en varig effekt.
          </motion.p>
          <motion.div
            initial="hidden"
            animate="visible"
            custom={0.3}
            variants={fadeUp}
            className="mt-10 flex flex-wrap gap-4"
          >
            <Link
              to="/contact"
              className="inline-flex items-center justify-center rounded-md bg-primary px-7 py-3 text-sm font-medium text-primary-foreground transition-all duration-300 hover:bg-primary/90 hover:shadow-lg"
            >
              Start en samtale
            </Link>
            <Link
              to="/case-studies"
              className="inline-flex items-center justify-center rounded-md border border-border px-7 py-3 text-sm font-medium text-foreground transition-colors hover:bg-secondary"
            >
              Se vores arbejde
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Client logos */}
      <section className="border-y border-border/60 bg-secondary/50 px-6 py-10 md:px-12">
        <div className="mx-auto max-w-5xl">
          <p className="text-center text-xs font-medium uppercase tracking-[0.25em] text-muted-foreground">
            Betroet af ledere på tværs af brancher
          </p>
          <div className="mt-8 grid grid-cols-2 gap-x-8 gap-y-6 sm:grid-cols-3 md:grid-cols-6">
            {clients.map((c) => (
              <span
                key={c}
                className="text-center font-heading text-sm tracking-[0.15em] text-muted-foreground/80"
              >
                {c}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Philosophy */}
      <section className="px-6 py-20 md:px-12 md:py-28">
        <div className="mx-auto max-w-5xl">
          <div className="grid gap-12 md:grid-cols-2 md:gap-16">
            <FadeUp>
              <p className="text-sm font-medium uppercase tracking-[0.2em] text-accent">
                Vores tilgang
              </p>
              <h2 className="mt-4 font-heading text-3xl leading-tight text-foreground md:text-4xl">
                Forandringer er ikke en proces, der skal styres – de er en rejse, der skal ledes.
              </h2>
            </FadeUp>
            <FadeUp delay={0.15} className="flex flex-col justify-center">
              <p className="text-base leading-relaxed text-muted-foreground md:text-lg">
                Enhver organisation har sin egen rytme. Derfor begynder vi med at lytte – til jeres medarbejdere, kultur og historie – og skaber derefter i fællesskab en vej frem, der opleves autentisk frem for påtvunget. Vores arbejde bygger på empati, erfaring og et fokus på bæredygtige resultater.
              </p>
            </FadeUp>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-secondary px-6 py-20 md:px-12 md:py-24">
        <div className="mx-auto max-w-5xl">
          <div className="grid grid-cols-2 gap-10 md:grid-cols-4">
            {stats.map((s, i) => (
              <FadeUp key={s.label} delay={i * 0.08}>
                <p className="font-heading text-4xl text-primary md:text-5xl">
                  {s.value}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {s.label}
                </p>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="px-6 py-20 md:px-12 md:py-28">
        <div className="mx-auto max-w-5xl">
          <FadeUp>
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-accent">
              Hvad vi tilbyder
            </p>
          </FadeUp>
          <FadeUp delay={0.05}>
            <h2 className="mt-4 font-heading text-3xl text-foreground md:text-4xl">
              Services
            </h2>
          </FadeUp>

          <div className="mt-14 grid gap-10 md:grid-cols-3">
            {[
              {
                title: "Organisationsudvikling",
                desc: "Omstrukturér med formål. Vi hjælper lederteams med at redesigne driftsmodeller, samtidig med at vi bevarer det menneskelige stof, der gør jeres organisation unik.",
              },
              {
                title: "Ledelsescoaching",
                desc: "Udstyr dine ledere til at guide andre gennem usikkerhed. Vores coaching bygger på modstandskraft, følelsesmæssig intelligens og strategisk klarhed.",
              },
              {
                title: "Kulturtilpasning",
                desc: "Tilpas adfærd med værdier. Vi kortlægger kulturelle strømninger, identificerer friktionspunkter og skaber ritualer, der styrker den ønskede kultur.",
              },
            ].map((service, i) => (
              <FadeUp key={service.title} delay={0.1 + i * 0.1} className="group">
                <div className="h-px w-12 bg-accent transition-all duration-500 group-hover:w-20" />
                <h3 className="mt-6 font-heading text-xl text-foreground">
                  {service.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground md:text-base">
                  {service.desc}
                </p>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="bg-secondary px-6 py-20 md:px-12 md:py-28">
        <div className="mx-auto max-w-5xl">
          <FadeUp>
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-accent">
              Det siger vores kunder
            </p>
          </FadeUp>
          <div className="mt-12 grid gap-12 md:grid-cols-2 md:gap-16">
            {testimonials.map((t, i) => (
              <FadeUp key={t.name} delay={i * 0.1}>
                <p className="font-heading text-xl leading-relaxed text-foreground md:text-2xl">
                  &ldquo;{t.quote}&rdquo;
                </p>
                <div className="mt-6">
                  <p className="text-sm font-medium text-foreground">{t.name}</p>
                  <p className="text-sm text-muted-foreground">{t.role}</p>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-6 py-20 md:px-12 md:py-28">
        <div className="mx-auto max-w-3xl text-center">
          <FadeUp>
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-accent">
              Start samtalen
            </p>
            <h2 className="mt-4 font-heading text-3xl leading-tight text-foreground md:text-4xl">
              Enhver meningsfuld forandring starter med en enkelt samtale
            </h2>
            <p className="mx-auto mt-6 max-w-lg text-base leading-relaxed text-muted-foreground md:text-lg">
              Fortæl os, hvor du er, hvor du vil hen, og hvad der står i vejen. Vi vil svare inden for en arbejdsdag.
            </p>
            <Link
              to="/contact"
              className="mt-10 inline-flex items-center justify-center rounded-md bg-primary px-8 py-3.5 text-sm font-medium text-primary-foreground transition-all duration-300 hover:bg-primary/90 hover:shadow-lg"
            >
              Kontakt os
            </Link>
          </FadeUp>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}