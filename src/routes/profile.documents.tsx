import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { ArrowLeft, Download, ExternalLink, FileText, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { buildPageHead } from "@/lib/seo";
import { formatFileSize, profileDocuments } from "@/data/profile-assets";

export const Route = createFileRoute("/profile/documents")({
  validateSearch: (search: Record<string, unknown>): { file?: string } =>
    typeof search.file === "string" ? { file: search.file } : {},
  head: ({ match }) => {
    const base = buildPageHead({
      title: "Profile Documents — Abbah Consulting",
      description:
        "Browse, preview in-page, and download research reports, advisory briefs, and presentations from Abbah Consulting.",
      path: "/profile/documents",
    });
    const isPreview = Boolean((match.search as { file?: string } | undefined)?.file);
    return {
      ...base,
      meta: [
        ...base.meta,
        ...(isPreview ? [{ name: "robots", content: "noindex, follow" }] : []),
      ],
    };
  },
  component: ProfileDocumentsPage,
});

function ProfileDocumentsPage() {
  const { file } = Route.useSearch();
  const navigate = useNavigate({ from: Route.fullPath });
  const [query, setQuery] = useState("");
  const [formatFilter, setFormatFilter] = useState<"ALL" | "PDF" | "PPTX">("ALL");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return profileDocuments.filter((doc) => {
      if (formatFilter !== "ALL" && doc.format !== formatFilter) return false;
      if (q && !doc.fileName.toLowerCase().includes(q)) return false;
      return true;
    });
  }, [query, formatFilter]);

  const selectedDoc = useMemo(() => {
    if (file) {
      const exact = profileDocuments.find((d) => d.fileName === file);
      if (exact) return exact;
    }
    return filtered[0] ?? profileDocuments[0] ?? null;
  }, [file, filtered]);

  const pdfCount = profileDocuments.filter((d) => d.format === "PDF").length;
  const pptxCount = profileDocuments.filter((d) => d.format === "PPTX").length;

  const selectDoc = (fileName: string) => {
    navigate({ search: { file: fileName }, replace: true });
    const viewer = document.getElementById("document-viewer");
    if (viewer && window.innerWidth < 1024) {
      viewer.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <>
      <section className="border-b border-border">
        <div className="mx-auto max-w-7xl px-5 pb-12 pt-12 sm:px-6 sm:pb-16 sm:pt-16 lg:px-10">
          <Link
            to="/profile"
            className="inline-flex items-center gap-1.5 text-sm text-ink-muted transition-colors hover:text-ink"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back to profile
          </Link>

          <div className="mt-8 flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <div>
              <p className="eyebrow text-gold">Profile · Documents</p>
              <h1 className="mt-3 font-display text-[clamp(2.25rem,4.5vw,3.75rem)] font-medium leading-[1.06] text-ink">
                Documents library.
              </h1>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-ink-muted">
                Search, preview PDFs directly inside the page, and download any file locally.
              </p>
            </div>
            <div className="flex gap-6 border-l-2 border-gold pl-4">
              <div>
                <div className="font-mono-num text-2xl text-ink">{pdfCount}</div>
                <div className="eyebrow text-ink-muted">PDF</div>
              </div>
              <div>
                <div className="font-mono-num text-2xl text-ink">{pptxCount}</div>
                <div className="eyebrow text-ink-muted">PPTX</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-10 sm:px-6 lg:px-10 lg:py-12">
        <div className="grid gap-8 lg:grid-cols-12">
          {/* LEFT: SEARCHABLE LIST */}
          <div className="lg:col-span-4">
            <div className="border border-border-strong bg-card">
              <div className="space-y-3 border-b border-border p-4">
                <div className="relative">
                  <Search
                    className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted"
                    aria-hidden="true"
                  />
                  <Input
                    type="search"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Filter by filename…"
                    aria-label="Filter documents by filename"
                    className="pl-9"
                  />
                </div>
                <div className="flex gap-2" role="group" aria-label="Filter by format">
                  {(["ALL", "PDF", "PPTX"] as const).map((fmt) => (
                    <button
                      key={fmt}
                      type="button"
                      onClick={() => setFormatFilter(fmt)}
                      aria-pressed={formatFilter === fmt}
                      className={`px-3 py-1 text-xs font-medium font-mono-num transition-colors ${
                        formatFilter === fmt
                          ? "bg-teal text-white"
                          : "border border-border text-ink-muted hover:text-ink"
                      }`}
                    >
                      {fmt === "ALL" ? `All (${profileDocuments.length})` : fmt}
                    </button>
                  ))}
                </div>
              </div>

              <div className="max-h-[420px] divide-y divide-border overflow-y-auto lg:max-h-[680px]">
                {filtered.length === 0 ? (
                  <p className="p-5 text-sm text-ink-muted">No documents match your filter.</p>
                ) : (
                  filtered.map((doc) => {
                    const isSelected = selectedDoc?.fileName === doc.fileName;
                    return (
                      <button
                        key={doc.fileName}
                        type="button"
                        onClick={() => selectDoc(doc.fileName)}
                        aria-current={isSelected ? "true" : undefined}
                        className={`flex w-full items-start gap-3 px-4 py-3 text-left transition-colors ${
                          isSelected
                            ? "border-l-2 border-teal bg-surface"
                            : "border-l-2 border-transparent hover:bg-surface/60"
                        }`}
                      >
                        <FileText
                          className={`mt-0.5 h-4 w-4 shrink-0 ${
                            isSelected ? "text-teal" : "text-ink-muted"
                          }`}
                          aria-hidden="true"
                        />
                        <span className="min-w-0 flex-1">
                          <span className="block break-all text-xs font-medium leading-snug text-ink">
                            {doc.fileName}
                          </span>
                          <span className="font-mono-num mt-1 block text-[11px] text-ink-muted">
                            {doc.format} · {formatFileSize(doc.sizeBytes)}
                          </span>
                        </span>
                      </button>
                    );
                  })
                )}
              </div>
            </div>
          </div>

          {/* RIGHT: IN-PAGE VIEWER */}
          <div id="document-viewer" className="lg:col-span-8">
            {selectedDoc ? (
              <div className="flex flex-col border border-border-strong bg-card">
                <div className="flex flex-col gap-4 border-b border-border p-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
                  <div className="min-w-0">
                    <div className="eyebrow text-teal">
                      {selectedDoc.format} · {formatFileSize(selectedDoc.sizeBytes)}
                    </div>
                    <h2 className="mt-1 break-all font-mono-num text-sm font-medium text-ink">
                      {selectedDoc.fileName}
                    </h2>
                  </div>
                  <div className="flex shrink-0 flex-wrap gap-2">
                    <Button asChild variant="default" size="sm">
                      <a href={selectedDoc.path} download={selectedDoc.fileName}>
                        <Download className="h-3.5 w-3.5" aria-hidden="true" />
                        Download
                      </a>
                    </Button>
                    {selectedDoc.format === "PDF" && (
                      <Button asChild variant="outline" size="sm">
                        <a href={selectedDoc.path} target="_blank" rel="noreferrer">
                          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                          Open PDF
                        </a>
                      </Button>
                    )}
                  </div>
                </div>

                {selectedDoc.format === "PDF" ? (
                  <div className="bg-surface">
                    <iframe
                      key={selectedDoc.path}
                      src={selectedDoc.path}
                      title={selectedDoc.fileName}
                      className="h-[70vh] min-h-[480px] w-full border-0 lg:h-[740px]"
                    />
                  </div>
                ) : (
                  <div className="flex flex-col items-start justify-center bg-surface p-8 sm:p-14">
                    <FileText className="h-8 w-8 text-teal" aria-hidden="true" />
                    <h3 className="mt-4 font-display text-2xl text-ink">
                      PowerPoint presentation (.pptx)
                    </h3>
                    <p className="mt-2 max-w-lg text-sm leading-relaxed text-ink-muted">
                      Browser previews are not supported for native .pptx files. Download the file
                      below to open it in PowerPoint, Keynote, or Google Slides.
                    </p>
                    <Button asChild size="lg" className="mt-6">
                      <a href={selectedDoc.path} download={selectedDoc.fileName}>
                        <Download className="h-4 w-4" aria-hidden="true" />
                        Download {selectedDoc.fileName}
                      </a>
                    </Button>
                  </div>
                )}
              </div>
            ) : (
              <div className="border border-border-strong bg-card p-10 text-sm text-ink-muted">
                Select a document from the list to view or download it.
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
