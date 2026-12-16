import type { Metadata } from "next";
import localFont from "next/font/local";
import { CartProvider } from "@/context/CartContext";
import { CartDrawer } from "@/components/CartDrawer";
import { Preloader } from "@/components/Preloader";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";
import { GlobalSeoJsonLd } from "@/components/SeoJsonLd";
import "./globals.css";

const sfProRounded = localFont({
  src: [
    {
      path: "../../fonts/SF-Pro-Rounded-Regular.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "../../fonts/SF-Pro-Rounded-Medium.woff2",
      weight: "500",
      style: "normal",
    },
    {
      path: "../../fonts/SF-Pro-Rounded-Semibold.woff2",
      weight: "600",
      style: "normal",
    },
    {
      path: "../../fonts/SF-Pro-Rounded-Bold.woff2",
      weight: "700",
      style: "normal",
    },
  ],
  variable: "--font-sf-pro-rounded",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://granja2cunados.com.ar"),
  title: {
    default: "Granja 2 Cuñados · Distribuidores mayoristas de carnes desde 1970",
    template: "%s · Granja 2 Cuñados",
  },
  description:
    "Hace más de 50 años acompañamos a carnicerías, supermercados y gastronomía con carnes frescas, media res, troceo, envasados al vacío, pollo, cerdo, embutidos y congelados.",
  keywords: [
    "distribuidora de carne mayorista",
    "venta mayorista de carne Buenos Aires",
    "media res por mayor",
    "carne envasada al vacío mayorista",
    "abastecimiento carnicerías",
    "frigorífico mayorista Zona Oeste",
    "Granja 2 Cuñados",
    "cerdo por mayor",
    "pollo por mayor",
    "compra de hacienda Chivilcoy",
  ],
  authors: [{ name: "Granja 2 Cuñados" }],
  creator: "Granja 2 Cuñados",
  publisher: "Granja 2 Cuñados",
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "es_AR",
    url: "https://granja2cunados.com.ar",
    siteName: "Granja 2 Cuñados",
    title: "Granja 2 Cuñados · Distribuidores mayoristas desde 1970",
    description:
      "Abastecimiento mayorista de carnes frescas, media res, troceo, envasados al vacío, cerdo, pollo, embutidos y congelados con logística refrigerada propia.",
    images: [
      {
        url: "/images/nosotros-mesa-argentina.jpg",
        width: 1200,
        height: 675,
        alt: "Granja 2 Cuñados · 56 años siendo parte de la mesa argentina",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Granja 2 Cuñados · Distribuidores mayoristas desde 1970",
    description:
      "Productos frescos, calidad constante y logística refrigerada propia para carnicerías, supermercados y gastronomía.",
    images: ["/images/nosotros-mesa-argentina.jpg"],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="es"
      className={`${sfProRounded.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground font-sans">
        <GlobalSeoJsonLd />
        <CartProvider>
          <Preloader />
          {children}
          <CartDrawer />
          <FloatingWhatsApp />
        </CartProvider>
      </body>
    </html>
  );
}
