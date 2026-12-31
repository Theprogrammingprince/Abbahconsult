import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, FileText, Image as ImageIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { buildPageHead } from "@/lib/seo";
import { formatFileSize, profileDocuments, profilePictures } from "@/data/profile-assets";

export const Route = createFileRoute("/profile/")({
  head: () =>
    buildPageHead({
      title: "Research Profile & Publications — Abbah Consulting",
      description:
        "Browse Abbah Consulting's research publications, PDF briefs, and visual infographics covering fintech, AI infrastructure, energy, and African markets.",
      path: "/profile",
    }),
  component: ProfilePage,
});

const featured = [
  {
    number: "01",
    title: "OPay and the Digital Payments Ecosystem",
    category: "Digital payments & fintech",
    fileName: "abbah-consulting-opay-and-the-ngx.pdf",
  },
  {
    number: "02",
    title: "NVIDIA and the AI Infrastructure Economy",
    category: "Technology & AI",
    fileName: "nvidia-apex-bank-of-ai.pdf",
  },
  {
    number: "03",
    title: "Africa's Digital Currency Landscape",
    category: "Financial markets",
    fileName: "africa-digital-currency-race-cbdc.pdf",
  },
  {
    number: "04",
    title: "Afreximbank and Nigeria's Crude Oil Financing Arrangements",
    category: "Energy & finance",
    fileName: "project-gazelle-analysis-nn.pdf",
  },
  {
    number: "05",
    title: "Nigeria's Foreign Exchange and Energy Markets",
    category: "Macroeconomics",
    fileName: "nigeria-fx-fuel-dollar-test.pdf",
  },
  {
    number: "06",
    title: "Financial Technology and the Future of African Payments",
    category: "Digital payments & fintech",
    fileName: "future-of-payments-africa.pdf",
  },
];

function ProfilePage() {
  const docMap = new Map(profileDocuments.map((d) => [d.fileName, d]));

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

          <div className="mt-10 grid items-end gap-8 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <p className="eyebrow text-gold">Corporate profile</p>
              <h1 className="mt-4 font-display text-[clamp(2.4rem,5vw,4.25rem)] font-medium leading-[1.05] text-ink text-balance">
                Research & published analysis.
              </h1>
              <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ink-muted">
                Browse our full archive of local PDF briefs, strategic decks, and visual
                infographics — readable in-page with direct download.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-px border border-border-strong bg-border-strong lg:col-span-4">
              <Link
                to="/profile/documents"
                className="group bg-card p-5 transition-colors hover:bg-surface"
              >
                <FileText className="h-4 w-4 text-teal" aria-hidden="true" />
                <div className="font-mono-num mt-3 text-3xl text-ink">
                  {profileDocuments.length}
                </div>
                <div className="eyebrow mt-1 text-ink-muted group-hover:text-teal">Documents</div>
              </Link>
              <Link
                to="/profile/pictures"
                className="group bg-card p-5 transition-colors hover:bg-surface"
              >
                <ImageIcon className="h-4 w-4 text-teal" aria-hidden="true" />
                <div className="font-mono-num mt-3 text-3xl text-ink">
                  {profilePictures.length}
                </div>
                <div className="eyebrow mt-1 text-ink-muted group-hover:text-teal">Pictures</div>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-14 sm:px-6 sm:py-20 lg:px-10">
        <div className="flex flex-col justify-between gap-4 border-b border-border-strong pb-6 sm:flex-row sm:items-end">
          <h2 className="font-display text-2xl sm:text-3xl text-ink">Highlighted publications</h2>
          <div className="flex flex-wrap gap-5 text-sm">
            <Link
              to="/profile/documents"
              className="font-medium text-ink underline decoration-border-strong underline-offset-4 transition-colors hover:text-teal hover:decoration-teal"
            >
              Open all documents →
            </Link>
            <Link
              to="/profile/pictures"
              className="font-medium text-ink underline decoration-border-strong underline-offset-4 transition-colors hover:text-teal hover:decoration-teal"
            >
              View pictures gallery →
            </Link>
          </div>
        </div>

        <ol className="divide-y divide-border">
          {featured.map((pub) => {
            const match = docMap.get(pub.fileName);
            return (
              <li
                key={pub.number}
                className="grid gap-3 py-6 sm:grid-cols-12 sm:items-baseline sm:gap-6"
              >
                <span className="font-mono-num text-xs text-gold sm:col-span-1">{pub.number}</span>
                <div className="sm:col-span-6">
                  <h3 className="font-display text-xl sm:text-2xl font-medium leading-snug text-ink">
                    {pub.title}
                  </h3>
                  <p className="eyebrow mt-1.5 text-teal">{pub.category}</p>
                </div>
                <div className="font-mono-num text-xs text-ink-muted sm:col-span-2">
                  {match ? `${match.format} · ${formatFileSize(match.sizeBytes)}` : "Archive"}
                </div>
                <div className="sm:col-span-3 sm:text-right">
                  {match ? (
                    <Link
                      to="/profile/documents"
                      search={{ file: match.fileName }}
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-teal underline decoration-teal/40 underline-offset-4 transition-colors hover:text-navy"
                    >
                      View & download <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  ) : (
                    <Link
                      to="/profile/documents"
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-ink underline decoration-border-strong underline-offset-4 transition-colors hover:text-teal"
                    >
                      Browse archive <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  )}
                </div>
              </li>
            );
          })}
        </ol>

        <div className="mt-14 flex flex-col justify-between gap-6 border border-border-strong bg-surface p-7 sm:flex-row sm:items-center sm:p-9">
          <div>
            <p className="eyebrow text-gold">Commissioned research</p>
            <p className="mt-2 max-w-xl text-base text-ink-soft">
              Need market intelligence or a sector brief tailored to your business? Tell us what
              decision you are preparing to make.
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
