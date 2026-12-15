export type ProductCategory =
  | "Todas"
  | "Media res"
  | "Troceo de carne"
  | "Envasados al vacío"
  | "Cerdo"
  | "Embutidos"
  | "Congelados";

export interface Product {
  id: string;
  name: string;
  category: Exclude<ProductCategory, "Todas">;
  unit: string;
  price: number;
  description: string;
  image: string;
  badge?: string;
  badgeTone?: "green" | "red" | "yellow";
}

export const FREE_SHIPPING_THRESHOLD = 150000;

export const productCategories: ProductCategory[] = [
  "Todas",
  "Media res",
  "Troceo de carne",
  "Envasados al vacío",
  "Cerdo",
  "Embutidos",
  "Congelados",
];

export const catalogProducts: Product[] = [
  {
    id: "media-res-novillito",
    name: "Media res novillito",
    category: "Media res",
    unit: "Pieza aprox. 90 kg",
    price: 495000,
    description:
      "Selección directa de frigorífico, trazabilidad completa y entrega refrigerada para carnicerías.",
    image: "/images/media-res.jpg",
    badge: "Más pedido",
    badgeTone: "green",
  },
  {
    id: "media-res-vaquillona",
    name: "Media res vaquillona",
    category: "Media res",
    unit: "Pieza aprox. 80 kg",
    price: 460000,
    description:
      "Terneza y rinde pareja en mostrador, con excelente terminación de grasa blanca.",
    image: "/images/corte-parrilla.jpg",
    badge: "Calidad premium",
    badgeTone: "yellow",
  },
  {
    id: "asado-costillar",
    name: "Costillar de novillito",
    category: "Troceo de carne",
    unit: "Caja x 15 kg",
    price: 129000,
    description:
      "Cortes parrilleros seleccionados de primera calidad, ideales para gastronomía y carnicerías.",
    image: "/images/asado-trayectoria.png",
    badge: "Destacado",
    badgeTone: "red",
  },
  {
    id: "vacio-envasado",
    name: "Vacío envasado al vacío",
    category: "Envasados al vacío",
    unit: "Pack x 10 kg",
    price: 108000,
    description:
      "Envasado en planta con tecnología de punta para máxima conservación y frescura.",
    image: "/images/vacio.jpg",
    badge: "Frescura sellada",
    badgeTone: "green",
  },
  {
    id: "bondiola-cerdo",
    name: "Bondiola de cerdo",
    category: "Cerdo",
    unit: "Caja x 10 kg",
    price: 76000,
    description:
      "Bondiola fresca seleccionada, tierna y pareja, lista para mostrador o parrilla.",
    image: "/images/cerdo.png",
    badge: "Ingreso diario",
    badgeTone: "yellow",
  },
  {
    id: "chorizo-criollo",
    name: "Chorizo criollo mezcla",
    category: "Embutidos",
    unit: "Caja x 5 kg",
    price: 38500,
    description:
      "Receta tradicional con condimentos naturales, atado artesanal y excelente rendimiento.",
    image: "/images/embutidos.jpg",
    badge: "Clásico",
    badgeTone: "red",
  },
  {
    id: "nalga-envasada",
    name: "Nalga envasada al vacío",
    category: "Envasados al vacío",
    unit: "Pack x 12 kg",
    price: 124000,
    description:
      "Corte magro de alto rendimiento para milanesas y elaboraciones diarias.",
    image: "/images/envasado-planta.webp",
  },
  {
    id: "pack-congelados-rebozados",
    name: "Supremas y rebozados congelados",
    category: "Congelados",
    unit: "Caja x 10 kg",
    price: 69000,
    description:
      "Línea oficial Congelados de la Granja, listos para comercializar en autoservicios y gastronomía.",
    image: "/images/congelados.jpg",
    badge: "Distribuidor oficial",
    badgeTone: "green",
  },
  {
    id: "bife-ancho-troceo",
    name: "Bife ancho seleccionado",
    category: "Troceo de carne",
    unit: "Caja x 12 kg",
    price: 118000,
    description:
      "Veteado equilibrado y corte uniforme para despacho rápido en cocina o mostrador.",
    image: "/images/corte-parrilla.jpg",
  },
  {
    id: "pechito-cerdo",
    name: "Pechito y carré de cerdo",
    category: "Cerdo",
    unit: "Caja x 15 kg",
    price: 102000,
    description:
      "Cortes porcinos frescos con cadena de frío controlada de punta a punta.",
    image: "/images/cerdo.png",
  },
  {
    id: "morcilla-bombom",
    name: "Morcilla fresca de granja",
    category: "Embutidos",
    unit: "Caja x 5 kg",
    price: 31000,
    description:
      "Textura suave y sabor equilibrado, elaborada con altos estándares de calidad.",
    image: "/images/embutidos.jpg",
  },
  {
    id: "papas-congeladas",
    name: "Papas bastón congeladas",
    category: "Congelados",
    unit: "Caja x 12 kg",
    price: 54000,
    description:
      "Corte parejo y cocción crocante pensada para restaurantes, bares y rotiserías.",
    image: "/images/congelados.jpg",
  },
];

export function formatArs(amount: number): string {
  return new Intl.NumberFormat("es-AR", {
    style: "currency",
    currency: "ARS",
    maximumFractionDigits: 0,
  }).format(amount);
}
