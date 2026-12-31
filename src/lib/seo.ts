/*
 * Centralized SEO & structured data helpers.
 * Set VITE_SITE_URL in your deployment environment (e.g. https://abbahconsulting.com)
 * to emit canonical URLs, og:url, and absolute og:image URLs automatically.
 */

export const SITE_NAME = "Abbah Consulting";
export const SITE_DESCRIPTION =
  "Abbah Consulting is a strategy and intelligence firm helping Nigerian MSMEs and startups turn complex decisions into researched, executable plans.";

export function getSiteUrl(): string | null {
  const raw = import.meta.env.VITE_SITE_URL as string | undefined;
  if (!raw) return null;
  return raw.replace(/\/+$/, "");
}

export function buildPageHead({
  title,
  description,
  path,
  ogType = "website",
}: {
  title: string;
  description: string;
  path: string;
  ogType?: "website" | "article";
}) {
  const siteUrl = getSiteUrl();
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  const fullUrl = siteUrl ? `${siteUrl}${normalizedPath}` : null;
  const ogImage = siteUrl ? `${siteUrl}/og-image.png` : "/og-image.png";

  const meta: Array<Record<string, string>> = [
    { title },
    { name: "description", content: description },
    { property: "og:title", content: title },
    { property: "og:description", content: description },
    { property: "og:type", content: ogType },
    { property: "og:site_name", content: SITE_NAME },
    { property: "og:image", content: ogImage },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:title", content: title },
    { name: "twitter:description", content: description },
    { name: "twitter:image", content: ogImage },
  ];

  const links: Array<Record<string, string>> = [];

  if (fullUrl) {
    meta.push({ property: "og:url", content: fullUrl });
    links.push({ rel: "canonical", href: fullUrl });
  }

  return { meta, links };
}

export function getOrganizationSchema() {
  const siteUrl = getSiteUrl();
  return {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: SITE_NAME,
    description: SITE_DESCRIPTION,
    foundingDate: "2025-08",
    areaServed: {
      "@type": "Country",
      name: "Nigeria",
    },
    knowsAbout: [
      "Business Strategy",
      "Market Intelligence",
      "Operations Design",
      "Product and UX Strategy",
    ],
    ...(siteUrl
      ? {
          url: siteUrl,
          logo: `${siteUrl}/favicon.png`,
          image: `${siteUrl}/og-image.png`,
        }
      : {}),
  };
}
