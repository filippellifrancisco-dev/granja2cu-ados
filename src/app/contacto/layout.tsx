import type { Metadata } from "next";
import { JsonLd } from "@/components/SeoJsonLd";

const SITE_URL = "https://granja2cunados.com.ar";

export const metadata: Metadata = {
  title: "Contacto mayorista y preguntas frecuentes",
  description:
    "Comunicate con nuestro equipo comercial mayorista por WhatsApp, teléfono o correo. Consultá mínimos de compra, envíos sin cargo, facturación A y B y puntos de retiro.",
  alternates: {
    canonical: "/contacto",
  },
  openGraph: {
    title: "Contacto mayorista · Granja 2 Cuñados",
    description:
      "Atención directa para carnicerías, supermercados, gastronomía y distribuidores. Lunes a sábados de 6:00 a 15:00 hs.",
    url: `${SITE_URL}/contacto`,
  },
};

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "¿Cuál es el monto mínimo para envío mayorista sin cargo?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Los pedidos mayoristas desde $150.000 cuentan con envío sin cargo dentro de nuestras 8 zonas habituales de reparto refrigerado.",
      },
    },
    {
      "@type": "Question",
      name: "¿Cómo se realizan las entregas y cómo cuidan la cadena de frío?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Contamos con flota refrigerada propia habilitada que sale directamente desde cámara, garantizando temperatura controlada en cortes frescos, media res, envasados al vacío y congelados.",
      },
    },
    {
      "@type": "Question",
      name: "¿Emiten factura A y qué medios de pago aceptan?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Sí, emitimos Factura A y B para comercios, carnicerías, supermercados y gastronomía. Aceptamos transferencia bancaria, depósito y efectivo, con canal exclusivo de notificación de pagos.",
      },
    },
    {
      "@type": "Question",
      name: "¿Puedo retirar mi pedido en sucursal sin mínimo de envío?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Sí, podés coordinar el retiro directo en cualquiera de nuestras 5 sucursales en Zona Oeste, de lunes a sábados de 6:00 a 15:00 hs y feriados de 6:00 a 12:00 hs.",
      },
    },
    {
      "@type": "Question",
      name: "¿También compran hacienda directo a productores?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Sí, compramos hacienda en pie con retiro directo en campo y base operativa en el Frigorífico de Chivilcoy, brindando trazabilidad completa y pagos ágiles.",
      },
    },
  ],
};

export default function ContactoLayout({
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
        name: "Contacto mayorista",
        item: `${SITE_URL}/contacto`,
      },
    ],
  };

  return (
    <>
      <JsonLd data={faqJsonLd} />
      <JsonLd data={breadcrumbJsonLd} />
      {children}
    </>
  );
}
