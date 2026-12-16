import { JsonLd } from "@/components/SeoJsonLd";
import { buildPageMetadata, SITE_URL } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Compra de hacienda · Productores ganaderos · Frigorífico de Chivilcoy",
  description:
    "¿Sos productor ganadero? Sumate a la cadena de valor de Granja 2 Cuñados: compra directa de hacienda en campo, trazabilidad, pago ágil y base operativa en Chivilcoy.",
  path: "/productores",
  ogTitle: "Compra de hacienda · Productores · Granja 2 Cuñados",
  ogDescription:
    "Cerramos el círculo productivo junto a productores ganaderos de Buenos Aires con base operativa en el Frigorífico de Chivilcoy.",
});

export default function ProductoresLayout({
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
        name: "Productores",
        item: `${SITE_URL}/productores`,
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
