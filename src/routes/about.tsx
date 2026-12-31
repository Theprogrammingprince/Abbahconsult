import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { buildPageHead } from "@/lib/seo";

export const Route = createFileRoute("/about")({
  head: () =>
    buildPageHead({
      title: "About — Abbah Consulting",
      description:
        "Founded in August 2025. Meet the three founders behind Abbah Consulting — combining economics, UX design, and systems engineering for Nigerian MSMEs.",
      path: "/about",
    }),
  component: AboutPage,
});

const team = [
  {
    name: "Abbah Mohammed",
    initials: "AM",
    role: "Founder · Data Analyst & Investment Manager",
    value: "Brings clarity and commercial conviction to high-stakes decisions.",
    bio: [
      "A data analyst and investment manager focused on intelligence-led decision-making, financial strategy, and applied analytics.",
      "His work centres on structuring data into actionable intelligence that supports investment decisions, risk assessment, and long-term strategic planning.",
      "With a background in economics, investment management, and advanced data analysis, he brings analytical depth, strategic clarity, and commercial insight to complex business and policy challenges.",
    ],
  },
  {
    name: "Valiant Obaloluwa",
    initials: "VO",
    role: "Co-Founder · UI/UX Designer",
    value: "Turns complex information into experiences clients can actually use.",
    bio: [
      "A UI/UX designer specialising in clear, intuitive, and intelligence-driven digital interfaces.",
      "He focuses on how users interact with data, systems, and platforms — ensuring complex information is translated into accessible, usable, decision-oriented experiences.",
      "His approach combines design thinking, usability, and product strategy to support clarity, adoption, and impact.",
    ],
  },
  {
    name: "Ubong-Abasi Inyang",
    initials: "UI",
    role: "Co-Founder · Aeronautic Engineer",
    value: "Engineers reliable systems out of messy operational realities.",
    bio: [
      "An aeronautic engineer with a strong focus on systems thinking, operational analysis, and technical strategy.",
      "He brings engineering discipline, reliability modelling, and process optimisation into complex problem environments.",
      "His expertise supports the design of resilient systems, efficient operations, and scalable solutions where precision and performance are critical.",
    ],
  },
];

const principles = [
  {
    number: "01",
    title: "Intelligence-first",
    body: "Every recommendation is grounded in evidence, research, and structured analysis.",
  },
  {
    number: "02",
    title: "Strategy-oriented",
    body: "We build clear paths from current reality to defined business outcomes.",
  },
  {
    number: "03",
    title: "Systems-aware",
    body: "We design for the operational realities of running a business in your market.",
  },
  {
    number: "04",
    title: "Built for complex decisions",
    body: "High-stakes, high-ambiguity environments are where our multi-disciplinary approach matters most.",
  },
];

function AboutPage() {
  return (
    <>
      <section className="border-b border-border">
        <div className="mx-auto max-w-7xl px-5 pb-14 pt-14 sm:px-6 sm:pb-20 sm:pt-20 lg:px-10 lg:pt-24">
          <p className="eyebrow text-gold">About Abbah Consulting</p>
          <h1 className="mt-4 max-w-4xl font-display text-[clamp(2.4rem,5vw,4.25rem)] font-medium leading-[1.05] text-ink text-balance">
            Built the way our clients wish consulting firms were built.
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ink-muted">
            Founded in August 2025, Abbah Consulting exists because Nigerian founders deserve
            advisory partners who understand their operating reality — not slide-deck tourists.
          </p>
        </div>
      </section>

      {/* ORIGIN */}
      <section className="border-b border-border">
        <div className="mx-auto grid max-w-7xl gap-8 px-5 py-16 sm:px-6 sm:py-20 lg:grid-cols-12 lg:gap-12 lg:px-10">
          <div className="lg:col-span-4">
            <p className="eyebrow text-gold">The origin</p>
            <h2 className="mt-3 font-display text-3xl text-ink">Why we exist.</h2>
          </div>
          <div className="max-w-[65ch] space-y-5 text-lg leading-relaxed text-ink-soft lg:col-span-8">
            <p>
              Walk into most consulting engagements in Nigeria and you will meet someone who has
              read the playbook, but never had to run a business under power constraints, FX shocks,
              and customers who pay in tranches.
            </p>
            <p>
              We started Abbah Consulting because we kept seeing the same gap: ambitious operators
              with real businesses, and advisors handing them generic frameworks built for someone
              else's market.
            </p>
            <p className="font-display text-xl italic text-teal">
              We think first, talk second, and stay close to the work until the strategy holds up.
            </p>
          </div>
        </div>
      </section>

      {/* FOUNDERS */}
      <section className="border-b border-border bg-surface">
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-6 sm:py-20 lg:px-10 lg:py-24">
          <div className="max-w-3xl">
            <p className="eyebrow text-gold">The team</p>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl lg:text-5xl text-ink text-balance">
              Three founders. Three disciplines. One way of thinking.
            </h2>
          </div>

          <div className="mt-12 grid gap-px border border-border-strong bg-border-strong lg:grid-cols-3">
            {team.map((m) => (
              <article key={m.name} className="flex flex-col bg-card p-7 sm:p-8">
                <div className="flex items-center gap-4 border-b border-border pb-5">
                  <div
                    aria-hidden="true"
                    className="grid h-12 w-12 shrink-0 place-items-center bg-navy text-sm font-medium tracking-wider text-paper font-mono-num"
                  >
                    {m.initials}
                  </div>
                  <div className="min-w-0">
                    <h3 className="font-display text-2xl font-medium leading-tight text-ink">
                      {m.name}
                    </h3>
                    <p className="eyebrow mt-1 text-teal">{m.role}</p>
                  </div>
                </div>
                <p className="mt-5 font-display text-lg italic leading-snug text-ink">{m.value}</p>
                <div className="mt-4 space-y-3 text-sm leading-relaxed text-ink-muted">
                  {m.bio.map((p, idx) => (
                    <p key={idx}>{p}</p>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* PRINCIPLES */}
      <section className="border-b border-border">
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-6 sm:py-20 lg:px-10 lg:py-24">
          <p className="eyebrow text-gold">Strategic orientation</p>
          <h2 className="mt-3 max-w-2xl font-display text-3xl sm:text-4xl text-ink text-balance">
            Four principles every engagement is built on.
          </h2>
          <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {principles.map((p) => (
              <div key={p.number} className="border-t-2 border-ink pt-5">
                <span className="font-mono-num text-xs text-gold">{p.number}</span>
                <h3 className="mt-3 font-display text-2xl font-medium text-ink">{p.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">{p.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-7xl px-5 py-16 sm:px-6 sm:py-20 lg:px-10">
        <div className="flex flex-col justify-between gap-8 border-t-2 border-teal pt-10 lg:flex-row lg:items-end">
          <div>
            <h2 className="font-display text-3xl sm:text-4xl text-ink text-balance">
              Want to put us to work on your problem?
            </h2>
            <p className="mt-3 max-w-xl text-base text-ink-muted">
              Tell us what you are trying to do — and what is getting in the way.
            </p>
          </div>
          <Button asChild size="lg">
            <Link to="/contact">
              Send a brief <ArrowRight className="ml-1 h-4 w-4" aria-hidden="true" />
            </Link>
          </Button>
        </div>
      </section>
    </>
  );
}
