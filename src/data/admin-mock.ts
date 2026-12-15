export type OrderStatus =
  | "Pendiente"
  | "En cámara"
  | "En reparto"
  | "Entregado";

export interface AdminOrder {
  id: string;
  client: string;
  clientType: "Carnicería" | "Supermercado" | "Gastronomía";
  zone: string;
  itemsSummary: string;
  weightKg: number;
  total: number;
  status: OrderStatus;
  payment: "Cuenta corriente" | "Transferencia" | "Efectivo";
  createdAt: string;
}

export interface ColdRoom {
  id: string;
  name: string;
  tempC: number;
  targetRange: string;
  occupancyPct: number;
  status: "Óptima" | "Atención";
  stockKg: number;
}

export interface Shipment {
  id: string;
  orderId: string;
  client: string;
  zone: string;
  truck: string;
  driver: string;
  eta: string;
  tempBoxC: number;
  status: "En camino" | "Cargando" | "Entregado" | "Demorado";
}

export interface DeliveryRoute {
  id: string;
  name: string;
  zones: string;
  days: string;
  truck: string;
  driver: string;
  stops: {
    client: string;
    locality: string;
    weightKg: number;
    timeWindow: string;
    done: boolean;
  }[];
  loadPct: number;
  distanceKm: number;
}

export interface Invoice {
  id: string;
  type: "Factura A" | "Factura B" | "Remito R";
  client: string;
  cuit: string;
  date: string;
  dueDate: string;
  amount: number;
  status: "Pagada" | "Pendiente" | "Vencida";
}

export interface CattleLot {
  id: string;
  producer: string;
  origin: string;
  category: string;
  heads: number;
  avgWeightKg: number;
  yieldPct: number;
  dte: string;
  status: "En faena" | "Romaneo listo" | "Liquidado";
}

export const adminKpis = [
  {
    label: "Facturación del mes",
    value: "$ 48.650.000",
    delta: "+14,2% vs. mes anterior",
    tone: "green" as const,
  },
  {
    label: "Pedidos activos hoy",
    value: "34",
    delta: "12 en reparto · 9 en cámara",
    tone: "green" as const,
  },
  {
    label: "Kilos despachados hoy",
    value: "6.420 kg",
    delta: "86% capacidad de flota",
    tone: "yellow" as const,
  },
  {
    label: "Cobranzas pendientes",
    value: "$ 4.180.000",
    delta: "3 facturas próximas a vencer",
    tone: "red" as const,
  },
];

export const weeklySalesSeries = [
  { day: "Lun", amountM: 6.4 },
  { day: "Mar", amountM: 8.1 },
  { day: "Mié", amountM: 7.3 },
  { day: "Jue", amountM: 9.2 },
  { day: "Vie", amountM: 11.4 },
  { day: "Sáb", amountM: 6.2 },
];

export const categoryMix = [
  { label: "Media res y troceo", pct: 42, color: "bg-brand-green" },
  { label: "Envasados al vacío", pct: 26, color: "bg-brand-yellow" },
  { label: "Cerdo y embutidos", pct: 18, color: "bg-brand-red" },
  { label: "Congelados de la Granja", pct: 14, color: "bg-[#298AC2]" },
];

export const initialOrders: AdminOrder[] = [
  {
    id: "PED-4821",
    client: "Carnicería Don Julio",
    clientType: "Carnicería",
    zone: "Moreno",
    itemsSummary: "3 medias res novillito · 2 cajas vacío",
    weightKg: 345,
    total: 2480000,
    status: "En reparto",
    payment: "Cuenta corriente",
    createdAt: "Hoy, 06:40",
  },
  {
    id: "PED-4820",
    client: "Supermercados Oeste",
    clientType: "Supermercado",
    zone: "La Matanza",
    itemsSummary: "4 cuartos traseros · 6 cajas congelados · cerdo",
    weightKg: 510,
    total: 3920000,
    status: "En cámara",
    payment: "Transferencia",
    createdAt: "Hoy, 07:15",
  },
  {
    id: "PED-4819",
    client: "Parrilla El Aljibe",
    clientType: "Gastronomía",
    zone: "Pilar",
    itemsSummary: "Asado banderita · entraña · chorizo mezcla x 30 kg",
    weightKg: 140,
    total: 1290000,
    status: "Pendiente",
    payment: "Transferencia",
    createdAt: "Hoy, 08:05",
  },
  {
    id: "PED-4818",
    client: "Mercado San Miguel",
    clientType: "Supermercado",
    zone: "San Miguel",
    itemsSummary: "2 medias res · 5 cajas supremas IQF · bondiola",
    weightKg: 390,
    total: 2860000,
    status: "Entregado",
    payment: "Cuenta corriente",
    createdAt: "Hoy, 06:10",
  },
  {
    id: "PED-4817",
    client: "La Estancia Parrilla",
    clientType: "Gastronomía",
    zone: "Luján",
    itemsSummary: "Bife ancho al vacío · colita de cuadril · morcillas",
    weightKg: 115,
    total: 1140000,
    status: "En reparto",
    payment: "Efectivo",
    createdAt: "Hoy, 07:50",
  },
  {
    id: "PED-4816",
    client: "Carnes La Victoria",
    clientType: "Carnicería",
    zone: "Caseros",
    itemsSummary: "3 medias res vaquillona · 40 kg pechito de cerdo",
    weightKg: 320,
    total: 2310000,
    status: "En cámara",
    payment: "Cuenta corriente",
    createdAt: "Hoy, 08:30",
  },
  {
    id: "PED-4815",
    client: "Autoservicio Del Norte",
    clientType: "Supermercado",
    zone: "Zona Norte",
    itemsSummary: "Envasados al vacío surtidos · Congelados de la Granja",
    weightKg: 260,
    total: 2150000,
    status: "Entregado",
    payment: "Transferencia",
    createdAt: "Ayer, 14:20",
  },
];

export const coldRooms: ColdRoom[] = [
  {
    id: "CAM-01",
    name: "Cámara 1 · Media Res Vacuna",
    tempC: 0.8,
    targetRange: "0 °C a 2 °C",
    occupancyPct: 82,
    status: "Óptima",
    stockKg: 14800,
  },
  {
    id: "CAM-02",
    name: "Cámara 2 · Troceo y Cortes",
    tempC: 1.4,
    targetRange: "0 °C a 2 °C",
    occupancyPct: 74,
    status: "Óptima",
    stockKg: 8950,
  },
  {
    id: "CAM-03",
    name: "Cámara 3 · Envasados al Vacío",
    tempC: 1.1,
    targetRange: "0 °C a 2 °C",
    occupancyPct: 68,
    status: "Óptima",
    stockKg: 6420,
  },
  {
    id: "CAM-04",
    name: "Cámara 4 · Congelados de la Granja",
    tempC: -18.6,
    targetRange: "-18 °C a -20 °C",
    occupancyPct: 91,
    status: "Atención",
    stockKg: 11200,
  },
];

export const stockAlerts = [
  {
    sku: "Entraña al vacío (caja x 12 kg)",
    stock: "6 cajas",
    min: "15 cajas",
    status: "Reponer",
  },
  {
    sku: "Supremas IQF Congelados de la Granja",
    stock: "18 cajas",
    min: "25 cajas",
    status: "Bajo",
  },
  {
    sku: "Chorizo mezcla especial (caja x 10 kg)",
    stock: "42 cajas",
    min: "20 cajas",
    status: "OK",
  },
  {
    sku: "Media res novillito especial",
    stock: "94 medias",
    min: "60 medias",
    status: "OK",
  },
];

export const activeShipments: Shipment[] = [
  {
    id: "ENV-904",
    orderId: "PED-4821",
    client: "Carnicería Don Julio",
    zone: "Moreno",
    truck: "FOTON Aumark #01",
    driver: "Martín Pereyra",
    eta: "10:25 hs",
    tempBoxC: 1.2,
    status: "En camino",
  },
  {
    id: "ENV-903",
    orderId: "PED-4817",
    client: "La Estancia Parrilla",
    zone: "Luján",
    truck: "FOTON Aumark #02",
    driver: "Diego Ferreyra",
    eta: "11:10 hs",
    tempBoxC: 0.9,
    status: "En camino",
  },
  {
    id: "ENV-902",
    orderId: "PED-4820",
    client: "Supermercados Oeste",
    zone: "La Matanza",
    truck: "FOTON Aumark #04",
    driver: "Lucas Benítez",
    eta: "Salida 10:45 hs",
    tempBoxC: 1.5,
    status: "Cargando",
  },
  {
    id: "ENV-901",
    orderId: "PED-4818",
    client: "Mercado San Miguel",
    zone: "San Miguel",
    truck: "FOTON Aumark #03",
    driver: "Claudio Romero",
    eta: "09:18 hs",
    tempBoxC: 1.0,
    status: "Entregado",
  },
  {
    id: "ENV-900",
    orderId: "PED-4815",
    client: "Autoservicio Del Norte",
    zone: "Zona Norte",
    truck: "FOTON Aumark #05",
    driver: "Hernán Sosa",
    eta: "08:52 hs",
    tempBoxC: -17.9,
    status: "Entregado",
  },
];

export const deliveryRoutes: DeliveryRoute[] = [
  {
    id: "RUT-01",
    name: "Corredor Oeste Diario",
    zones: "La Matanza, Moreno y Merlo",
    days: "Lunes a sábados",
    truck: "FOTON Aumark #01",
    driver: "Martín Pereyra",
    loadPct: 88,
    distanceKm: 64,
    stops: [
      {
        client: "Sucursal Moreno (Carga base)",
        locality: "Moreno",
        weightKg: 0,
        timeWindow: "06:30 hs",
        done: true,
      },
      {
        client: "Carnicería Don Julio",
        locality: "Moreno",
        weightKg: 345,
        timeWindow: "08:15 hs",
        done: true,
      },
      {
        client: "Autoservicio San Antonio",
        locality: "Merlo",
        weightKg: 280,
        timeWindow: "09:30 hs",
        done: false,
      },
      {
        client: "Supermercados Oeste",
        locality: "La Matanza",
        weightKg: 510,
        timeWindow: "11:00 hs",
        done: false,
      },
    ],
  },
  {
    id: "RUT-02",
    name: "Corredor Norte y San Miguel",
    zones: "San Miguel, Caseros y Zona Norte",
    days: "Martes, jueves y viernes",
    truck: "FOTON Aumark #03",
    driver: "Claudio Romero",
    loadPct: 79,
    distanceKm: 82,
    stops: [
      {
        client: "Carnes La Victoria",
        locality: "Caseros",
        weightKg: 320,
        timeWindow: "07:45 hs",
        done: true,
      },
      {
        client: "Mercado San Miguel",
        locality: "San Miguel",
        weightKg: 390,
        timeWindow: "09:15 hs",
        done: true,
      },
      {
        client: "Autoservicio Del Norte",
        locality: "Vicente López",
        weightKg: 260,
        timeWindow: "11:20 hs",
        done: false,
      },
    ],
  },
  {
    id: "RUT-03",
    name: "Ruta Pilar y Luján",
    zones: "Pilar y Luján",
    days: "Lunes, miércoles y viernes",
    truck: "FOTON Aumark #02",
    driver: "Diego Ferreyra",
    loadPct: 72,
    distanceKm: 112,
    stops: [
      {
        client: "Parrilla El Aljibe",
        locality: "Pilar",
        weightKg: 140,
        timeWindow: "08:40 hs",
        done: true,
      },
      {
        client: "Frigorífico Boutique Pilar",
        locality: "Pilar",
        weightKg: 295,
        timeWindow: "10:00 hs",
        done: false,
      },
      {
        client: "La Estancia Parrilla",
        locality: "Luján",
        weightKg: 115,
        timeWindow: "11:45 hs",
        done: false,
      },
    ],
  },
];

export const invoicesData: Invoice[] = [
  {
    id: "FA-0004-00018942",
    type: "Factura A",
    client: "Supermercados Oeste S.A.",
    cuit: "30-71428910-4",
    date: "15/12/2026",
    dueDate: "22/12/2026",
    amount: 3920000,
    status: "Pendiente",
  },
  {
    id: "FA-0004-00018941",
    type: "Factura A",
    client: "Carnicería Don Julio",
    cuit: "20-28451209-7",
    date: "15/12/2026",
    dueDate: "15/12/2026",
    amount: 2480000,
    status: "Pagada",
  },
  {
    id: "FA-0004-00018938",
    type: "Factura A",
    client: "Mercado San Miguel S.R.L.",
    cuit: "30-69882144-9",
    date: "14/12/2026",
    dueDate: "21/12/2026",
    amount: 2860000,
    status: "Pagada",
  },
  {
    id: "FA-0004-00018931",
    type: "Factura A",
    client: "Parrilla El Aljibe",
    cuit: "30-71604421-2",
    date: "12/12/2026",
    dueDate: "19/12/2026",
    amount: 1290000,
    status: "Pendiente",
  },
  {
    id: "REM-0002-00006410",
    type: "Remito R",
    client: "Carnes La Victoria",
    cuit: "27-30118945-3",
    date: "11/12/2026",
    dueDate: "14/12/2026",
    amount: 2310000,
    status: "Vencida",
  },
  {
    id: "FA-0004-00018924",
    type: "Factura A",
    client: "Autoservicio Del Norte",
    cuit: "30-70941288-1",
    date: "10/12/2026",
    dueDate: "17/12/2026",
    amount: 2150000,
    status: "Pagada",
  },
];

export const cattleLots: CattleLot[] = [
  {
    id: "TRP-2026-412",
    producer: "Estancia San Pedro",
    origin: "Chivilcoy, Bs. As.",
    category: "Novillito consumo",
    heads: 42,
    avgWeightKg: 438,
    yieldPct: 58.4,
    dte: "DT-e 0841923",
    status: "Romaneo listo",
  },
  {
    id: "TRP-2026-411",
    producer: "Agropecuaria El Ombú",
    origin: "Bragado, Bs. As.",
    category: "Vaquillona especial",
    heads: 36,
    avgWeightKg: 392,
    yieldPct: 57.9,
    dte: "DT-e 0841880",
    status: "En faena",
  },
  {
    id: "TRP-2026-409",
    producer: "Los Cardales Ganadera",
    origin: "9 de Julio, Bs. As.",
    category: "Novillo pesado",
    heads: 50,
    avgWeightKg: 486,
    yieldPct: 59.1,
    dte: "DT-e 0841745",
    status: "Liquidado",
  },
  {
    id: "TRP-2026-408",
    producer: "La Aurora del Oeste",
    origin: "Suipacha, Bs. As.",
    category: "Terneros",
    heads: 30,
    avgWeightKg: 342,
    yieldPct: 56.8,
    dte: "DT-e 0841699",
    status: "Liquidado",
  },
];

export interface ClientOrderRecord {
  id: string;
  invoiceId: string;
  date: string;
  summary: string;
  weightKg: number;
  total: number;
  status: "Pagada" | "Pendiente" | "En reparto";
}

export interface ClientCallNote {
  id: string;
  date: string;
  agent: string;
  outcome: "Confirmó pedido" | "Consulta de precios" | "Gestión de cobro" | "Observación";
  note: string;
}

export interface ClientWhatsappMessage {
  id: string;
  date: string;
  direction: "enviado" | "recibido";
  text: string;
}

export interface AdminClient {
  id: string;
  name: string;
  cuit: string;
  contactName: string;
  address: string;
  deliveryDays: string;
  type: "Carnicería" | "Supermercado" | "Gastronomía";
  zone: string;
  priceList: "Mayorista A" | "Gastronomía" | "Distribuidor";
  creditLimit: number;
  currentDebt: number;
  monthlyVolumeKg: number;
  phone: string;
  status: "Al día" | "Saldo pendiente" | "Límite cerca";
  favoriteCuts: string[];
  orders: ClientOrderRecord[];
  calls: ClientCallNote[];
  messages: ClientWhatsappMessage[];
}

export interface AdminBranch {
  id: string;
  name: string;
  address: string;
  manager: string;
  cashRegisterOpen: boolean;
  todaySales: number;
  pendingPickups: number;
  stockStatus: "Óptimo" | "Reponer vacío";
}

export interface FleetTruck {
  id: string;
  model: string;
  plate: string;
  driver: string;
  km: number;
  coolingUnit: string;
  senasaExpiry: string;
  vtvExpiry: string;
  status: "Operativo" | "En reparto" | "Service pronto";
}

export const adminClients: AdminClient[] = [
  {
    id: "CLI-104",
    name: "Supermercados Oeste S.A.",
    cuit: "30-71428910-4",
    contactName: "Marcelo Gómez (Jefe de compras)",
    address: "Av. Brig. Gral. Juan M. de Rosas 4820, La Matanza",
    deliveryDays: "Lunes a sábados",
    type: "Supermercado",
    zone: "La Matanza",
    priceList: "Distribuidor",
    creditLimit: 8500000,
    currentDebt: 3920000,
    monthlyVolumeKg: 4250,
    phone: "+54 11 4458-9012",
    status: "Saldo pendiente",
    favoriteCuts: [
      "Cuarto trasero novillito",
      "Supremas IQF Congelados de la Granja",
      "Bondiola de cerdo",
      "Chorizo mezcla x 10 kg",
    ],
    orders: [
      {
        id: "PED-4820",
        invoiceId: "FA-0004-00018942",
        date: "15/12/2026",
        summary: "4 cuartos traseros · 6 cajas congelados · cerdo",
        weightKg: 510,
        total: 3920000,
        status: "Pendiente",
      },
      {
        id: "PED-4794",
        invoiceId: "FA-0004-00018890",
        date: "11/12/2026",
        summary: "5 medias res novillito · 4 cajas vacío surtido",
        weightKg: 620,
        total: 4380000,
        status: "Pagada",
      },
      {
        id: "PED-4761",
        invoiceId: "FA-0004-00018821",
        date: "07/12/2026",
        summary: "Congelados de la Granja surtido · 3 medias res",
        weightKg: 490,
        total: 3610000,
        status: "Pagada",
      },
    ],
    calls: [
      {
        id: "CAL-1",
        date: "15/12/2026 · 07:10",
        agent: "Comercial Moreno",
        outcome: "Confirmó pedido",
        note: "Pidió reforzar stock de congelados para el fin de semana y entrega antes de las 11 hs.",
      },
      {
        id: "CAL-2",
        date: "12/12/2026 · 10:35",
        agent: "Administración",
        outcome: "Gestión de cobro",
        note: "Confirmaron transferencia de factura FA-18890 para el viernes por la mañana.",
      },
    ],
    messages: [
      {
        id: "MSG-1",
        date: "Hoy · 07:05",
        direction: "recibido",
        text: "Buen día, sumamos 6 cajas de supremas IQF al pedido de hoy por favor.",
      },
      {
        id: "MSG-2",
        date: "Hoy · 07:12",
        direction: "enviado",
        text: "Perfecto Marcelo, ya lo cargamos en cámara para el camión FOTON #04.",
      },
    ],
  },
  {
    id: "CLI-108",
    name: "Carnicería Don Julio",
    cuit: "20-28451209-7",
    contactName: "Julio Benítez (Titular)",
    address: "Av. Libertador 1240, Moreno",
    deliveryDays: "Lunes a sábados",
    type: "Carnicería",
    zone: "Moreno",
    priceList: "Mayorista A",
    creditLimit: 4000000,
    currentDebt: 620000,
    monthlyVolumeKg: 2680,
    phone: "+54 11 5521-3304",
    status: "Al día",
    favoriteCuts: [
      "Media res novillito especial",
      "Vacío al vacío",
      "Asado banderita",
    ],
    orders: [
      {
        id: "PED-4821",
        invoiceId: "FA-0004-00018941",
        date: "15/12/2026",
        summary: "3 medias res novillito · 2 cajas vacío",
        weightKg: 345,
        total: 2480000,
        status: "En reparto",
      },
      {
        id: "PED-4788",
        invoiceId: "FA-0004-00018874",
        date: "10/12/2026",
        summary: "3 medias res vaquillona · 20 kg chorizo mezcla",
        weightKg: 330,
        total: 2290000,
        status: "Pagada",
      },
    ],
    calls: [
      {
        id: "CAL-3",
        date: "15/12/2026 · 06:35",
        agent: "Comercial Moreno",
        outcome: "Confirmó pedido",
        note: "Prefiere novillito parejo de 110-115 kg la media.",
      },
    ],
    messages: [
      {
        id: "MSG-3",
        date: "Hoy · 06:30",
        direction: "recibido",
        text: "Hola equipo, mandame 3 medias buenas y 2 cajas de vacío como siempre.",
      },
      {
        id: "MSG-4",
        date: "Hoy · 06:42",
        direction: "enviado",
        text: "Recibido Julio, sale en primer turno con Martín en el FOTON #01.",
      },
    ],
  },
  {
    id: "CLI-112",
    name: "Parrilla El Aljibe",
    cuit: "30-71604421-2",
    contactName: "Sebastián Quiroga (Chef / Compras)",
    address: "Colectora Panamericana Km 49,5, Pilar",
    deliveryDays: "Lunes, miércoles y viernes",
    type: "Gastronomía",
    zone: "Pilar",
    priceList: "Gastronomía",
    creditLimit: 3200000,
    currentDebt: 1290000,
    monthlyVolumeKg: 1180,
    phone: "+54 11 6190-7742",
    status: "Saldo pendiente",
    favoriteCuts: [
      "Asado banderita",
      "Entraña al vacío",
      "Ojo de bife / Tomahawk",
      "Chorizo y morcilla bombón",
    ],
    orders: [
      {
        id: "PED-4819",
        invoiceId: "FA-0004-00018931",
        date: "15/12/2026",
        summary: "Asado banderita · entraña · chorizo mezcla x 30 kg",
        weightKg: 140,
        total: 1290000,
        status: "Pendiente",
      },
      {
        id: "PED-4772",
        invoiceId: "FA-0004-00018840",
        date: "09/12/2026",
        summary: "Bife ancho al vacío · entraña · vacío premium",
        weightKg: 165,
        total: 1520000,
        status: "Pagada",
      },
    ],
    calls: [
      {
        id: "CAL-4",
        date: "14/12/2026 · 13:20",
        agent: "Comercial Pilar",
        outcome: "Consulta de precios",
        note: "Consultó disponibilidad de Tomahawk para menú especial de fiestas.",
      },
    ],
    messages: [
      {
        id: "MSG-5",
        date: "Ayer · 14:15",
        direction: "enviado",
        text: "Hola Sebastián, te pasamos la lista actualizada de cortes al vacío para esta semana.",
      },
    ],
  },
  {
    id: "CLI-115",
    name: "Mercado San Miguel S.R.L.",
    cuit: "30-69882144-9",
    contactName: "Andrea Paredes (Administración)",
    address: "Av. Pte. Perón 1650, San Miguel",
    deliveryDays: "Martes, jueves y viernes",
    type: "Supermercado",
    zone: "San Miguel",
    priceList: "Distribuidor",
    creditLimit: 6500000,
    currentDebt: 0,
    monthlyVolumeKg: 3540,
    phone: "+54 11 4664-1190",
    status: "Al día",
    favoriteCuts: [
      "Media res novillito",
      "Supremas IQF Congelados de la Granja",
      "Pechito de cerdo",
    ],
    orders: [
      {
        id: "PED-4818",
        invoiceId: "FA-0004-00018938",
        date: "14/12/2026",
        summary: "2 medias res · 5 cajas supremas IQF · bondiola",
        weightKg: 390,
        total: 2860000,
        status: "Pagada",
      },
    ],
    calls: [
      {
        id: "CAL-5",
        date: "14/12/2026 · 09:40",
        agent: "Logística",
        outcome: "Observación",
        note: "Entrega recibida en horario y transferencia acreditada en el día.",
      },
    ],
    messages: [
      {
        id: "MSG-6",
        date: "14/12 · 09:50",
        direction: "recibido",
        text: "Ya enviamos el comprobante de transferencia de la factura 18938. ¡Gracias!",
      },
    ],
  },
  {
    id: "CLI-119",
    name: "Carnes La Victoria",
    cuit: "27-30118945-3",
    contactName: "Victoria Ferreyra (Titular)",
    address: "Av. San Martín 2890, Caseros",
    deliveryDays: "Martes, jueves y sábados",
    type: "Carnicería",
    zone: "Caseros",
    priceList: "Mayorista A",
    creditLimit: 3000000,
    currentDebt: 2740000,
    monthlyVolumeKg: 2120,
    phone: "+54 11 4750-8831",
    status: "Límite cerca",
    favoriteCuts: [
      "Media res vaquillona",
      "Pechito de cerdo",
      "Bola de lomo al vacío",
    ],
    orders: [
      {
        id: "PED-4816",
        invoiceId: "REM-0002-00006410",
        date: "15/12/2026",
        summary: "3 medias res vaquillona · 40 kg pechito de cerdo",
        weightKg: 320,
        total: 2310000,
        status: "Pendiente",
      },
    ],
    calls: [
      {
        id: "CAL-6",
        date: "14/12/2026 · 11:15",
        agent: "Administración",
        outcome: "Gestión de cobro",
        note: "Cuenta cerca del tope de crédito. Acordamos pago parcial contra entrega del martes.",
      },
    ],
    messages: [
      {
        id: "MSG-7",
        date: "Ayer · 11:30",
        direction: "enviado",
        text: "Hola Victoria, te compartimos el resumen de cuenta corriente actualizado.",
      },
    ],
  },
  {
    id: "CLI-124",
    name: "La Estancia Parrilla",
    cuit: "30-70941288-1",
    contactName: "Federico Luján (Encargado)",
    address: "Mitre 740, Luján",
    deliveryDays: "Martes y viernes",
    type: "Gastronomía",
    zone: "Luján",
    priceList: "Gastronomía",
    creditLimit: 2500000,
    currentDebt: 480000,
    monthlyVolumeKg: 940,
    phone: "+54 2323 42-8190",
    status: "Al día",
    favoriteCuts: [
      "Bife ancho al vacío",
      "Colita de cuadril",
      "Morcillas y chorizos",
    ],
    orders: [
      {
        id: "PED-4817",
        invoiceId: "FA-0004-00018935",
        date: "15/12/2026",
        summary: "Bife ancho al vacío · colita de cuadril · morcillas",
        weightKg: 115,
        total: 1140000,
        status: "En reparto",
      },
    ],
    calls: [
      {
        id: "CAL-7",
        date: "15/12/2026 · 07:45",
        agent: "Comercial Oeste",
        outcome: "Confirmó pedido",
        note: "Recibe el camión FOTON #02 antes del mediodía.",
      },
    ],
    messages: [
      {
        id: "MSG-8",
        date: "Hoy · 08:10",
        direction: "enviado",
        text: "Federico, el pedido PED-4817 ya salió hacia Luján. Estimado 11:10 hs.",
      },
    ],
  },
];

export const adminBranches: AdminBranch[] = [
  {
    id: "SUC-01",
    name: "Ituzaingó",
    address: "Av. Ratti 2145, Ituzaingó",
    manager: "Gustavo Morales",
    cashRegisterOpen: true,
    todaySales: 2940000,
    pendingPickups: 6,
    stockStatus: "Óptimo",
  },
  {
    id: "SUC-02",
    name: "Moreno",
    address: "Av. Gaona 4181, Moreno",
    manager: "Roberto Díaz",
    cashRegisterOpen: true,
    todaySales: 4820000,
    pendingPickups: 11,
    stockStatus: "Óptimo",
  },
  {
    id: "SUC-03",
    name: "Loma Hermosa",
    address: "Av. Márquez 1420, Loma Hermosa",
    manager: "Silvina Castro",
    cashRegisterOpen: true,
    todaySales: 2150000,
    pendingPickups: 4,
    stockStatus: "Reponer vacío",
  },
  {
    id: "SUC-04",
    name: "Laferrere",
    address: "Av. Luro 5890, Gregorio de Laferrere",
    manager: "Darío Méndez",
    cashRegisterOpen: true,
    todaySales: 3180000,
    pendingPickups: 7,
    stockStatus: "Óptimo",
  },
  {
    id: "SUC-05",
    name: "San Justo",
    address: "Av. Brig. Gral. Juan M. de Rosas 3410, San Justo",
    manager: "Paola Herrera",
    cashRegisterOpen: true,
    todaySales: 2760000,
    pendingPickups: 5,
    stockStatus: "Óptimo",
  },
];

export const fleetTrucks: FleetTruck[] = [
  {
    id: "UNI-01",
    model: "FOTON Aumark S1 614",
    plate: "AG 412 KM",
    driver: "Martín Pereyra",
    km: 48210,
    coolingUnit: "Thermo King V-300 (0 °C)",
    senasaExpiry: "18/08/2027",
    vtvExpiry: "10/06/2027",
    status: "En reparto",
  },
  {
    id: "UNI-02",
    model: "FOTON Aumark S1 614",
    plate: "AG 415 RT",
    driver: "Diego Ferreyra",
    km: 52940,
    coolingUnit: "Thermo King V-300 (0 °C)",
    senasaExpiry: "18/08/2027",
    vtvExpiry: "24/05/2027",
    status: "En reparto",
  },
  {
    id: "UNI-03",
    model: "FOTON Aumark S3 916",
    plate: "AF 891 LP",
    driver: "Claudio Romero",
    km: 89400,
    coolingUnit: "Carrier Xarios 500 (-20 °C)",
    senasaExpiry: "12/02/2027",
    vtvExpiry: "03/01/2027",
    status: "Service pronto",
  },
  {
    id: "UNI-04",
    model: "FOTON Aumark S1 614",
    plate: "AG 620 BN",
    driver: "Lucas Benítez",
    km: 31150,
    coolingUnit: "Thermo King V-300 (0 °C)",
    senasaExpiry: "30/11/2027",
    vtvExpiry: "15/09/2027",
    status: "Operativo",
  },
  {
    id: "UNI-05",
    model: "FOTON Aumark S3 916",
    plate: "AG 704 VX",
    driver: "Hernán Sosa",
    km: 24800,
    coolingUnit: "Carrier Xarios 500 (-20 °C)",
    senasaExpiry: "14/12/2027",
    vtvExpiry: "20/10/2027",
    status: "Operativo",
  },
];

export const zoneVolumeReport = [
  { zone: "La Matanza", kg: 14800, marginPct: 24.5 },
  { zone: "Moreno", kg: 12950, marginPct: 26.2 },
  { zone: "San Miguel", kg: 9420, marginPct: 25.1 },
  { zone: "Pilar", kg: 8650, marginPct: 28.4 },
  { zone: "Merlo", kg: 7900, marginPct: 23.8 },
  { zone: "Zona Norte", kg: 7340, marginPct: 29.0 },
  { zone: "Caseros", kg: 6280, marginPct: 24.9 },
  { zone: "Luján", kg: 5410, marginPct: 26.7 },
];

