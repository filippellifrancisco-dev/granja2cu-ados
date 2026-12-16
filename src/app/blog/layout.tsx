import type { Metadata } from "next";
import { JsonLd } from "@/components/SeoJsonLd";

const SITE_URL = "https://granja2cunados.com.ar";

export const metadata: Metadata = {
  title: "Blog · Cortes de carne, recetas y gestión de carnicerías",
  description:
    "Artículos sobre cortes vacunos, envasado al vacío, tendencias de mostrador, rentabilidad en carnicerías y gastronomía escritos por el equipo de Granja 2 Cuñados.",
  alternates: {
    canonical: "/blog",
  },
  openGraph: {
    title: "Blog carnicero y mayorista · Granja 2 Cuñados",
    description:
      "Guías de cortes, rendimiento en mostrador, cadena de frío y novedades del sector cárnico.",
    url: `${SITE_URL}/blog`,
  },
};

export default function BlogLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Inicio", item: SITE_URL },
      {
        "@type": "ListItem",
        position: 2,
        name: "Blog",
        item: `${SITE_URL}/blog`,
      },
    ],
  };

  return (
    <>
      <JsonLd data={breadcrumbJsonLd} />
      {children}
    </>
  );
}
