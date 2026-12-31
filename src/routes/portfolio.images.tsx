import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { buildPageHead } from "@/lib/seo";

export const Route = createFileRoute("/portfolio/images")({
  head: () =>
    buildPageHead({
      title: "Visual Samples — Abbah Consulting",
      description:
        "Overview of strategy diagrams, dashboards, operating model maps, and interface design deliverables by Abbah Consulting. Previews available on request.",
      path: "/portfolio/images",
    }),
  component: ImagePortfolio,
});

const samples = [
  {
    number: "01",
    title: "Strategy framework",
    tag: "Diagram",
    format: "Executive deck · Vector schematic",
    note: "Visualising growth bets, sequencing, and key decision gates on one page.",
  },
  {
    number: "02",
    title: "Investment dashboard",
    tag: "Product",
    format: "Interactive UI · Data view",
    note: "Structuring financial and market indicators for fast operator review.",
  },
  {
    number: "03",
    title: "Operating model map",
    tag: "Systems",
    format: "Process blueprint",
    note: "End-to-end flow of approvals, cash, reporting, and ownership across teams.",
  },
  {
    number: "04",
    title: "Customer journey",
    tag: "UX research",
    format: "Service blueprint",
    note: "Mapping real user friction points alongside back-office dependencies.",
  },
  {
    number: "05",
    title: "Brand system",
    tag: "Identity",
    format: "Design tokens & guide",
    note: "Typography, colour hierarchy, and modular templates for consistent output.",
  },
  {
    number: "06",
    title: "Reporting suite",
    tag: "Analytics",
    format: "Weekly cadence views",
    note: "Concise leadership dashboards replacing sprawling multi-sheet trackers.",
  },
];

function ImagePortfolio() {
  return (
    <>
      <section className="border-b border-border">
        <div className="mx-auto max-w-7xl px-5 pb-14 pt-12 sm:px-6 sm:pb-20 sm:pt-16 lg:px-10">
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-sm text-ink-muted transition-colors hover:text-ink"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back to home
          </Link>

          <p className="eyebrow mt-10 text-gold">Visual samples</p>
          <h1 className="mt-4 max-w-3xl font-display text-[clamp(2.4rem,5vw,4rem)] font-medium leading-[1.05] text-ink text-balance">
            Visual work, diagrams, and system views.
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-ink-muted">
            Most client visuals contain confidential business data. Below is a catalogue of the
            formats we produce — redacted previews are available on request.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-14 sm:px-6 sm:py-20 lg:px-10">
        <div className="grid gap-px border border-border-strong bg-border-strong sm:grid-cols-2 lg:grid-cols-3">
          {samples.map((item) => (
            <article key={item.number} className="flex flex-col justify-between bg-card p-7">
              <div>
                <div className="flex items-center justify-between gap-4 border-b border-border pb-4">
                  <span className="eyebrow text-teal">{item.tag}</span>
                  <span className="font-mono-num text-xs text-gold">{item.number}</span>
                </div>
                <h2 className="mt-5 font-display text-2xl font-medium text-ink">{item.title}</h2>
                <p className="mt-2.5 text-sm leading-relaxed text-ink-muted">{item.note}</p>
              </div>
              <div className="mt-8 flex items-center justify-between gap-4 border-t border-border pt-4 text-xs">
                <span className="text-ink-soft">{item.format}</span>
                <span className="font-mono-num shrink-0 text-ink-muted">On request</span>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-12 flex flex-col justify-between gap-6 border border-border-strong bg-surface p-7 sm:flex-row sm:items-center sm:p-9">
          <div>
            <p className="eyebrow text-gold">Request previews</p>
            <p className="mt-2 max-w-xl text-base text-ink-soft">
              Tell us which deliverable type you would like to inspect and we will share redacted
              examples relevant to your brief.
            </p>
          </div>
          <Button asChild size="lg">
            <Link to="/contact">
              Request visual samples <ArrowRight className="ml-1 h-4 w-4" aria-hidden="true" />
            </Link>
          </Button>
        </div>
      </section>
    </>
  );
}
