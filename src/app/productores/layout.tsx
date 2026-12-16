import type { Metadata } from "next";
import { JsonLd } from "@/components/SeoJsonLd";

const SITE_URL = "https://granja2cunados.com.ar";

export const metadata: Metadata = {
  title: "Compra de hacienda · Productores ganaderos · Frigorífico de Chivilcoy",
  description:
    "¿Sos productor ganadero? Sumate a la cadena de valor de Granja 2 Cuñados: compra directa de hacienda en campo, trazabilidad, pago ágil y base operativa en Chivilcoy.",
  alternates: {
    canonical: "/productores",
  },
  openGraph: {
    title: "Compra de hacienda · Productores · Granja 2 Cuñados",
    description:
      "Cerramos el círculo productivo junto a productores ganaderos de Buenos Aires con base operativa en el Frigorífico de Chivilcoy.",
    url: `${SITE_URL}/productores`,
  },
};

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
