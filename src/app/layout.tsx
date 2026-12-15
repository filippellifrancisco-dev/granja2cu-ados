import type { Metadata } from "next";
import localFont from "next/font/local";
import { CartProvider } from "@/context/CartContext";
import { CartDrawer } from "@/components/CartDrawer";
import { Preloader } from "@/components/Preloader";
import "./globals.css";

const sfProRounded = localFont({
  src: [
    {
      path: "../../fonts/SF-Pro-Rounded-Ultralight.otf",
      weight: "100",
      style: "normal",
    },
    {
      path: "../../fonts/SF-Pro-Rounded-Thin.otf",
      weight: "200",
      style: "normal",
    },
    {
      path: "../../fonts/SF-Pro-Rounded-Light.otf",
      weight: "300",
      style: "normal",
    },
    {
      path: "../../fonts/SF-Pro-Rounded-Regular.otf",
      weight: "400",
      style: "normal",
    },
    {
      path: "../../fonts/SF-Pro-Rounded-Medium.otf",
      weight: "500",
      style: "normal",
    },
    {
      path: "../../fonts/SF-Pro-Rounded-Semibold.otf",
      weight: "600",
      style: "normal",
    },
    {
      path: "../../fonts/SF-Pro-Rounded-Bold.otf",
      weight: "700",
      style: "normal",
    },
  ],
  variable: "--font-sf-pro-rounded",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Granja 2 Cuñados · Distribuidores mayoristas",
  description:
    "Hace más de 50 años acompañamos a carnicerías, supermercados y gastronomía con productos frescos, calidad constante y abastecimiento mayorista.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="es"
      className={`${sfProRounded.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground font-sans">
        <CartProvider>
          <Preloader />
          {children}
          <CartDrawer />
        </CartProvider>
      </body>
    </html>
  );
}
