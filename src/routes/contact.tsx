import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { z } from "zod";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { FadeUp } from "@/components/fade-up";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — Meridian Consultancy" },
      { name: "description", content: "Start a conversation with Meridian. We respond to every inquiry within one business day." },
      { property: "og:title", content: "Contact — Meridian Consultancy" },
      { property: "og:description", content: "Start a conversation with Meridian. We respond within one business day." },
    ],
  }),
  component: Contact,
});

const schema = z.object({
  name: z.string().trim().min(1, "Please enter your name").max(100),
  email: z.string().trim().email("Please enter a valid email").max(255),
  organization: z.string().trim().max(150).optional(),
  message: z.string().trim().min(10, "Tell us a little more").max(2000),
});

function Contact() {
  const [status, setStatus] = useState<"idle" | "sent">("idle");
  const [errors, setErrors] = useState<Record<string, string>>({});

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const data = Object.fromEntries(form) as Record<string, string>;
    const result = schema.safeParse(data);
    if (!result.success) {
      const fieldErrors: Record<string, string> = {};
      for (const issue of result.error.issues) {
        fieldErrors[String(issue.path[0])] = issue.message;
      }
      setErrors(fieldErrors);
      return;
    }
    setErrors({});
    setStatus("sent");
  }

  return (
    <div className="min-h-screen bg-background font-body text-foreground">
      <SiteHeader />

      <section className="px-6 pt-20 pb-20 md:px-12 md:pt-28 md:pb-28">
        <div className="mx-auto grid max-w-5xl gap-16 md:grid-cols-2">
          <div>
            <FadeUp>
              <p className="text-sm font-medium uppercase tracking-[0.2em] text-accent">
                Contact
              </p>
            </FadeUp>
            <FadeUp delay={0.1}>
              <h1 className="mt-6 font-heading text-4xl leading-[1.15] text-foreground md:text-5xl">
                Let's begin a conversation.
              </h1>
            </FadeUp>
            <FadeUp delay={0.2}>
              <p className="mt-6 text-base leading-relaxed text-muted-foreground md:text-lg">
                Tell us where you are, where you want to go, and what stands
                in the way. We respond to every message within one business day.
              </p>
            </FadeUp>

            <FadeUp delay={0.3}>
              <dl className="mt-12 space-y-6 text-sm">
                <div>
                  <dt className="text-xs uppercase tracking-[0.2em] text-accent">Email</dt>
                  <dd className="mt-2 text-foreground">alejandrodiazrivera@outlook.com </dd>
                </div>
                <div>
                  <dt className="text-xs uppercase tracking-[0.2em] text-accent">Phone</dt>
                  <dd className="mt-2 text-foreground">+45 26492616</dd>
                </div>
                <div>
                  <dt className="text-xs uppercase tracking-[0.2em] text-accent">Offices</dt>
                  <dd className="mt-2 text-foreground">cvr.nr: 12345678</dd>
                </div>
              </dl>
            </FadeUp>
          </div>

          <FadeUp delay={0.15}>
            <div className="rounded-lg border border-border/70 bg-secondary/40 p-8 md:p-10">
              {status === "sent" ? (
                <div className="flex min-h-[400px] flex-col items-center justify-center text-center">
                  <p className="font-heading text-2xl text-foreground">Thank you.</p>
                  <p className="mt-3 max-w-sm text-sm text-muted-foreground">
                    Your message is with us. We'll be in touch within one business day.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                  <Field label="Name" name="name" error={errors.name} />
                  <Field label="Email" name="email" type="email" error={errors.email} />
                  <Field label="Organization" name="organization" error={errors.organization} />
                  <div>
                    <label className="text-xs uppercase tracking-[0.15em] text-muted-foreground">
                      Message
                    </label>
                    <textarea
                      name="message"
                      rows={5}
                      className="mt-2 w-full rounded-md border border-border bg-background px-4 py-3 text-sm text-foreground outline-none transition-colors focus:border-primary"
                    />
                    {errors.message && (
                      <p className="mt-1 text-xs text-destructive">{errors.message}</p>
                    )}
                  </div>
                  <button
                    type="submit"
                    className="w-full rounded-md bg-primary px-6 py-3 text-sm font-medium text-primary-foreground transition-all hover:bg-primary/90 hover:shadow-lg"
                  >
                    Send message
                  </button>
                </form>
              )}
            </div>
          </FadeUp>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}

function Field({
  label,
  name,
  type = "text",
  error,
}: {
  label: string;
  name: string;
  type?: string;
  error?: string;
}) {
  return (
    <div>
      <label className="text-xs uppercase tracking-[0.15em] text-muted-foreground">
        {label}
      </label>
      <input
        type={type}
        name={name}
        className="mt-2 w-full rounded-md border border-border bg-background px-4 py-3 text-sm text-foreground outline-none transition-colors focus:border-primary"
      />
      {error && <p className="mt-1 text-xs text-destructive">{error}</p>}
    </div>
  );
}