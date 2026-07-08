import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { FadeUp } from "@/components/fade-up";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Meridian — Change Management Consultancy" },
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
  { value: "200+", label: "Transformations delivered" },
  { value: "18", label: "Years guiding change" },
  { value: "96%", label: "Client return rate" },
  { value: "12", label: "Industries served" },
];

const clients = [
  "NORTHWIND", "ATLAS & CO", "MERIDIAN HEALTH", "KESTREL", "OAKLINE", "HARBOR"
];

const testimonials = [
  {
    quote:
      "Meridian didn't hand us a playbook — they walked beside us. Our restructure landed with our people, not around them.",
    name: "Elena Marsh",
    role: "COO, Northwind Logistics",
  },
  {
    quote:
      "The clarity they brought to a messy cultural moment was extraordinary. We came out of it more aligned than we've ever been.",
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
            Change Management Consultancy
          </motion.p>
          <motion.h1
            initial="hidden"
            animate="visible"
            custom={0.1}
            variants={fadeUp}
            className="mt-6 font-heading text-4xl leading-[1.15] text-foreground md:text-6xl lg:text-7xl"
          >
            Navigate transformation
            <br />
            with clarity &amp; purpose
          </motion.h1>
          <motion.p
            initial="hidden"
            animate="visible"
            custom={0.2}
            variants={fadeUp}
            className="mt-8 max-w-xl text-lg leading-relaxed text-muted-foreground md:text-xl"
          >
            We help organizations move through change with intention — aligning
            people, strategy, and culture to create transformation that lasts.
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
              Start a conversation
            </Link>
            <Link
              to="/case-studies"
              className="inline-flex items-center justify-center rounded-md border border-border px-7 py-3 text-sm font-medium text-foreground transition-colors hover:bg-secondary"
            >
              See our work
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Client logos */}
      <section className="border-y border-border/60 bg-secondary/50 px-6 py-10 md:px-12">
        <div className="mx-auto max-w-5xl">
          <p className="text-center text-xs font-medium uppercase tracking-[0.25em] text-muted-foreground">
            Trusted by leaders across industries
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
                Our Approach
              </p>
              <h2 className="mt-4 font-heading text-3xl leading-tight text-foreground md:text-4xl">
                Change is not a process to manage. It is a journey to guide.
              </h2>
            </FadeUp>
            <FadeUp delay={0.15} className="flex flex-col justify-center">
              <p className="text-base leading-relaxed text-muted-foreground md:text-lg">
                Every organization has its own rhythm. We begin by listening — to
                your people, your culture, your history — then co-create a path
                forward that feels authentic, not imposed. Our work is rooted in
                empathy, informed by experience, and designed for sustainable impact.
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
              What We Do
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
                title: "Organizational Transformation",
                desc: "Restructure with purpose. We help leadership teams redesign operating models while preserving the human fabric that makes your organization unique.",
              },
              {
                title: "Leadership Coaching",
                desc: "Equip your leaders to guide others through uncertainty. Our coaching builds resilience, emotional intelligence, and strategic clarity.",
              },
              {
                title: "Culture Alignment",
                desc: "Align behaviors with values. We map cultural currents, identify friction points, and co-create rituals that reinforce the culture you want.",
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
              In Their Words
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
              Begin the Conversation
            </p>
            <h2 className="mt-4 font-heading text-3xl leading-tight text-foreground md:text-4xl">
              Every meaningful change starts with a single conversation
            </h2>
            <p className="mx-auto mt-6 max-w-lg text-base leading-relaxed text-muted-foreground md:text-lg">
              Tell us where you are, where you want to go, and what stands in
              the way. We will respond within one business day.
            </p>
            <Link
              to="/contact"
              className="mt-10 inline-flex items-center justify-center rounded-md bg-primary px-8 py-3.5 text-sm font-medium text-primary-foreground transition-all duration-300 hover:bg-primary/90 hover:shadow-lg"
            >
              Get in Touch
            </Link>
          </FadeUp>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}