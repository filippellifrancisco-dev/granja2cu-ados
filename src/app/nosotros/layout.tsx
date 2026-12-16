import type { Metadata } from "next";
import { JsonLd } from "@/components/SeoJsonLd";

const SITE_URL = "https://granja2cunados.com.ar";

export const metadata: Metadata = {
  title: "Nosotros · 56 años abasteciendo la mesa argentina desde 1970",
  description:
    "Conocé la historia de Granja 2 Cuñados: más de medio siglo acompañando a carnicerías, supermercados y gastronomía con carnes frescas, cámara propia y logística refrigerada.",
  alternates: {
    canonical: "/nosotros",
  },
  openGraph: {
    title: "Nosotros · 56 años de trayectoria · Granja 2 Cuñados",
    description:
      "Desde 1970 uniendo campo, frigorífico propio y logística refrigerada para abastecer a comercios de todo Buenos Aires.",
    url: `${SITE_URL}/nosotros`,
  },
};

export default function NosotrosLayout({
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
        name: "Nosotros",
        item: `${SITE_URL}/nosotros`,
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
