import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { buildPageHead } from "@/lib/seo";

export const Route = createFileRoute("/")({
  head: () =>
    buildPageHead({
      title: "Abbah Consulting — Strategy & Intelligence for Nigerian MSMEs",
      description:
        "Strategy, market intelligence, operations design, and product strategy for Nigerian MSMEs and startups. Send a project brief to Abbah Consulting.",
      path: "/",
    }),
  component: HomePage,
});

const disciplines = [
  {
    number: "01",
    name: "Economic & Investment Analysis",
    focus: "Evidence",
    summary: "Market sizing, financial modelling, and risk assessment that ground decisions in numbers.",
  },
  {
    number: "02",
    name: "UI/UX & Product Strategy",
    focus: "Clarity",
    summary: "Research-led information architecture and digital experiences built around real user behaviour.",
  },
  {
    number: "03",
    name: "Systems & Operations Engineering",
    focus: "Execution",
    summary: "Reliable workflows, operating cadences, and structures built for messy operating realities.",
  },
];

const services = [
  {
    number: "01",
    title: "Strategy & growth roadmaps",
    summary: "Sequenced, costed plans with clear milestones, owners, and decision gates — not slogans.",
    bestFor: "Growth planning, fundraising, repositioning",
  },
  {
    number: "02",
    title: "Market & investment intelligence",
    summary: "Decision-grade research and financial modelling so you commit capital with conviction.",
    bestFor: "New markets, partnerships, capital allocation",
  },
  {
    number: "03",
    title: "Operations & systems design",
    summary: "End-to-end workflows, reporting structures, and tooling matched to the team you have.",
    bestFor: "Scaling operations, fixing reliability",
  },
  {
    number: "04",
    title: "Product & UX strategy",
    summary: "Turn complex offerings into clear, usable products that customers actually adopt.",
    bestFor: "Data-heavy and transactional products",
  },
];

const workItems = [
  {
    tag: "Market entry",
    title: "Sizing a new vertical for an agritech startup",
    summary:
      "Quantified addressable market, identified three priority customer segments, and modelled unit economics across two pricing scenarios.",
    outcome: "Founder secured pre-seed extension on the back of the analysis.",
  },
  {
    tag: "Operations",
    title: "Designing the back-office for a multi-branch retailer",
    summary:
      "Mapped end-to-end ops, redesigned reporting flows, and stood up a weekly operating cadence the leadership team still runs.",
    outcome: "Reporting cycle cut from 9 days to 2.",
  },
  {
    tag: "Product strategy",
    title: "Re-architecting onboarding for a fintech platform",
    summary:
      "Combined behavioural research with a systems audit; rebuilt onboarding around three jobs the user actually showed up to do.",
    outcome: "Activation rate improved on the first redesigned cohort.",
  },
];

const steps = [
  {
    number: "01",
    title: "Send your brief",
    body: "Share up to 1,000 words on where the business is, where you want it to go, and what is in the way.",
  },
  {
    number: "02",
    title: "Initial review",
    body: "We read the brief carefully — usually the same business day — and reply with clarifying questions or an initial angle.",
  },
  {
    number: "03",
    title: "Consultation & scope",
    body: "If it is a fit, we schedule a 30-minute consultation to agree deliverables, timeline, and a clear path forward.",
  },
];

function HomePage() {
  return (
    <>
      {/* HERO */}
      <section className="border-b border-border">
        <div className="mx-auto max-w-7xl px-5 pb-16 pt-14 sm:px-6 sm:pb-20 sm:pt-20 lg:px-10 lg:pb-24 lg:pt-24">
          <div className="grid items-end gap-12 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-7">
              <p className="eyebrow text-gold">Strategy · Intelligence · Systems — Nigeria</p>
              <h1 className="mt-5 font-display text-[clamp(2.6rem,5.6vw,4.75rem)] font-medium leading-[1.03] tracking-[-0.028em] text-ink text-balance">
                Clear strategy for businesses operating under{" "}
                <em className="italic text-teal">real constraints.</em>
              </h1>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink-muted text-pretty">
                Abbah Consulting helps Nigerian MSMEs and startups turn complex decisions into
                researched, executable plans — combining economic analysis, UX thinking, and systems
                engineering.
              </p>
              <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-4">
                <Button asChild size="lg">
                  <Link to="/contact">
                    Send a brief <ArrowRight className="ml-1 h-4 w-4" aria-hidden="true" />
                  </Link>
                </Button>
                <Link
                  to="/services"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-ink underline decoration-border-strong underline-offset-4 transition-colors hover:text-teal hover:decoration-teal"
                >
                  Explore our services
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            {/* Editorial index panel — replaces heavy AI 3D stock graphic */}
            <aside
              aria-label="Our three core disciplines"
              className="border-t-2 border-navy bg-card p-6 sm:p-8 lg:col-span-5"
            >
              <div className="flex items-center justify-between border-b border-border pb-4">
                <span className="eyebrow text-ink-muted">Practice model</span>
                <span className="font-mono-num text-xs text-gold">Est. Aug 2025</span>
              </div>
              <ol className="divide-y divide-border">
                {disciplines.map((d) => (
                  <li key={d.number} className="py-4 first:pt-5 last:pb-1">
                    <div className="flex items-baseline justify-between gap-4">
                      <span className="font-display text-lg font-medium text-ink">{d.name}</span>
                      <span className="font-mono-num shrink-0 text-xs text-teal">{d.number}</span>
                    </div>
                    <p className="mt-1 text-sm leading-relaxed text-ink-muted">{d.summary}</p>
                  </li>
                ))}
              </ol>
            </aside>
          </div>
        </div>
      </section>

      {/* THE REALITY — Asymmetric 4/8 editorial row */}
      <section className="border-b border-border">
        <div className="mx-auto grid max-w-7xl gap-8 px-5 py-16 sm:px-6 sm:py-20 lg:grid-cols-12 lg:gap-12 lg:px-10 lg:py-24">
          <div className="lg:col-span-4">
            <p className="eyebrow text-gold">The reality</p>
            <h2 className="mt-3 font-display text-2xl sm:text-3xl text-ink">
              Built for how Nigerian businesses actually grow.
            </h2>
          </div>
          <div className="max-w-[65ch] space-y-5 text-lg leading-relaxed text-ink-soft lg:col-span-8">
            <p>
              Most advisory frameworks assume perfect data, cheap capital, and predictable
              infrastructure. Nigerian operators rarely get any of those.
            </p>
            <p>
              We combine <strong className="font-medium text-ink">economic analysis</strong>,{" "}
              <strong className="font-medium text-ink">user-centred design thinking</strong>, and{" "}
              <strong className="font-medium text-ink">systems engineering</strong> to turn messy
              business problems into strategy, models, and workflows that hold up in the market you
              actually run in.
            </p>
            <p className="font-display text-xl italic text-teal">
              Less talk about transformation. More structure to actually execute.
            </p>
          </div>
        </div>
      </section>

      {/* SERVICES INDEX — hairline-ruled rows instead of identical icon cards */}
      <section className="border-b border-border bg-surface">
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-6 sm:py-20 lg:px-10 lg:py-24">
          <div className="flex flex-col justify-between gap-6 border-b border-border-strong pb-8 sm:flex-row sm:items-end">
            <div>
              <p className="eyebrow text-gold">What we do</p>
              <h2 className="mt-3 font-display text-3xl sm:text-4xl lg:text-5xl text-ink">
                Four places most engagements start.
              </h2>
            </div>
            <Link
              to="/services"
              className="inline-flex shrink-0 items-center gap-1.5 text-sm font-medium text-ink underline decoration-border-strong underline-offset-4 transition-colors hover:text-teal hover:decoration-teal"
            >
              See full deliverables <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="divide-y divide-border-strong/70">
            {services.map((s) => (
              <Link
                key={s.number}
                to="/services"
                className="group grid gap-4 py-7 transition-colors hover:bg-card/60 sm:px-3 md:grid-cols-12 md:items-baseline md:gap-8"
              >
                <div className="flex items-baseline gap-4 md:col-span-5">
                  <span className="font-mono-num text-xs text-gold">{s.number}</span>
                  <h3 className="font-display text-2xl font-medium text-ink transition-colors group-hover:text-teal">
                    {s.title}
                  </h3>
                </div>
                <p className="text-sm leading-relaxed text-ink-muted md:col-span-4">{s.summary}</p>
                <div className="flex items-center justify-between gap-4 md:col-span-3 md:justify-end">
                  <span className="text-xs text-ink-soft">{s.bestFor}</span>
                  <ArrowRight
                    className="h-4 w-4 shrink-0 text-teal transition-transform group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* THREE-DISCIPLINE CONTRAST BAND */}
      <section className="bg-navy-deep text-paper">
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-6 sm:py-20 lg:px-10 lg:py-24">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="eyebrow text-gold-on-dark">Why Abbah is different</p>
              <h2 className="mt-3 font-display text-3xl sm:text-4xl lg:text-5xl text-paper text-balance">
                One problem. Three disciplines in the room from day one.
              </h2>
              <p className="mt-5 max-w-md text-base leading-relaxed text-[#c3ccd9]">
                Most firms send one kind of specialist at your problem. We put a data analyst, a UX
                strategist, and a systems engineer around the same brief from the first meeting — so
                recommendations survive contact with reality.
              </p>
              <div className="mt-7">
                <Link
                  to="/about"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-gold-on-dark underline decoration-gold-on-dark/50 underline-offset-4 transition-colors hover:text-paper hover:decoration-paper"
                >
                  Meet the three founders <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="grid gap-px bg-white/15 sm:grid-cols-3 lg:col-span-7">
              {disciplines.map((d) => (
                <div key={d.number} className="flex flex-col justify-between bg-navy-deep p-6 sm:p-7">
                  <div>
                    <span className="font-mono-num text-xs text-teal-light">
                      {d.number} · {d.focus}
                    </span>
                    <h3 className="mt-4 font-display text-xl text-paper">{d.name}</h3>
                  </div>
                  <p className="mt-6 border-t border-white/10 pt-4 text-sm leading-relaxed text-[#c3ccd9]">
                    {d.summary}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SELECTED WORK — Editorial tabular list */}
      <section className="border-b border-border">
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-6 sm:py-20 lg:px-10 lg:py-24">
          <div className="flex flex-col justify-between gap-6 border-b border-border-strong pb-8 sm:flex-row sm:items-end">
            <div>
              <p className="eyebrow text-gold">Selected work</p>
              <h2 className="mt-3 font-display text-3xl sm:text-4xl lg:text-5xl text-ink">
                Case highlights & published analysis.
              </h2>
            </div>
            <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
              <Link
                to="/portfolio/documents"
                className="font-medium text-ink underline decoration-border-strong underline-offset-4 transition-colors hover:text-teal hover:decoration-teal"
              >
                Document portfolio
              </Link>
              <Link
                to="/profile"
                className="font-medium text-ink underline decoration-border-strong underline-offset-4 transition-colors hover:text-teal hover:decoration-teal"
              >
                Research profile
              </Link>
            </div>
          </div>

          <div className="divide-y divide-border">
            {workItems.map((item, idx) => (
              <article
                key={item.title}
                className="grid gap-5 py-8 md:grid-cols-12 md:gap-8"
              >
                <div className="md:col-span-3">
                  <span className="font-mono-num text-xs text-ink-muted">0{idx + 1}</span>
                  <div className="eyebrow mt-1.5 text-teal">{item.tag}</div>
                </div>
                <div className="md:col-span-5">
                  <h3 className="font-display text-2xl font-medium text-ink text-balance">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-ink-muted">{item.summary}</p>
                </div>
                <div className="border-l-2 border-gold pl-4 md:col-span-4 md:self-center">
                  <div className="eyebrow text-gold">Outcome</div>
                  <p className="mt-1.5 text-sm font-medium text-ink">{item.outcome}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* PROCESS — reduces friction before clicking /contact */}
      <section className="border-b border-border bg-surface">
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-6 sm:py-20 lg:px-10 lg:py-24">
          <p className="eyebrow text-gold">How we start</p>
          <h2 className="mt-3 font-display text-3xl sm:text-4xl text-ink">
            From messy problem to scoped plan.
          </h2>
          <ol className="mt-10 grid gap-8 md:grid-cols-3 md:gap-10">
            {steps.map((step) => (
              <li key={step.number} className="border-t-2 border-ink pt-5">
                <span className="font-mono-num text-xs text-teal">{step.number}</span>
                <h3 className="mt-3 font-display text-2xl font-medium text-ink">{step.title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-ink-muted">{step.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="mx-auto max-w-7xl px-5 py-16 sm:px-6 sm:py-24 lg:px-10 lg:py-28">
        <div className="grid gap-8 border-t-2 border-teal pt-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <p className="eyebrow text-gold">Start a conversation</p>
            <h2 className="mt-3 font-display text-3xl sm:text-5xl text-ink text-balance">
              Bring us the messy version of the problem.
            </h2>
            <p className="mt-4 max-w-2xl text-lg leading-relaxed text-ink-muted">
              Tell us where your business is now, where you want it to go, and what is in the way.
              We will come back with a clear path through.
            </p>
          </div>
          <div className="lg:col-span-4 lg:flex lg:justify-end">
            <Button asChild size="lg">
              <Link to="/contact">
                Send a project brief <ArrowRight className="ml-1 h-4 w-4" aria-hidden="true" />
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
