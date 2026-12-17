import type { Metadata } from "next";

export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ||
  process.env.URL ||
  process.env.DEPLOY_PRIME_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : process.env.VERCEL_URL
      ? `https://${process.env.VERCEL_URL}`
      : "https://granja2cunados.com.ar");

export const DEFAULT_OG_IMAGE = {
  url: "/images/og-cover.jpg?v=2",
  width: 1200,
  height: 630,
  type: "image/jpeg",
  alt: "Granja 2 Cuñados · Distribuidores mayoristas desde 1970",
} as const;

export function buildPageMetadata({
  title,
  description,
  path,
  ogTitle,
  ogDescription,
}: {
  title: string;
  description: string;
  path: string;
  ogTitle?: string;
  ogDescription?: string;
}): Metadata {
  const fullUrl = `${SITE_URL}${path}`;
  return {
    title,
    description,
    alternates: {
      canonical: path,
    },
    openGraph: {
      type: "website",
      locale: "es_AR",
      siteName: "Granja 2 Cuñados",
      url: fullUrl,
      title: ogTitle ?? `${title} · Granja 2 Cuñados`,
      description: ogDescription ?? description,
      images: [DEFAULT_OG_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      title: ogTitle ?? `${title} · Granja 2 Cuñados`,
      description: ogDescription ?? description,
      images: [DEFAULT_OG_IMAGE.url],
    },
  };
}
