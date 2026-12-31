import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { buildPageHead } from "@/lib/seo";

export const Route = createFileRoute("/services")({
  head: () =>
    buildPageHead({
      title: "Services — Abbah Consulting",
      description:
        "Strategy and growth roadmaps, market and investment intelligence, operations and systems design, and product/UX strategy for Nigerian MSMEs and startups.",
      path: "/services",
    }),
  component: ServicesPage,
});

const services = [
  {
    number: "01",
    title: "Strategy & growth roadmaps",
    lede: "You know where you want to go. We build the roadmap to get there — sequenced, costed, and accountable.",
    deliverables: [
      "Diagnostic of where the business is today versus where it needs to be in 12–36 months.",
      "Prioritised growth roadmap with milestones, owners, and decision gates.",
      "Operating cadence proposal so the strategy actually gets executed, not shelved.",
      "Board- or investor-ready narrative built from the same evidence base.",
    ],
    bestFor: "Founders preparing for the next stage of growth, fundraising, or repositioning.",
  },
  {
    number: "02",
    title: "Market & investment intelligence",
    lede: "Decision-grade research and financial modelling so you commit capital with conviction.",
    deliverables: [
      "Market sizing, competitive mapping, and customer-segment intelligence.",
      "Financial models with sensitivity analysis on the variables that actually matter.",
      "Risk register and scenario planning for the bets you are considering.",
      "Investment memo or internal recommendation, written for the audience that will read it.",
    ],
    bestFor: "Operators evaluating new markets, products, partnerships, or capital allocation.",
  },
  {
    number: "03",
    title: "Operations & systems design",
    lede: "Process, structure, and tooling that make your business run cleanly as it scales.",
    deliverables: [
      "End-to-end operations map showing where work, money, and decisions actually flow.",
      "Redesigned workflows with clear ownership, SLAs, and reporting.",
      "Tooling and tech-stack recommendations matched to the team you actually have.",
      "Change-management plan so the new system survives first contact with the team.",
    ],
    bestFor:
      "Businesses outgrowing their current operating model or fixing reliability issues at scale.",
  },
  {
    number: "04",
    title: "Product & UX strategy",
    lede: "Translate complex offerings into clear, usable products customers actually adopt.",
    deliverables: [
      "Behavioural research on the jobs customers hire your product to do.",
      "Information architecture and journey design grounded in real user evidence.",
      "Prioritised product roadmap aligned to commercial and adoption goals.",
      "UX audit and iterative redesign of high-friction surfaces.",
    ],
    bestFor:
      "Teams shipping data-heavy or transactional products that need to feel obvious to use.",
  },
];

function ServicesPage() {
  return (
    <>
      <section className="border-b border-border">
        <div className="mx-auto max-w-7xl px-5 pb-14 pt-14 sm:px-6 sm:pb-20 sm:pt-20 lg:px-10 lg:pt-24">
          <p className="eyebrow text-gold">Services</p>
          <h1 className="mt-4 max-w-4xl font-display text-[clamp(2.4rem,5vw,4.25rem)] font-medium leading-[1.05] text-ink text-balance">
            Four service lines. One belief: <em className="italic text-teal">clarity beats complexity.</em>
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ink-muted">
            Every engagement is shaped to your business, team, and constraints — but most work
            begins in one of these four places.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl divide-y divide-border-strong/70 px-5 sm:px-6 lg:px-10">
        {services.map((s) => (
          <article key={s.number} className="grid gap-10 py-14 sm:py-16 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-5">
              <span className="font-mono-num text-xs text-gold">{s.number}</span>
              <h2 className="mt-3 font-display text-3xl sm:text-4xl font-medium text-ink text-balance">
                {s.title}
              </h2>
              <p className="mt-4 max-w-md text-base leading-relaxed text-ink-muted text-pretty">
                {s.lede}
              </p>
              <div className="mt-6 border-l-2 border-teal pl-4">
                <div className="eyebrow text-teal">Best for</div>
                <p className="mt-1.5 text-sm text-ink-soft">{s.bestFor}</p>
              </div>
            </div>

            <div className="lg:col-span-7 lg:pt-7">
              <div className="eyebrow text-ink-muted">Typical deliverables</div>
              <ul className="mt-5 divide-y divide-border border-y border-border">
                {s.deliverables.map((d) => (
                  <li key={d} className="flex gap-3.5 py-4 text-sm leading-relaxed text-ink-soft">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-teal" aria-hidden="true" />
                    <span>{d}</span>
                  </li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </section>

      <section className="border-t border-border bg-surface">
        <div className="mx-auto grid max-w-7xl gap-8 px-5 py-16 sm:px-6 sm:py-20 lg:grid-cols-12 lg:items-end lg:px-10">
          <div className="lg:col-span-8">
            <p className="eyebrow text-gold">Not sure which fits?</p>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl text-ink text-balance">
              Describe the problem in your own words.
            </h2>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-ink-muted">
              Send us the context and constraints. We will respond with the shape of an engagement
              that matches your stage.
            </p>
          </div>
          <div className="lg:col-span-4 lg:flex lg:justify-end">
            <Button asChild size="lg">
              <Link to="/contact">
                Send a brief <ArrowRight className="ml-1 h-4 w-4" aria-hidden="true" />
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
