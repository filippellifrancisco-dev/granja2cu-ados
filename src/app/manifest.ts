import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Granja 2 Cuñados · Distribuidores mayoristas",
    short_name: "Granja 2 Cuñados",
    description:
      "Abastecimiento mayorista de carnes frescas, media res, troceo, envasados al vacío, pollo, cerdo, embutidos y congelados desde 1970.",
    start_url: "/",
    display: "standalone",
    background_color: "#FAF9F5",
    theme_color: "#078D39",
    lang: "es-AR",
    icons: [
      {
        src: "/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
      },
      {
        src: "/apple-icon.png",
        sizes: "180x180",
        type: "image/png",
      },
    ],
  };
}
