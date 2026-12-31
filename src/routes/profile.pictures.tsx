import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ChevronLeft, ChevronRight, Download, Maximize2, X } from "lucide-react";
import { buildPageHead } from "@/lib/seo";
import { formatFileSize, labelFromFileName, profilePictures } from "@/data/profile-assets";

export const Route = createFileRoute("/profile/pictures")({
  validateSearch: (search: Record<string, unknown>): { file?: string } =>
    typeof search.file === "string" ? { file: search.file } : {},
  head: ({ match }) => {
    const base = buildPageHead({
      title: "Profile Pictures — Abbah Consulting",
      description:
        "Infographics, frameworks, and visual graphics from Abbah Consulting. View full-screen in the lightbox or download directly.",
      path: "/profile/pictures",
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
  component: ProfilePicturesPage,
});

function ProfilePicturesPage() {
  const { file } = Route.useSearch();
  const initialIndex = file ? profilePictures.findIndex((p) => p.fileName === file) : -1;
  const [activeIndex, setActiveIndex] = useState<number | null>(
    initialIndex >= 0 ? initialIndex : null,
  );
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const lastTriggerRef = useRef<HTMLButtonElement | null>(null);

  const activePicture = activeIndex !== null ? profilePictures[activeIndex] : null;

  useEffect(() => {
    if (file) {
      const idx = profilePictures.findIndex((p) => p.fileName === file);
      if (idx >= 0) setActiveIndex(idx);
    }
  }, [file]);

  useEffect(() => {
    if (activeIndex === null) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setActiveIndex(null);
        lastTriggerRef.current?.focus();
      } else if (e.key === "ArrowRight") {
        setActiveIndex((idx) => (idx === null ? null : (idx + 1) % profilePictures.length));
      } else if (e.key === "ArrowLeft") {
        setActiveIndex((idx) =>
          idx === null ? null : (idx - 1 + profilePictures.length) % profilePictures.length,
        );
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [activeIndex]);

  const closeLightbox = () => {
    setActiveIndex(null);
    lastTriggerRef.current?.focus();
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
              <p className="eyebrow text-gold">Profile · Pictures</p>
              <h1 className="mt-3 font-display text-[clamp(2.25rem,4.5vw,3.75rem)] font-medium leading-[1.06] text-ink">
                Pictures gallery.
              </h1>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-ink-muted">
                Select any image to open the full-screen lightbox viewer or download the file.
              </p>
            </div>
            <div className="border-l-2 border-gold pl-4">
              <div className="font-mono-num text-2xl text-ink">{profilePictures.length}</div>
              <div className="eyebrow text-ink-muted">Images</div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-12 sm:px-6 sm:py-16 lg:px-10">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {profilePictures.map((pic, index) => {
            const label = labelFromFileName(pic.fileName);
            return (
              <figure
                key={pic.fileName}
                className="group flex flex-col border border-border-strong bg-card"
              >
                <button
                  type="button"
                  onClick={(e) => {
                    lastTriggerRef.current = e.currentTarget;
                    setActiveIndex(index);
                  }}
                  aria-label={`Open ${label} in lightbox`}
                  className="relative aspect-[4/5] w-full overflow-hidden bg-surface text-left"
                >
                  <img
                    src={pic.path}
                    alt={label}
                    width={pic.width}
                    height={pic.height}
                    loading={index < 3 ? "eager" : "lazy"}
                    className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-[1.02]"
                  />
                  <span className="absolute bottom-3 right-3 inline-flex h-8 w-8 items-center justify-center bg-navy-deep/85 text-paper opacity-90 transition-opacity group-hover:opacity-100">
                    <Maximize2 className="h-4 w-4" aria-hidden="true" />
                  </span>
                </button>
                <figcaption className="flex items-center justify-between gap-3 border-t border-border px-4 py-3">
                  <div className="min-w-0">
                    <div className="truncate text-sm font-medium text-ink" title={pic.fileName}>
                      {pic.fileName}
                    </div>
                    <div className="font-mono-num mt-0.5 text-xs text-ink-muted">
                      {pic.width}×{pic.height} · {formatFileSize(pic.sizeBytes)}
                    </div>
                  </div>
                  <a
                    href={pic.path}
                    download={pic.fileName}
                    aria-label={`Download ${pic.fileName}`}
                    className="inline-flex h-9 w-9 shrink-0 items-center justify-center border border-border text-ink-soft transition-colors hover:border-teal hover:text-teal"
                  >
                    <Download className="h-4 w-4" aria-hidden="true" />
                  </a>
                </figcaption>
              </figure>
            );
          })}
        </div>
      </section>

      {activePicture && activeIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Image preview: ${activePicture.fileName}`}
          className="fixed inset-0 z-50 flex flex-col bg-navy-deep/95 text-paper"
          onClick={(e) => {
            if (e.target === e.currentTarget) closeLightbox();
          }}
        >
          <div className="flex items-center justify-between gap-4 border-b border-white/15 px-4 py-3 sm:px-6">
            <div className="min-w-0">
              <div className="truncate font-mono-num text-sm text-paper">
                {activePicture.fileName}
              </div>
              <div className="font-mono-num text-xs text-[#aeb9c9]">
                {activeIndex + 1} / {profilePictures.length} · {activePicture.width}×
                {activePicture.height} · {formatFileSize(activePicture.sizeBytes)}
              </div>
            </div>
            <div className="flex shrink-0 items-center gap-2">
              <a
                href={activePicture.path}
                download={activePicture.fileName}
                className="inline-flex h-9 items-center gap-2 border border-white/25 px-3 text-xs font-medium text-paper transition-colors hover:bg-white/10"
              >
                <Download className="h-3.5 w-3.5" aria-hidden="true" />
                <span className="hidden sm:inline">Download</span>
              </a>
              <button
                ref={closeButtonRef}
                type="button"
                onClick={closeLightbox}
                aria-label="Close lightbox"
                className="inline-flex h-9 w-9 items-center justify-center border border-white/25 text-paper transition-colors hover:bg-white/10"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div
            className="relative flex flex-1 items-center justify-center overflow-hidden p-4 sm:p-8"
            onClick={(e) => {
              if (e.target === e.currentTarget) closeLightbox();
            }}
          >
            <button
              type="button"
              onClick={() =>
                setActiveIndex(
                  (activeIndex - 1 + profilePictures.length) % profilePictures.length,
                )
              }
              aria-label="Previous image"
              className="absolute left-2 top-1/2 z-10 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center border border-white/25 bg-navy-deep/80 text-paper transition-colors hover:bg-white/15 sm:left-5"
            >
              <ChevronLeft className="h-5 w-5" aria-hidden="true" />
            </button>

            <img
              src={activePicture.path}
              alt={labelFromFileName(activePicture.fileName)}
              className="max-h-full max-w-full object-contain"
            />

            <button
              type="button"
              onClick={() => setActiveIndex((activeIndex + 1) % profilePictures.length)}
              aria-label="Next image"
              className="absolute right-2 top-1/2 z-10 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center border border-white/25 bg-navy-deep/80 text-paper transition-colors hover:bg-white/15 sm:right-5"
            >
              <ChevronRight className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      )}
    </>
  );
}
