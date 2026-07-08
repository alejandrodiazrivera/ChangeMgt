import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { FadeUp } from "@/components/fade-up";

export const Route = createFileRoute("/case-studies")({
  head: () => ({
    meta: [
      { title: "Case Studies — Meridian Consultancy" },
      { name: "description", content: "Real transformations, honest outcomes." },
    ],
  }),
  component: CaseStudies,
});

const cases = [
  { client: "Northwind Logistics", sector: "Logistics · 4,200 employees", title: "Restructuring a 40-year-old operating model without losing the people who built it.", result: "Retained 94% of frontline staff through a full org redesign; time-to-decision cut by 38%." },
  { client: "Meridian Health", sector: "Healthcare · 12 hospitals", title: "Uniting twelve regional hospitals under one clinical culture.", result: "Patient-safety incident reporting up 3x within 18 months; clinician engagement scores at all-time high." },
  { client: "Atlas & Co", sector: "Financial Services · 900 employees", title: "Coaching a founder-led firm through its first professional CEO transition.", result: "Successful 18-month leadership handover; voluntary attrition among senior partners held below 5%." },
  { client: "Kestrel Aerospace", sector: "Manufacturing · 2,100 employees", title: "Rebuilding trust after a public quality-and-safety crisis.", result: "New safety rituals adopted across all sites; internal trust index recovered to pre-crisis levels in 14 months." },
];

function CaseStudies() {
  return (
    <div className="min-h-screen bg-background font-body text-foreground">
      <SiteHeader />
      <section className="px-6 pt-20 pb-16 md:px-12 md:pt-28 md:pb-20">
        <div className="mx-auto max-w-5xl">
          <FadeUp><p className="text-sm font-medium uppercase tracking-[0.2em] text-accent">Case Studies</p></FadeUp>
          <FadeUp delay={0.1}><h1 className="mt-6 max-w-3xl font-heading text-4xl leading-[1.15] text-foreground md:text-6xl">Real transformations. Honest outcomes.</h1></FadeUp>
          <FadeUp delay={0.2}><p className="mt-8 max-w-2xl text-lg leading-relaxed text-muted-foreground md:text-xl">A selection of engagements from the last five years. Names and figures are shared with our clients' permission.</p></FadeUp>
        </div>
      </section>
      <section className="px-6 pb-20 md:px-12 md:pb-28">
        <div className="mx-auto max-w-5xl">
          <div className="divide-y divide-border/60 border-y border-border/60">
            {cases.map((c, i) => (
              <FadeUp key={c.client} delay={i * 0.05}>
                <article className="grid gap-6 py-12 md:grid-cols-[220px_1fr] md:gap-12 md:py-16">
                  <div><p className="font-heading text-xl text-foreground">{c.client}</p><p className="mt-2 text-xs uppercase tracking-[0.15em] text-muted-foreground">{c.sector}</p></div>
                  <div><h2 className="font-heading text-2xl leading-snug text-foreground md:text-3xl">{c.title}</h2><p className="mt-6 text-base leading-relaxed text-muted-foreground md:text-lg"><span className="text-accent">Outcome — </span>{c.result}</p></div>
                </article>
              </FadeUp>
            ))}
          </div>
          <div className="mt-16 text-center">
            <Link to="/contact" className="inline-flex items-center justify-center rounded-md bg-primary px-8 py-3.5 text-sm font-medium text-primary-foreground transition-all duration-300 hover:bg-primary/90 hover:shadow-lg">Discuss your engagement</Link>
          </div>
        </div>
      </section>
      <SiteFooter />
    </div>
  );
}
