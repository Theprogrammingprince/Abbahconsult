import { Outlet, Link, createRootRoute, HeadContent, Scripts } from "@tanstack/react-router";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { SonnerToaster } from "@/components/sonner-toaster";
import { SITE_DESCRIPTION, SITE_NAME, getOrganizationSchema, getSiteUrl } from "@/lib/seo";

import appCss from "../styles.css?url";

function NotFoundComponent() {
  return (
    <div className="mx-auto max-w-3xl px-6 py-28 lg:py-36">
      <p className="eyebrow text-gold">Error 404</p>
      <h1 className="mt-4 font-display text-5xl sm:text-6xl text-foreground">
        This page could not be found.
      </h1>
      <p className="mt-5 max-w-xl text-lg text-ink-muted">
        The address may have changed or the page may no longer be available. Return to the home page
        or explore our services.
      </p>
      <div className="mt-8 flex flex-wrap items-center gap-5">
        <Link
          to="/"
          className="inline-flex h-11 items-center justify-center rounded-sm bg-primary px-6 text-sm font-medium text-primary-foreground transition-colors hover:bg-navy"
        >
          Back to home
        </Link>
        <Link
          to="/services"
          className="text-sm font-medium text-foreground underline decoration-border-strong underline-offset-4 transition-colors hover:decoration-teal hover:text-teal"
        >
          Explore services
        </Link>
      </div>
    </div>
  );
}

export const Route = createRootRoute({
  head: () => {
    const siteUrl = getSiteUrl();
    const ogImage = siteUrl ? `${siteUrl}/og-image.png` : "/og-image.png";
    return {
      meta: [
        { charSet: "utf-8" },
        { name: "viewport", content: "width=device-width, initial-scale=1" },
        { name: "theme-color", content: "#f7f4ee" },
        { title: `${SITE_NAME} — Strategy & Intelligence for Nigerian MSMEs` },
        { name: "description", content: SITE_DESCRIPTION },
        { name: "author", content: SITE_NAME },
        { property: "og:site_name", content: SITE_NAME },
        { property: "og:type", content: "website" },
        { property: "og:image", content: ogImage },
        { name: "twitter:card", content: "summary_large_image" },
        { name: "twitter:image", content: ogImage },
      ],
      links: [
        { rel: "stylesheet", href: appCss },
        { rel: "icon", href: "/favicon.ico", sizes: "32x32" },
        { rel: "icon", type: "image/png", href: "/favicon.png", sizes: "64x64" },
        { rel: "apple-touch-icon", href: "/apple-touch-icon.png", sizes: "180x180" },
      ],
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify(getOrganizationSchema()),
        },
      ],
    };
  },
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
});

function RootShell({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      <SiteHeader />
      <main id="main-content" className="flex-1">
        <Outlet />
      </main>
      <SiteFooter />
      <SonnerToaster />
    </div>
  );
}
