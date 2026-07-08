import { createFileRoute, Link } from "@tanstack/react-router";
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
