export type ProductCategory =
  | "Todas"
  | "Media res"
  | "Troceo de carne"
  | "Envasados al vacío"
  | "Pollo"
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
  "Pollo",
  "Cerdo",
  "Embutidos",
  "Congelados",
];

export const catalogProducts: Product[] = [
  {
    "id": "capon-de-cerdo-con-cabeza",
    "name": "Capón de Cerdo con Cabeza",
    "category": "Media res",
    "unit": "Por kilo",
    "price": 4099,
    "description": "Llevalo entero o depostado. Abastecimiento directo desde cámara frigorífica con cadena de frío controlada y calidad constante.",
    "image": "/images/catalog/capon-de-cerdo-con-cabeza.png"
  },
  {
    "id": "media-res",
    "name": "Media Res",
    "category": "Media res",
    "unit": "Vaquillona",
    "price": 9700,
    "description": "Llevala entera o depostada. Los cortes que componen la Media Res son: Asado Vacio Entraña Matambre Bife Ancho y Angosto Tapa de Asado Colita de Cuadril Cuadril.",
    "image": "/images/catalog/media-res.webp"
  },
  {
    "id": "media-res-de-cerdo",
    "name": "Media Res de Cerdo",
    "category": "Media res",
    "unit": "Por media res",
    "price": 4349,
    "description": "Llevala entera o depostada. Abastecimiento directo desde cámara frigorífica con cadena de frío controlada y calidad constante.",
    "image": "/images/catalog/media-res-de-cerdo.png"
  },
  {
    "id": "bife-con-lomo",
    "name": "Bife con Lomo",
    "category": "Troceo de carne",
    "unit": "Novillo",
    "price": 11499,
    "description": "Llevalo entero o cortado. Corte seleccionado de alta rotación para mostrador de carnicerías, parrillas y gastronomía.",
    "image": "/images/catalog/bife-con-lomo.webp"
  },
  {
    "id": "completo-1",
    "name": "Completo",
    "category": "Troceo de carne",
    "unit": "Novillo",
    "price": 12499,
    "description": "Llevalo entero o cortado. Corte seleccionado de alta rotación para mostrador de carnicerías, parrillas y gastronomía.",
    "image": "/images/catalog/completo-1.webp"
  },
  {
    "id": "delantero",
    "name": "Delantero",
    "category": "Troceo de carne",
    "unit": "Novillo",
    "price": 9099,
    "description": "Llevalo entero o depostado. Corte seleccionado de alta rotación para mostrador de carnicerías, parrillas y gastronomía.",
    "image": "/images/catalog/delantero.webp"
  },
  {
    "id": "mocho",
    "name": "Mocho",
    "category": "Troceo de carne",
    "unit": "Novillo",
    "price": 11499,
    "description": "Llevalo entero o depostado. Corte seleccionado de alta rotación para mostrador de carnicerías, parrillas y gastronomía.",
    "image": "/images/catalog/mocho.png"
  },
  {
    "id": "parrilero",
    "name": "Parrillero",
    "category": "Troceo de carne",
    "unit": "Novillo",
    "price": 11999,
    "description": "Llevalo entero o depostado. Corte seleccionado de alta rotación para mostrador de carnicerías, parrillas y gastronomía.",
    "image": "/images/catalog/parrilero.webp"
  },
  {
    "id": "pecho",
    "name": "Pecho",
    "category": "Troceo de carne",
    "unit": "Novillo",
    "price": 8499,
    "description": "Llevalo entero o depostado. Corte seleccionado de alta rotación para mostrador de carnicerías, parrillas y gastronomía.",
    "image": "/images/catalog/pecho.webp"
  },
  {
    "id": "pistola",
    "name": "Pistola",
    "category": "Troceo de carne",
    "unit": "Novillo",
    "price": 11099,
    "description": "Llevala entera o depostada. Corte seleccionado de alta rotación para mostrador de carnicerías, parrillas y gastronomía.",
    "image": "/images/catalog/pistola.png"
  },
  {
    "id": "plancha-de-asado",
    "name": "Plancha de Asado",
    "category": "Troceo de carne",
    "unit": "Fp62",
    "price": 13990,
    "description": "Llevala entera, cortada y/o marcada. Corte seleccionado de alta rotación para mostrador de carnicerías, parrillas y gastronomía.",
    "image": "/images/catalog/plancha-de-asado.webp"
  },
  {
    "id": "bife-ancho",
    "name": "Bife Ancho",
    "category": "Envasados al vacío",
    "unit": "Por kilo",
    "price": 29990,
    "description": "Llevalo x unidad o en caja x 20kg. Envasado al vacío para conservar frescura, terneza y mayor vida útil en cámara.",
    "image": "/images/catalog/bife-ancho.png"
  },
  {
    "id": "bola-de-lomo",
    "name": "Bola de Lomo",
    "category": "Envasados al vacío",
    "unit": "Por kilo",
    "price": 15490,
    "description": "Llevalo x unidad o en caja x 20kg. Envasado al vacío para conservar frescura, terneza y mayor vida útil en cámara.",
    "image": "/images/catalog/bola-de-lomo.webp"
  },
  {
    "id": "colita-de-cuadril",
    "name": "Colita de Cuadril",
    "category": "Envasados al vacío",
    "unit": "Por kilo",
    "price": 22490,
    "description": "Llevalo x unidad o en caja x 20kg. Envasado al vacío para conservar frescura, terneza y mayor vida útil en cámara.",
    "image": "/images/catalog/colita-de-cuadril.png"
  },
  {
    "id": "cuadrada",
    "name": "Cuadrada",
    "category": "Envasados al vacío",
    "unit": "Por kilo",
    "price": 14990,
    "description": "Llevalo x unidad o en caja x 20kg. Envasado al vacío para conservar frescura, terneza y mayor vida útil en cámara.",
    "image": "/images/catalog/cuadrada.webp"
  },
  {
    "id": "cuadril-1",
    "name": "Cuadril",
    "category": "Envasados al vacío",
    "unit": "Por kilo",
    "price": 18990,
    "description": "Llevalo x unidad o en caja x 20kg. Envasado al vacío para conservar frescura, terneza y mayor vida útil en cámara.",
    "image": "/images/catalog/cuadril-1.webp"
  },
  {
    "id": "lomo",
    "name": "Lomo",
    "category": "Envasados al vacío",
    "unit": "Por kilo",
    "price": 29990,
    "description": "Llevalo x unidad o en caja x 20kg. Envasado al vacío para conservar frescura, terneza y mayor vida útil en cámara.",
    "image": "/images/catalog/lomo.png"
  },
  {
    "id": "matambre",
    "name": "Matambre",
    "category": "Envasados al vacío",
    "unit": "Por kilo",
    "price": 14490,
    "description": "Llevalo x unidad o en caja x 20kg. Envasado al vacío para conservar frescura, terneza y mayor vida útil en cámara.",
    "image": "/images/catalog/matambre.webp"
  },
  {
    "id": "nalga-con-tapa",
    "name": "Nalga Con Tapa",
    "category": "Envasados al vacío",
    "unit": "Por kilo",
    "price": 16990,
    "description": "Llevalo x unidad o en caja x 20kg. Envasado al vacío para conservar frescura, terneza y mayor vida útil en cámara.",
    "image": "/images/catalog/nalga-con-tapa.png"
  },
  {
    "id": "nalga-sin-tapa",
    "name": "Nalga Sin Tapa",
    "category": "Envasados al vacío",
    "unit": "Por kilo",
    "price": 18490,
    "description": "Llevalo x unidad o en caja x 20kg. Envasado al vacío para conservar frescura, terneza y mayor vida útil en cámara.",
    "image": "/images/catalog/nalga-sin-tapa.png"
  },
  {
    "id": "paleta",
    "name": "Paleta",
    "category": "Envasados al vacío",
    "unit": "Por kilo",
    "price": 14990,
    "description": "Llevalo x unidad o en caja x 20kg. Envasado al vacío para conservar frescura, terneza y mayor vida útil en cámara.",
    "image": "/images/catalog/paleta.png"
  },
  {
    "id": "peceto",
    "name": "Peceto",
    "category": "Envasados al vacío",
    "unit": "Por kilo",
    "price": 19990,
    "description": "Llevalo x unidad o en caja x 20kg. Envasado al vacío para conservar frescura, terneza y mayor vida útil en cámara.",
    "image": "/images/catalog/peceto.png"
  },
  {
    "id": "roast-beef",
    "name": "Roast Beef",
    "category": "Envasados al vacío",
    "unit": "Por kilo",
    "price": 13990,
    "description": "Llevalo x unidad o en caja x 20kg. Envasado al vacío para conservar frescura, terneza y mayor vida útil en cámara.",
    "image": "/images/catalog/roast-beef.png"
  },
  {
    "id": "tapa-de-asado",
    "name": "Tapa De Asado",
    "category": "Envasados al vacío",
    "unit": "Por kilo",
    "price": 15990,
    "description": "Llevalo x unidad o en caja x 20kg. Envasado al vacío para conservar frescura, terneza y mayor vida útil en cámara.",
    "image": "/images/catalog/tapa-de-asado.png"
  },
  {
    "id": "vacio",
    "name": "Vacio",
    "category": "Envasados al vacío",
    "unit": "Por kilo",
    "price": 16990,
    "description": "Llevalo x unidad o en caja x 20kg. Envasado al vacío para conservar frescura, terneza y mayor vida útil en cámara.",
    "image": "/images/catalog/vacio.webp"
  },
  {
    "id": "suprema-iqf-congelada-x12kg",
    "name": "Caja de 12 kg de Supremas IQF Congeladas",
    "category": "Pollo",
    "unit": "Venta mayorista · Por caja",
    "price": 7399,
    "description": "Contiene 6 bolsas de 2kg cada una. Abastecimiento avícola mayorista con cadena de frío controlada para comercios y gastronomía.",
    "image": "/images/catalog/suprema-iqf-congelada-x12kg.webp"
  },
  {
    "id": "1-4-trasero-de-pollo-congelado-x-caja-de-15kg-aprox",
    "name": "Pata y muslo Congelado",
    "category": "Pollo",
    "unit": "Por kilo",
    "price": 3499,
    "description": "Llevalo en bolsas x 5kg o en caja x 15kg. NO VENDEMOS POR MENOS KILOS.",
    "image": "/images/catalog/1-4-trasero-de-pollo-congelado-x-caja-de-15kg-aprox.webp"
  },
  {
    "id": "suprema-bloque-congelado-x20kg",
    "name": "Supremas IQF Congeladas x5kg o x20kg",
    "category": "Pollo",
    "unit": "Por kilo",
    "price": 6999,
    "description": "Llevalas x bolsas de 5kg o en caja x 20kg. NO VENDEMOS POR MENOS KILOS.",
    "image": "/images/catalog/suprema-bloque-congelado-x20kg.webp",
    "badge": "Destacado",
    "badgeTone": "red"
  },
  {
    "id": "bife-de-carre-con-hueso",
    "name": "Bife de carré con hueso",
    "category": "Cerdo",
    "unit": "Por kilo",
    "price": 8200,
    "description": "Llevalo en bolsas de 2 a 5kg. Corte porcino fresco seleccionado de excelente rinde para mostrador y cocina profesional.",
    "image": "/images/catalog/bife-de-carre-con-hueso.webp"
  },
  {
    "id": "bondiola-congelada-x-caja-de-20kg-aprox",
    "name": "Bondiola Congelada",
    "category": "Cerdo",
    "unit": "Por kilo",
    "price": 7999,
    "description": "Llevala x unidad. Corte porcino fresco seleccionado de excelente rinde para mostrador y cocina profesional.",
    "image": "/images/catalog/bondiola-congelada-x-caja-de-20kg-aprox.webp"
  },
  {
    "id": "bondiola-congelada-en-caja-x-20kg",
    "name": "Bondiola congelada en caja x 20kg",
    "category": "Cerdo",
    "unit": "Venta mayorista · Por caja",
    "price": 7499,
    "description": "Llevalo en caja x 20kg. Corte porcino fresco seleccionado de excelente rinde para mostrador y cocina profesional.",
    "image": "/images/catalog/bondiola-congelada-en-caja-x-20kg.webp",
    "badge": "Más pedido",
    "badgeTone": "green"
  },
  {
    "id": "bondiola-en-rodajas-congelada",
    "name": "Bondiola en rodajas congelada",
    "category": "Cerdo",
    "unit": "Por kilo",
    "price": 8799,
    "description": "Bolsa de 2 a 5kg aprox. Corte porcino fresco seleccionado de excelente rinde para mostrador y cocina profesional.",
    "image": "/images/catalog/bondiola-en-rodajas-congelada.webp",
    "badge": "Calidad premium",
    "badgeTone": "yellow"
  },
  {
    "id": "bondiola-de-cerdo",
    "name": "Bondiola fresca",
    "category": "Cerdo",
    "unit": "Por kilo",
    "price": 9399,
    "description": "Corte porcino fresco seleccionado de excelente rinde para mostrador y cocina profesional.",
    "image": "/images/catalog/bondiola-de-cerdo.webp"
  },
  {
    "id": "carre-de-cerdo",
    "name": "Carre de Cerdo",
    "category": "Cerdo",
    "unit": "Por kilo",
    "price": 7399,
    "description": "Corte porcino fresco seleccionado de excelente rinde para mostrador y cocina profesional.",
    "image": "/images/catalog/carre-de-cerdo.webp"
  },
  {
    "id": "chorizo-puro-cerdo",
    "name": "Chorizo puro cerdo",
    "category": "Cerdo",
    "unit": "Por kilo",
    "price": 7899,
    "description": "Solo se vende x gancho. Corte porcino fresco seleccionado de excelente rinde para mostrador y cocina profesional.",
    "image": "/images/catalog/chorizo-puro-cerdo.webp",
    "badge": "Calidad premium",
    "badgeTone": "yellow"
  },
  {
    "id": "paleta-con-hueso",
    "name": "Paleta de Cerdo",
    "category": "Cerdo",
    "unit": "Por kilo",
    "price": 4999,
    "description": "Corte porcino fresco seleccionado de excelente rinde para mostrador y cocina profesional.",
    "image": "/images/catalog/paleta-con-hueso.webp"
  },
  {
    "id": "pechito-de-cerdo-1",
    "name": "Pechito de Cerdo",
    "category": "Cerdo",
    "unit": "Por kilo",
    "price": 7899,
    "description": "Corte porcino fresco seleccionado de excelente rinde para mostrador y cocina profesional.",
    "image": "/images/catalog/pechito-de-cerdo-1.webp"
  },
  {
    "id": "jamon-con-hueso-pernil",
    "name": "Pernil de Cerdo",
    "category": "Cerdo",
    "unit": "Por kilo",
    "price": 5499,
    "description": "Corte porcino fresco seleccionado de excelente rinde para mostrador y cocina profesional.",
    "image": "/images/catalog/jamon-con-hueso-pernil.webp"
  },
  {
    "id": "gancho-de-morcilla",
    "name": "Gancho de morcilla",
    "category": "Embutidos",
    "unit": "Por kilo",
    "price": 4499,
    "description": "Solo se vende x gancho. Elaboración tradicional de alta rotación, ideal para carnicerías, parrillas y rotiserías.",
    "image": "/images/catalog/gancho-de-morcilla.webp",
    "badge": "Más pedido",
    "badgeTone": "green"
  },
  {
    "id": "salchicha-parrillera",
    "name": "Salchicha parrillera",
    "category": "Embutidos",
    "unit": "Por kilo",
    "price": 11699,
    "description": "Solo se vende x gancho. Elaboración tradicional de alta rotación, ideal para carnicerías, parrillas y rotiserías.",
    "image": "/images/catalog/salchicha-parrillera.webp",
    "badge": "Destacado",
    "badgeTone": "red"
  },
  {
    "id": "combo-proteico-x-15kg",
    "name": "Combo proteico x 15kg",
    "category": "Congelados",
    "unit": "Combo x 15 kg ($6.600/kg)",
    "price": 99000,
    "description": "Incluye 5 kg de supremas congeladas, 5 kg de cuarto trasero congelado, 5 kg de bondiola feteada congelada y 2 maples de huevos de regalo.",
    "image": "/images/catalog/combo-proteico-x-15kg.png",
    "badge": "Más pedido",
    "badgeTone": "green"
  },
  {
    "id": "combo-proteina",
    "name": "Combo proteína x 15kg",
    "category": "Congelados",
    "unit": "Combo x 15 kg ($6.600/kg)",
    "price": 99000,
    "description": "Incluye 5 kg de supremas congeladas, 5 kg de cuarto trasero congelado, 5 kg de costillitas de cerdo + pechito en tiras y 1 maple de huevos de regalo.",
    "image": "/images/catalog/combo-proteina.png"
  }
];

export function formatArs(value: number): string {
  return `$ ${value.toLocaleString("es-AR")}`;
}
