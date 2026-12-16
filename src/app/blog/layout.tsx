import { JsonLd } from "@/components/SeoJsonLd";
import { buildPageMetadata, SITE_URL } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Blog · Cortes de carne, recetas y gestión de carnicerías",
  description:
    "Artículos sobre cortes vacunos, envasado al vacío, tendencias de mostrador, rentabilidad en carnicerías y gastronomía escritos por el equipo de Granja 2 Cuñados.",
  path: "/blog",
  ogTitle: "Blog carnicero y mayorista · Granja 2 Cuñados",
  ogDescription:
    "Guías de cortes, rendimiento en mostrador, cadena de frío y novedades del sector cárnico.",
});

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
