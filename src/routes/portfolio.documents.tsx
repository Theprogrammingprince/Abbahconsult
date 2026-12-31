import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, FileText } from "lucide-react";
import { Button } from "@/components/ui/button";
import { buildPageHead } from "@/lib/seo";

export const Route = createFileRoute("/portfolio/documents")({
  head: () =>
    buildPageHead({
      title: "Document Portfolio — Abbah Consulting",
      description:
        "Strategy reports, operations playbooks, product decks, and investment memos from Abbah Consulting. Full files available on request.",
      path: "/portfolio/documents",
    }),
  component: DocumentPortfolio,
});

const documents = [
  {
    number: "01",
    title: "Market entry brief — Agritech vertical",
    type: "Strategy report",
    summary:
      "Quantified addressable market, identified three priority customer segments, and modelled unit economics across two pricing scenarios.",
  },
  {
    number: "02",
    title: "Operating model redesign — Multi-branch retail",
    type: "Operations playbook",
    summary:
      "End-to-end ops mapping, redesigned reporting flows, and a weekly operating cadence still in use by leadership.",
  },
  {
    number: "03",
    title: "Onboarding re-architecture — Fintech platform",
    type: "Product strategy deck",
    summary:
      "Behavioural research combined with a systems audit; rebuilt onboarding around three jobs the user actually showed up to do.",
  },
  {
    number: "04",
    title: "Investment thesis — Logistics MSME",
    type: "Investment memo",
    summary:
      "Decision-grade financial analysis, risk register, and three-year operating model used to anchor a capital raise.",
  },
];

function DocumentPortfolio() {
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

          <p className="eyebrow mt-10 text-gold">Document portfolio</p>
          <h1 className="mt-4 max-w-3xl font-display text-[clamp(2.4rem,5vw,4rem)] font-medium leading-[1.05] text-ink text-balance">
            Reports, decks, and case write-ups.
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-ink-muted">
            A snapshot of the strategic documents we produce. Full redacted case files are shared on
            request following an initial consultation.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-14 sm:px-6 sm:py-20 lg:px-10">
        <div className="divide-y divide-border border-y border-border">
          {documents.map((d) => (
            <article
              key={d.number}
              className="grid gap-4 py-8 md:grid-cols-12 md:items-start md:gap-8"
            >
              <div className="flex items-center gap-3 md:col-span-3">
                <span className="font-mono-num text-xs text-gold">{d.number}</span>
                <FileText className="h-4 w-4 shrink-0 text-teal" aria-hidden="true" />
                <span className="eyebrow text-teal">{d.type}</span>
              </div>
              <div className="md:col-span-6">
                <h2 className="font-display text-2xl font-medium text-ink text-balance">
                  {d.title}
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-ink-muted">{d.summary}</p>
              </div>
              <div className="md:col-span-3 md:text-right">
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-ink underline decoration-border-strong underline-offset-4 transition-colors hover:text-teal hover:decoration-teal"
                >
                  Request file <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-12 flex flex-wrap items-center justify-between gap-6">
          <p className="text-sm text-ink-muted">
            Looking for a specific sector or deliverable format?
          </p>
          <Button asChild size="lg">
            <Link to="/contact">
              Request sample files <ArrowRight className="ml-1 h-4 w-4" aria-hidden="true" />
            </Link>
          </Button>
        </div>
      </section>
    </>
  );
}
