import type { Metadata } from "next";
import { JsonLd } from "@/components/SeoJsonLd";
import { siteContent } from "@/data/site-content";

const SITE_URL = "https://granja2cunados.com.ar";

export const metadata: Metadata = {
  title: "Puntos de retiro · 5 sucursales en Zona Oeste",
  description:
    "Retirá tu pedido mayorista en cualquiera de nuestras 5 sucursales en Moreno, Merlo, Ituzaingó y San Miguel con carga ágil en mostrador y cadena de frío.",
  alternates: {
    canonical: "/puntos-de-retiro",
  },
  openGraph: {
    title: "Puntos de retiro · 5 sucursales · Granja 2 Cuñados",
    description:
      "Ubicaciones, horarios y contacto directo de nuestras 5 sucursales en Zona Oeste para retiro mayorista.",
    url: `${SITE_URL}/puntos-de-retiro`,
  },
};

export default function PuntosDeRetiroLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const storesJsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Puntos de retiro Granja 2 Cuñados",
    itemListElement: siteContent.pickupPoints.map((point, index) => ({
      "@type": "ListItem",
      position: index + 1,
      item: {
        "@type": "LocalBusiness",
        name: `Granja 2 Cuñados · ${point.name}`,
        telephone: "+54 11 6703-9096",
        url: `${SITE_URL}/puntos-de-retiro`,
        address: {
          "@type": "PostalAddress",
          streetAddress: point.address,
          addressRegion: "Provincia de Buenos Aires",
          addressCountry: "AR",
        },
        openingHours: "Mo-Sa 06:00-15:00",
      },
    })),
  };

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Inicio", item: SITE_URL },
      {
        "@type": "ListItem",
        position: 2,
        name: "Puntos de retiro",
        item: `${SITE_URL}/puntos-de-retiro`,
      },
    ],
  };

  return (
    <>
      <JsonLd data={storesJsonLd} />
      <JsonLd data={breadcrumbJsonLd} />
      {children}
    </>
  );
}
