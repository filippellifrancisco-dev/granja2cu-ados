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
    "name": "Capon de Cerdo con Cabeza",
    "category": "Media res",
    "unit": "Venta mayorista · Por kilo",
    "price": 4099,
    "description": "LLEVALO ENTERO O DEPOSTADO 🛒 ¿CÓMO COMPRAR? Podés llevar nuestros productos por unidad, por peso o en cajas cerradas de aproximadamente 10, 15 o 20 kg, según el...",
    "image": "/images/catalog/capon-de-cerdo-con-cabeza.png"
  },
  {
    "id": "media-res",
    "name": "Media Res",
    "category": "Media res",
    "unit": "Presentación: Vaquillona",
    "price": 9700,
    "description": "LLEVALA ENTERA O DEPOSTADA Los cortes que componen la Media Res son: Asado Vacio Entraña Matambre Bife Ancho y Angosto Tapa de Asado Colita de Cuadril Cuadril...",
    "image": "/images/catalog/media-res.jpg"
  },
  {
    "id": "media-res-de-cerdo",
    "name": "Media Res de Cerdo",
    "category": "Media res",
    "unit": "Por media res",
    "price": 4349,
    "description": "LLEVALA ENTERA O DEPOSTADA 🛒 ¿CÓMO COMPRAR? Podés llevar nuestros productos por unidad, por peso o en cajas cerradas de aproximadamente 10, 15 o 20 kg, según el...",
    "image": "/images/catalog/media-res-de-cerdo.png"
  },
  {
    "id": "bife-con-lomo",
    "name": "Bife con Lomo",
    "category": "Troceo de carne",
    "unit": "Presentación: Novillo",
    "price": 11499,
    "description": "LLEVALO ENTERO O CORTADO 🛒 ¿CÓMO COMPRAR? Podés llevar nuestros productos por unidad, por peso o en cajas cerradas de aproximadamente 10, 15 o 20 kg, según el...",
    "image": "/images/catalog/bife-con-lomo.jpg"
  },
  {
    "id": "completo-1",
    "name": "Completo",
    "category": "Troceo de carne",
    "unit": "Presentación: Novillo",
    "price": 12499,
    "description": "LLEVALO ENTERO O CORTADO 🛒 ¿CÓMO COMPRAR? Podés llevar nuestros productos por unidad, por peso o en cajas cerradas de aproximadamente 10, 15 o 20 kg, según el...",
    "image": "/images/catalog/completo-1.jpg"
  },
  {
    "id": "delantero",
    "name": "Delantero",
    "category": "Troceo de carne",
    "unit": "Presentación: Novillo",
    "price": 9099,
    "description": "LLEVALO ENTERO O DEPOSTADO 🛒 ¿CÓMO COMPRAR? Podés llevar nuestros productos por unidad, por peso o en cajas cerradas de aproximadamente 10, 15 o 20 kg, según el...",
    "image": "/images/catalog/delantero.jpg"
  },
  {
    "id": "mocho",
    "name": "Mocho",
    "category": "Troceo de carne",
    "unit": "Presentación: Novillo",
    "price": 11499,
    "description": "LLEVALO ENTERO O DEPOSTADO. 🛒 ¿CÓMO COMPRAR? Podés llevar nuestros productos por unidad, por peso o en cajas cerradas de aproximadamente 10, 15 o 20 kg, según el...",
    "image": "/images/catalog/mocho.png"
  },
  {
    "id": "parrilero",
    "name": "Parrillero",
    "category": "Troceo de carne",
    "unit": "Presentación: Novillo",
    "price": 11999,
    "description": "LLEVALO ENTERO O DEPOSTADO. 🛒 ¿CÓMO COMPRAR? Podés llevar nuestros productos por unidad, por peso o en cajas cerradas de aproximadamente 10, 15 o 20 kg, según el...",
    "image": "/images/catalog/parrilero.jpg"
  },
  {
    "id": "pecho",
    "name": "Pecho",
    "category": "Troceo de carne",
    "unit": "Presentación: Novillo",
    "price": 8499,
    "description": "LLEVALO ENTERO O DEPOSTADO, 🛒 ¿CÓMO COMPRAR? Podés llevar nuestros productos por unidad, por peso o en cajas cerradas de aproximadamente 10, 15 o 20 kg, según el...",
    "image": "/images/catalog/pecho.jpg"
  },
  {
    "id": "pistola",
    "name": "Pistola",
    "category": "Troceo de carne",
    "unit": "Presentación: Novillo",
    "price": 11099,
    "description": "LLEVALA ENTERA O DEPOSTADA. 🛒 ¿CÓMO COMPRAR? Podés llevar nuestros productos por unidad, por peso o en cajas cerradas de aproximadamente 10, 15 o 20 kg, según el...",
    "image": "/images/catalog/pistola.png"
  },
  {
    "id": "plancha-de-asado",
    "name": "Plancha de Asado",
    "category": "Troceo de carne",
    "unit": "Presentación: Fp62",
    "price": 13990,
    "description": "LLEVALA ENTERA, CORTADA Y/O MARCADA 🛒 ¿CÓMO COMPRAR? Podés llevar nuestros productos por unidad, por peso o en cajas cerradas de aproximadamente 10, 15 o 20 kg...",
    "image": "/images/catalog/plancha-de-asado.jpg"
  },
  {
    "id": "bife-ancho",
    "name": "Bife Ancho",
    "category": "Envasados al vacío",
    "unit": "Venta mayorista · Por kilo",
    "price": 29990,
    "description": "Llevalo x unidad o en caja x 20kg. 🛒 ¿CÓMO COMPRAR? Podés llevar nuestros productos por unidad, por peso o en cajas cerradas de aproximadamente 10, 15 o 20 kg...",
    "image": "/images/catalog/bife-ancho.png"
  },
  {
    "id": "bola-de-lomo",
    "name": "Bola de Lomo",
    "category": "Envasados al vacío",
    "unit": "Venta mayorista · Por kilo",
    "price": 15490,
    "description": "Llevalo x unidad o en caja x 20kg. 🛒 ¿CÓMO COMPRAR? Podés llevar nuestros productos por unidad, por peso o en cajas cerradas de aproximadamente 10, 15 o 20 kg...",
    "image": "/images/catalog/bola-de-lomo.jpg"
  },
  {
    "id": "colita-de-cuadril",
    "name": "Colita de Cuadril",
    "category": "Envasados al vacío",
    "unit": "Venta mayorista · Por kilo",
    "price": 22490,
    "description": "Llevalo x unidad o en caja x 20kg. 🛒 ¿CÓMO COMPRAR? Podés llevar nuestros productos por unidad, por peso o en cajas cerradas de aproximadamente 10, 15 o 20 kg...",
    "image": "/images/catalog/colita-de-cuadril.png"
  },
  {
    "id": "cuadrada",
    "name": "Cuadrada",
    "category": "Envasados al vacío",
    "unit": "Venta mayorista · Por kilo",
    "price": 14990,
    "description": "Llevalo x unidad o en caja x 20kg. 🛒 ¿CÓMO COMPRAR? Podés llevar nuestros productos por unidad, por peso o en cajas cerradas de aproximadamente 10, 15 o 20 kg...",
    "image": "/images/catalog/cuadrada.jpg"
  },
  {
    "id": "cuadril-1",
    "name": "Cuadril",
    "category": "Envasados al vacío",
    "unit": "Venta mayorista · Por kilo",
    "price": 18990,
    "description": "Llevalo x unidad o en caja x 20kg. 🛒 ¿CÓMO COMPRAR? Podés llevar nuestros productos por unidad, por peso o en cajas cerradas de aproximadamente 10, 15 o 20 kg...",
    "image": "/images/catalog/cuadril-1.jpg"
  },
  {
    "id": "lomo",
    "name": "Lomo",
    "category": "Envasados al vacío",
    "unit": "Venta mayorista · Por kilo",
    "price": 29990,
    "description": "Llevalo x unidad o en caja x 20kg. 🛒 ¿CÓMO COMPRAR? Podés llevar nuestros productos por unidad, por peso o en cajas cerradas de aproximadamente 10, 15 o 20 kg...",
    "image": "/images/catalog/lomo.png"
  },
  {
    "id": "matambre",
    "name": "Matambre",
    "category": "Envasados al vacío",
    "unit": "Venta mayorista · Por kilo",
    "price": 14490,
    "description": "Llevalo x unidad o en caja x 20kg. 🛒 ¿CÓMO COMPRAR? Podés llevar nuestros productos por unidad, por peso o en cajas cerradas de aproximadamente 10, 15 o 20 kg...",
    "image": "/images/catalog/matambre.jpg"
  },
  {
    "id": "nalga-con-tapa",
    "name": "Nalga Con Tapa",
    "category": "Envasados al vacío",
    "unit": "Venta mayorista · Por kilo",
    "price": 16990,
    "description": "Llevalo x unidad o en caja x 20kg. 🛒 ¿CÓMO COMPRAR? Podés llevar nuestros productos por unidad, por peso o en cajas cerradas de aproximadamente 10, 15 o 20 kg...",
    "image": "/images/catalog/nalga-con-tapa.png"
  },
  {
    "id": "nalga-sin-tapa",
    "name": "Nalga Sin Tapa",
    "category": "Envasados al vacío",
    "unit": "Venta mayorista · Por kilo",
    "price": 18490,
    "description": "Llevalo x unidad o en caja x 20kg. 🛒 ¿CÓMO COMPRAR? Podés llevar nuestros productos por unidad, por peso o en cajas cerradas de aproximadamente 10, 15 o 20 kg...",
    "image": "/images/catalog/nalga-sin-tapa.png"
  },
  {
    "id": "paleta",
    "name": "Paleta",
    "category": "Envasados al vacío",
    "unit": "Venta mayorista · Por kilo",
    "price": 14990,
    "description": "Llevalo x unidad o en caja x 20kg. 🛒 ¿CÓMO COMPRAR? Podés llevar nuestros productos por unidad, por peso o en cajas cerradas de aproximadamente 10, 15 o 20 kg...",
    "image": "/images/catalog/paleta.png"
  },
  {
    "id": "peceto",
    "name": "Peceto",
    "category": "Envasados al vacío",
    "unit": "Venta mayorista · Por kilo",
    "price": 19990,
    "description": "Llevalo x unidad o en caja x 20kg. 🛒 ¿CÓMO COMPRAR? Podés llevar nuestros productos por unidad, por peso o en cajas cerradas de aproximadamente 10, 15 o 20 kg...",
    "image": "/images/catalog/peceto.png"
  },
  {
    "id": "roast-beef",
    "name": "Roast Beef",
    "category": "Envasados al vacío",
    "unit": "Venta mayorista · Por kilo",
    "price": 13990,
    "description": "Llevalo x unidad o en caja x 20kg. 🛒 ¿CÓMO COMPRAR? Podés llevar nuestros productos por unidad, por peso o en cajas cerradas de aproximadamente 10, 15 o 20 kg...",
    "image": "/images/catalog/roast-beef.png"
  },
  {
    "id": "tapa-de-asado",
    "name": "Tapa De Asado",
    "category": "Envasados al vacío",
    "unit": "Venta mayorista · Por kilo",
    "price": 15990,
    "description": "Llevalo x unidad o en caja x 20kg. 🛒 ¿CÓMO COMPRAR? Podés llevar nuestros productos por unidad, por peso o en cajas cerradas de aproximadamente 10, 15 o 20 kg...",
    "image": "/images/catalog/tapa-de-asado.png"
  },
  {
    "id": "vacio",
    "name": "Vacio",
    "category": "Envasados al vacío",
    "unit": "Venta mayorista · Por kilo",
    "price": 16990,
    "description": "Llevalo x unidad o en caja x 20kg. 🛒 ¿CÓMO COMPRAR? Podés llevar nuestros productos por unidad, por peso o en cajas cerradas de aproximadamente 10, 15 o 20 kg...",
    "image": "/images/catalog/vacio.jpg"
  },
  {
    "id": "suprema-iqf-congelada-x12kg",
    "name": "Caja de 12 kg de Supremas IQF Congeladas",
    "category": "Pollo",
    "unit": "Venta mayorista · Por caja",
    "price": 7399,
    "description": "CONTIENE 6 BOLSAS DE 2KG CADA UNA. 🛒 ¿CÓMO COMPRAR? Podés llevar nuestros productos por unidad, por peso o en cajas cerradas de aproximadamente 10, 15 o 20 kg...",
    "image": "/images/catalog/suprema-iqf-congelada-x12kg.jpg"
  },
  {
    "id": "1-4-trasero-de-pollo-congelado-x-caja-de-15kg-aprox",
    "name": "Pata y muslo Congelado",
    "category": "Pollo",
    "unit": "Venta mayorista · Por kilo",
    "price": 3499,
    "description": "Llevalo en bolsas x 5kg o en caja x 15kg. NO VENDEMOS POR MENOS KILOS. 🛒 ¿CÓMO COMPRAR? Podés llevar nuestros productos por unidad, por peso o en cajas cerradas...",
    "image": "/images/catalog/1-4-trasero-de-pollo-congelado-x-caja-de-15kg-aprox.jpg"
  },
  {
    "id": "suprema-bloque-congelado-x20kg",
    "name": "Supremas IQF Congeladas x5kg o x20kg",
    "category": "Pollo",
    "unit": "Venta mayorista · Por kilo",
    "price": 6999,
    "description": "Llevalas x bolsas de 5kg o en caja x 20kg. NO VENDEMOS POR MENOS KILOS. 🛒 ¿CÓMO COMPRAR? Podés llevar nuestros productos por unidad, por peso o en cajas cerradas...",
    "image": "/images/catalog/suprema-bloque-congelado-x20kg.jpg",
    "badge": "Destacado",
    "badgeTone": "red"
  },
  {
    "id": "bife-de-carre-con-hueso",
    "name": "Bife de carré con hueso",
    "category": "Cerdo",
    "unit": "Venta mayorista · Por kilo",
    "price": 8200,
    "description": "LLEVALO EN BOLSAS DE 2 A 5KG 🛒 ¿CÓMO COMPRAR? Podés llevar nuestros productos por unidad, por peso o en cajas cerradas de aproximadamente 10, 15 o 20 kg, según...",
    "image": "/images/catalog/bife-de-carre-con-hueso.jpg"
  },
  {
    "id": "bondiola-congelada-x-caja-de-20kg-aprox",
    "name": "Bondiola Congelada",
    "category": "Cerdo",
    "unit": "Venta mayorista · Por kilo",
    "price": 7999,
    "description": "Llevala x unidad 🛒 ¿CÓMO COMPRAR? Podés llevar nuestros productos por unidad, por peso o en cajas cerradas de aproximadamente 10, 15 o 20 kg, según el producto...",
    "image": "/images/catalog/bondiola-congelada-x-caja-de-20kg-aprox.jpg"
  },
  {
    "id": "bondiola-congelada-en-caja-x-20kg",
    "name": "Bondiola congelada en caja x 20kg",
    "category": "Cerdo",
    "unit": "Venta mayorista · Por caja",
    "price": 7499,
    "description": "Llevalo en caja x 20kg 🛒 ¿CÓMO COMPRAR? Podés llevar nuestros productos por unidad, por peso o en cajas cerradas de aproximadamente 10, 15 o 20 kg, según el...",
    "image": "/images/catalog/bondiola-congelada-en-caja-x-20kg.jpg",
    "badge": "Más pedido",
    "badgeTone": "green"
  },
  {
    "id": "bondiola-en-rodajas-congelada",
    "name": "Bondiola en rodajas congelada",
    "category": "Cerdo",
    "unit": "Venta mayorista · Por kilo",
    "price": 8799,
    "description": "BOLSA DE 2 A 5KG APROX. 🛒 ¿CÓMO COMPRAR? Podés llevar nuestros productos por unidad, por peso o en cajas cerradas de aproximadamente 10, 15 o 20 kg, según el...",
    "image": "/images/catalog/bondiola-en-rodajas-congelada.jpg",
    "badge": "Calidad premium",
    "badgeTone": "yellow"
  },
  {
    "id": "bondiola-de-cerdo",
    "name": "Bondiola fresca",
    "category": "Cerdo",
    "unit": "Venta mayorista · Por kilo",
    "price": 9399,
    "description": "🛒 ¿CÓMO COMPRAR? Podés llevar nuestros productos por unidad, por peso o en cajas cerradas de aproximadamente 10, 15 o 20 kg, según el producto. 💰 IMPORTANTE...",
    "image": "/images/catalog/bondiola-de-cerdo.jpg"
  },
  {
    "id": "carre-de-cerdo",
    "name": "Carre de Cerdo",
    "category": "Cerdo",
    "unit": "Venta mayorista · Por kilo",
    "price": 7399,
    "description": "🛒 ¿CÓMO COMPRAR? Podés llevar nuestros productos por unidad, por peso o en cajas cerradas de aproximadamente 10, 15 o 20 kg, según el producto. 💰 IMPORTANTE...",
    "image": "/images/catalog/carre-de-cerdo.jpg"
  },
  {
    "id": "chorizo-puro-cerdo",
    "name": "Chorizo puro cerdo",
    "category": "Cerdo",
    "unit": "Venta mayorista · Por kilo",
    "price": 7899,
    "description": "SOLO SE VENDE X GANCHO 🛒 ¿CÓMO COMPRAR? Podés llevar nuestros productos por unidad, por peso o en cajas cerradas de aproximadamente 10, 15 o 20 kg, según el...",
    "image": "/images/catalog/chorizo-puro-cerdo.jpg",
    "badge": "Calidad premium",
    "badgeTone": "yellow"
  },
  {
    "id": "paleta-con-hueso",
    "name": "Paleta de Cerdo",
    "category": "Cerdo",
    "unit": "Venta mayorista · Por kilo",
    "price": 4999,
    "description": "🛒 ¿CÓMO COMPRAR? Podés llevar nuestros productos por unidad, por peso o en cajas cerradas de aproximadamente 10, 15 o 20 kg, según el producto. 💰 IMPORTANTE...",
    "image": "/images/catalog/paleta-con-hueso.jpg"
  },
  {
    "id": "pechito-de-cerdo-1",
    "name": "Pechito de Cerdo",
    "category": "Cerdo",
    "unit": "Venta mayorista · Por kilo",
    "price": 7899,
    "description": "🛒 ¿CÓMO COMPRAR? Podés llevar nuestros productos por unidad, por peso o en cajas cerradas de aproximadamente 10, 15 o 20 kg, según el producto. 💰 IMPORTANTE...",
    "image": "/images/catalog/pechito-de-cerdo-1.jpg"
  },
  {
    "id": "jamon-con-hueso-pernil",
    "name": "Pernil de Cerdo",
    "category": "Cerdo",
    "unit": "Venta mayorista · Por kilo",
    "price": 5499,
    "description": "🛒 ¿CÓMO COMPRAR? Podés llevar nuestros productos por unidad, por peso o en cajas cerradas de aproximadamente 10, 15 o 20 kg, según el producto. 💰 IMPORTANTE...",
    "image": "/images/catalog/jamon-con-hueso-pernil.jpg"
  },
  {
    "id": "gancho-de-morcilla",
    "name": "Gancho de morcilla",
    "category": "Embutidos",
    "unit": "Venta mayorista · Por kilo",
    "price": 4499,
    "description": "SOLO SE VENDE X GANCHO 🛒 ¿CÓMO COMPRAR? Podés llevar nuestros productos por unidad, por peso o en cajas cerradas de aproximadamente 10, 15 o 20 kg, según el...",
    "image": "/images/catalog/gancho-de-morcilla.jpg",
    "badge": "Más pedido",
    "badgeTone": "green"
  },
  {
    "id": "salchicha-parrillera",
    "name": "Salchicha parrillera",
    "category": "Embutidos",
    "unit": "Venta mayorista · Por kilo",
    "price": 11699,
    "description": "SOLO SE VENDE X GANCHO 🛒 ¿CÓMO COMPRAR? Podés llevar nuestros productos por unidad, por peso o en cajas cerradas de aproximadamente 10, 15 o 20 kg, según el...",
    "image": "/images/catalog/salchicha-parrillera.jpg",
    "badge": "Destacado",
    "badgeTone": "red"
  },
  {
    "id": "combo-proteico-x-15kg",
    "name": "Combo proteico x 15kg",
    "category": "Congelados",
    "unit": "Venta mayorista · Por kilo",
    "price": 6600,
    "description": "COMBO PROTEICO $99.000 | 15 KG DE CARNE + 2 MAPLES DE HUEVOS DE REGALO Llevate 15 kg de productos cárnicos congelados + 2 maples de huevos de regalo por $99.000...",
    "image": "/images/catalog/combo-proteico-x-15kg.png",
    "badge": "Más pedido",
    "badgeTone": "green"
  },
  {
    "id": "combo-proteina",
    "name": "Combo proteína",
    "category": "Congelados",
    "unit": "Venta mayorista · Por kilo",
    "price": 6600,
    "description": "Llevate 15 kg de productos cárnicos congelados + 1 maple de huevos de regalo por $99.000. (valor publicado equivale a 1kg del producto) ¿QUÉ INCLUYE EL COMBO?...",
    "image": "/images/catalog/combo-proteina.png"
  }
];

export function formatArs(value: number): string {
  return `$ ${value.toLocaleString("es-AR")}`;
}
