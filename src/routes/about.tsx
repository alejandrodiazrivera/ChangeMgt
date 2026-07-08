import { createFileRoute } from "@tanstack/react-router";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { FadeUp } from "@/components/fade-up";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — Meridian Consultancy" },
      { name: "description", content: "Meet the practitioners behind Meridian: a small team of change strategists, organizational psychologists, and executive coaches." },
      { property: "og:title", content: "About — Meridian Consultancy" },
      { property: "og:description", content: "Meet the practitioners behind Meridian: change strategists, organizational psychologists, and executive coaches." },
    ],
  }),
  component: About,
});

const team = [
  {
    name: "Aria Nakamura",
    role: "Founder & Principal",
    bio: "20 års erfaring med at lede transformationer inden for sundhedsvæsenet, finans og teknologi. Tidligere hos McKinsey og IDEO.",
  },
  {
    name: "Marcus Ellery",
    role: "Head of Leadership Practice",
    bio: "Executive coach og organisationspsykolog. Fakultet ved INSEAD's program for forandringsledelse.",
  },
  {
    name: "Priya Shankar",
    role: "Culture & Systems Lead",
    bio: "Adfærdsforsker med fokus på, hvordan ritualer, incitamenter og sprog former organisationskulturen.",
  },
];

const values = [
  { title: "Lyt først", desc: "Vi går ind i hvert engagement med nysgerrighed, ikke konklusioner." },
  { title: "Guidér, don't dictate", desc: "Bæredygtig forandring tilhører dine medarbejdere, ikke en konsulents præsentation." },
  { title: "Design for the long arc", desc: "Vi måler succes på, hvad der forbliver, efter vi har forladt." },
];

function About() {
  return (
    <div className="min-h-screen bg-background font-body text-foreground">
      <SiteHeader />

      <section className="px-6 pt-20 pb-16 md:px-12 md:pt-28 md:pb-20">
        <div className="mx-auto max-w-5xl">
          <FadeUp>
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-accent">
              Om os
            </p>
          </FadeUp>
          <FadeUp delay={0.1}>
            <h1 className="mt-6 max-w-3xl font-heading text-4xl leading-[1.15] text-foreground md:text-6xl">
              Et mindre konsulenthus skabt til forandringer, der gør en reel forskel.
            </h1>
          </FadeUp>
          <FadeUp delay={0.2}>
            <p className="mt-8 max-w-2xl text-lg leading-relaxed text-muted-foreground md:text-xl">
              Meridian blev grundlagt i 2008 på en enkel overbevisning: organisationer
              har ikke brug for flere rammeværk — de har brug for tænkepartnere, der tager
              den menneskelige side af forandring lige så alvorligt som den strategiske.
            </p>
          </FadeUp>
        </div>
      </section>

      <section className="bg-secondary px-6 py-20 md:px-12 md:py-24">
        <div className="mx-auto max-w-5xl">
          <FadeUp>
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-accent">
              Det tror vi på
            </p>
          </FadeUp>
          <div className="mt-12 grid gap-10 md:grid-cols-3">
            {values.map((v, i) => (
              <FadeUp key={v.title} delay={i * 0.1}>
                <h3 className="font-heading text-xl text-foreground">{v.title}</h3>
                <p className="mt-3 text-base leading-relaxed text-muted-foreground">
                  {v.desc}
                </p>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 py-20 md:px-12 md:py-28">
        <div className="mx-auto max-w-5xl">
          <FadeUp>
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-accent">
              Teamet
            </p>
          </FadeUp>
          <FadeUp delay={0.05}>
            <h2 className="mt-4 font-heading text-3xl text-foreground md:text-4xl">
              Praktikere – ikke blot oplægsholdere.
            </h2>
          </FadeUp>
          <div className="mt-14 grid gap-12 md:grid-cols-3">
            {team.map((m, i) => (
              <FadeUp key={m.name} delay={0.1 + i * 0.1}>
                <div className="aspect-[4/5] w-full rounded-md bg-gradient-to-br from-accent/40 to-secondary" />
                <h3 className="mt-6 font-heading text-xl text-foreground">{m.name}</h3>
                <p className="text-sm text-accent">{m.role}</p>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {m.bio}
                </p>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}