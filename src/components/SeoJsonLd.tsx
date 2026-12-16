import { siteContent } from "@/data/site-content";

const SITE_URL = "https://granja2cunados.com.ar";

export function JsonLd({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

export function GlobalSeoJsonLd() {
  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": ["Organization", "WholesaleStore"],
    "@id": `${SITE_URL}/#organization`,
    name: "Granja 2 Cuñados",
    legalName: "Granja 2 Cuñados",
    url: SITE_URL,
    logo: `${SITE_URL}/logo.svg`,
    image: `${SITE_URL}/images/nosotros-mesa-argentina.jpg`,
    description:
      "Distribuidores mayoristas de carnes frescas, media res, troceo, envasados al vacío, pollo, cerdo, embutidos y congelados desde 1970 en Buenos Aires.",
    foundingDate: "1970",
    telephone: "+54 11 6703-9096",
    email: "info@granja2cunados.com.ar",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Av. Gaona 4181",
      addressLocality: "Moreno",
      addressRegion: "Provincia de Buenos Aires",
      addressCountry: "AR",
    },
    areaServed: siteContent.delivery.zones.map((item) => ({
      "@type": "Place",
      name: `${item.zone}, Buenos Aires, Argentina`,
    })),
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
        ],
        opens: "06:00",
        closes: "15:00",
      },
    ],
    contactPoint: [
      {
        "@type": "ContactPoint",
        telephone: "+54 11 6703-9096",
        contactType: "sales",
        areaServed: "AR",
        availableLanguage: "Spanish",
      },
      {
        "@type": "ContactPoint",
        telephone: "+54 11 5135-5936",
        contactType: "billing support",
        areaServed: "AR",
        availableLanguage: "Spanish",
      },
    ],
    sameAs: ["https://www.instagram.com/granja2cunados/"],
  };

  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    name: "Granja 2 Cuñados",
    url: SITE_URL,
    inLanguage: "es-AR",
    publisher: { "@id": `${SITE_URL}/#organization` },
  };

  return (
    <>
      <JsonLd data={organizationSchema} />
      <JsonLd data={websiteSchema} />
    </>
  );
}
