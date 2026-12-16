import type { Metadata } from "next";
import { JsonLd } from "@/components/SeoJsonLd";

const SITE_URL = "https://granja2cunados.com.ar";

export const metadata: Metadata = {
  title: "Zonas de envío mayorista · Logística refrigerada propia en Buenos Aires",
  description:
    "Consultá días y recorridos de entrega mayorista con flota refrigerada propia: La Matanza, Moreno, Merlo, Luján, Caseros, Pilar, Zona Norte, San Miguel y Buenos Aires.",
  alternates: {
    canonical: "/zonas-de-envio",
  },
  openGraph: {
    title: "Zonas de envío mayorista · Granja 2 Cuñados",
    description:
      "Entregas programadas con cadena de frío controlada en 8 zonas de GBA y Provincia de Buenos Aires. Envío sin cargo desde $150.000.",
    url: `${SITE_URL}/zonas-de-envio`,
  },
};

export default function ZonasDeEnvioLayout({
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
        name: "Zonas de envío",
        item: `${SITE_URL}/zonas-de-envio`,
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
