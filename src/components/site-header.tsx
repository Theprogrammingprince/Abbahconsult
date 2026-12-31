import { Link } from "@tanstack/react-router";
import { useEffect, useId, useRef, useState } from "react";
import { BookOpen, ChevronDown, FileText, Image as ImageIcon, Menu, X } from "lucide-react";
import mark from "@/assets/abbah-mark.png";
import { Button } from "@/components/ui/button";
import { profileDocuments, profilePictures } from "@/data/profile-assets";

const primaryLinks = [
  { to: "/services", label: "Services" },
  { to: "/about", label: "About" },
] as const;

const profileItems = [
  {
    to: "/profile",
    label: "Profile overview",
    description: "Highlighted research & firm profile",
    icon: BookOpen,
  },
  {
    to: "/profile/pictures",
    label: "Pictures",
    description: `${profilePictures.length} images with lightbox viewer`,
    icon: ImageIcon,
  },
  {
    to: "/profile/documents",
    label: "Documents",
    description: `${profileDocuments.length} files with in-page viewer`,
    icon: FileText,
  },
] as const;

const portfolioItems = [
  {
    to: "/portfolio/documents",
    label: "Document portfolio",
    description: "Strategy reports, decks & case write-ups",
    icon: FileText,
  },
  {
    to: "/portfolio/images",
    label: "Visual samples",
    description: "Diagrams, dashboards & system views",
    icon: ImageIcon,
  },
] as const;

function NavDropdown({
  label,
  items,
  menuLabel,
}: {
  label: string;
  items: readonly {
    to: string;
    label: string;
    description: string;
    icon: typeof FileText;
  }[];
  menuLabel: string;
}) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const menuId = useId();

  useEffect(() => {
    if (!open) return;
    const onClick = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };
    document.addEventListener("mousedown", onClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onClick);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div className="relative" ref={ref}>
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-haspopup="menu"
        aria-controls={menuId}
        onClick={() => setOpen((v) => !v)}
        className="inline-flex items-center gap-1 py-1 text-ink-muted transition-colors hover:text-foreground"
      >
        {label}
        <ChevronDown
          className={`h-3.5 w-3.5 transition-transform ${open ? "rotate-180" : ""}`}
          aria-hidden="true"
        />
      </button>

      {open && (
        <div
          id={menuId}
          role="menu"
          aria-label={menuLabel}
          className="absolute right-0 mt-3 w-72 border border-border-strong bg-card p-1.5 shadow-sm"
        >
          {items.map((item) => (
            <Link
              key={item.to}
              role="menuitem"
              to={item.to}
              onClick={() => setOpen(false)}
              className="flex items-start gap-3 px-3 py-2.5 transition-colors hover:bg-surface"
            >
              <item.icon className="mt-0.5 h-4 w-4 shrink-0 text-teal" aria-hidden="true" />
              <span className="min-w-0">
                <span className="block text-sm font-medium text-foreground">{item.label}</span>
                <span className="mt-0.5 block text-xs text-ink-muted">{item.description}</span>
              </span>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}

export function SiteHeader() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const mobileMenuId = useId();

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:px-6 lg:px-10">
        <Link
          to="/"
          className="flex items-center gap-2.5 text-foreground transition-opacity hover:opacity-80"
          onClick={() => setMobileOpen(false)}
        >
          <img
            src={mark}
            alt=""
            width={32}
            height={32}
            className="h-8 w-8 shrink-0 object-contain"
          />
          <span className="font-display text-lg font-medium tracking-tight">
            Abbah Consulting
          </span>
        </Link>

        <nav aria-label="Primary" className="hidden md:flex items-center gap-7 text-sm">
          {primaryLinks.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className="py-1 text-ink-muted transition-colors hover:text-foreground"
              activeProps={{
                className:
                  "py-1 text-foreground underline decoration-gold decoration-2 underline-offset-[6px]",
              }}
            >
              {item.label}
            </Link>
          ))}
          <NavDropdown label="Profile" items={profileItems} menuLabel="Profile sections" />
          <NavDropdown label="Portfolio" items={portfolioItems} menuLabel="Portfolio sections" />
        </nav>

        <div className="hidden md:flex items-center">
          <Button asChild size="default">
            <Link to="/contact">Send a brief</Link>
          </Button>
        </div>

        <button
          type="button"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
          aria-controls={mobileMenuId}
          className="inline-flex h-10 w-10 items-center justify-center border border-border text-foreground transition-colors hover:bg-surface md:hidden"
          onClick={() => setMobileOpen((v) => !v)}
        >
          {mobileOpen ? (
            <X className="h-5 w-5" aria-hidden="true" />
          ) : (
            <Menu className="h-5 w-5" aria-hidden="true" />
          )}
        </button>
      </div>

      {mobileOpen && (
        <nav
          id={mobileMenuId}
          aria-label="Mobile"
          className="border-t border-border bg-card md:hidden"
        >
          <div className="flex flex-col divide-y divide-border px-5 py-2">
            <Link
              to="/"
              onClick={() => setMobileOpen(false)}
              className="py-3 text-base text-ink-soft hover:text-foreground"
              activeProps={{ className: "py-3 text-base font-medium text-teal" }}
              activeOptions={{ exact: true }}
            >
              Home
            </Link>
            {primaryLinks.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                onClick={() => setMobileOpen(false)}
                className="py-3 text-base text-ink-soft hover:text-foreground"
                activeProps={{ className: "py-3 text-base font-medium text-teal" }}
              >
                {item.label}
              </Link>
            ))}

            <div className="py-3">
              <div className="eyebrow text-gold mb-2">Profile</div>
              <div className="flex flex-col gap-2">
                {profileItems.map((item) => (
                  <Link
                    key={item.to}
                    to={item.to}
                    onClick={() => setMobileOpen(false)}
                    className="flex items-center gap-2.5 py-1 text-base text-ink-soft hover:text-foreground"
                  >
                    <item.icon className="h-4 w-4 text-teal" aria-hidden="true" />
                    {item.label}
                  </Link>
                ))}
              </div>
            </div>

            <div className="py-3">
              <div className="eyebrow text-gold mb-2">Portfolio</div>
              <div className="flex flex-col gap-2">
                {portfolioItems.map((item) => (
                  <Link
                    key={item.to}
                    to={item.to}
                    onClick={() => setMobileOpen(false)}
                    className="flex items-center gap-2.5 py-1 text-base text-ink-soft hover:text-foreground"
                  >
                    <item.icon className="h-4 w-4 text-teal" aria-hidden="true" />
                    {item.label}
                  </Link>
                ))}
              </div>
            </div>

            <div className="py-4">
              <Button asChild size="lg" className="w-full">
                <Link to="/contact" onClick={() => setMobileOpen(false)}>
                  Send a brief
                </Link>
              </Button>
            </div>
          </div>
        </nav>
      )}
    </header>
  );
}
