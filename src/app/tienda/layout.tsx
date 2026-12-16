import type { Metadata } from "next";
import { JsonLd } from "@/components/SeoJsonLd";
import { catalogProducts } from "@/data/catalog";

const SITE_URL = "https://granja2cunados.com.ar";

export const metadata: Metadata = {
  title: "Catálogo mayorista de carnes frescas, cerdo, pollo y congelados",
  description:
    "Explorá nuestros 42 cortes mayoristas: media res, troceo vacuno, envasados al vacío, pollo, cerdo, embutidos y congelados. Envío sin cargo desde $150.000.",
  alternates: {
    canonical: "/tienda",
  },
  openGraph: {
    title: "Catálogo mayorista · Granja 2 Cuñados",
    description:
      "42 cortes mayoristas de carne vacuna, cerdo, pollo, embutidos y congelados con entrega refrigerada en Buenos Aires.",
    url: `${SITE_URL}/tienda`,
  },
};

export default function TiendaLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const catalogJsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Catálogo mayorista · Granja 2 Cuñados",
    url: `${SITE_URL}/tienda`,
    description:
      "Catálogo mayorista de carnes frescas, media res, troceo, envasados al vacío, pollo, cerdo, embutidos y congelados.",
    mainEntity: {
      "@type": "OfferCatalog",
      name: "Catálogo mayorista Granja 2 Cuñados",
      numberOfItems: catalogProducts.length,
      itemListElement: catalogProducts.map((product, index) => ({
        "@type": "ListItem",
        position: index + 1,
        item: {
          "@type": "Product",
          name: product.name,
          description: product.description,
          category: product.category,
          image: `${SITE_URL}${product.image}`,
          offers: {
            "@type": "Offer",
            price: product.price,
            priceCurrency: "ARS",
            availability: "https://schema.org/InStock",
            url: `${SITE_URL}/tienda`,
          },
        },
      })),
    },
  };

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Inicio", item: SITE_URL },
      {
        "@type": "ListItem",
        position: 2,
        name: "Catálogo mayorista",
        item: `${SITE_URL}/tienda`,
      },
    ],
  };

  return (
    <>
      <JsonLd data={catalogJsonLd} />
      <JsonLd data={breadcrumbJsonLd} />
      {children}
    </>
  );
}
