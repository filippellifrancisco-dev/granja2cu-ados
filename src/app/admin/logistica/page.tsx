import { coldRooms, stockAlerts } from "@/data/admin-mock";

export default function AdminLogisticaPage() {
  const totalKg = coldRooms.reduce((acc, c) => acc + c.stockKg, 0);

  return (
    <div className="mx-auto max-w-7xl space-y-6">
      {/* Encabezado resumen */}
      <div className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-[24px] border border-brand-plum/10 bg-white p-5">
          <p className="text-xs font-semibold text-brand-plum/60">
            Stock total en cámaras
          </p>
          <p className="mt-2 text-2xl font-bold text-brand-plum">
            {totalKg.toLocaleString("es-AR")} kg
          </p>
          <p className="mt-1 text-xs text-brand-green">
            4 cámaras activas con telemetría
          </p>
        </div>
        <div className="rounded-[24px] border border-brand-plum/10 bg-white p-5">
          <p className="text-xs font-semibold text-brand-plum/60">
            Cadena de frío refrigerados
          </p>
          <p className="mt-2 text-2xl font-bold text-brand-green">1.1 °C</p>
          <p className="mt-1 text-xs text-brand-plum/60">
            Promedio en cámaras 1, 2 y 3
          </p>
        </div>
        <div className="rounded-[24px] border border-brand-plum/10 bg-white p-5">
          <p className="text-xs font-semibold text-brand-plum/60">
            Cámara Congelados de la Granja
          </p>
          <p className="mt-2 text-2xl font-bold text-[#192A57]">-18.6 °C</p>
          <p className="mt-1 text-xs text-brand-plum/60">
            Ocupación al 91% · Próximo ingreso mañana
          </p>
        </div>
      </div>

      {/* Tarjetas de cámaras frigoríficas */}
      <div className="grid gap-5 md:grid-cols-2">
        {coldRooms.map((room) => (
          <div
            key={room.id}
            className="rounded-[24px] border border-brand-plum/10 bg-white p-6"
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-xs font-semibold text-brand-plum/55">
                  {room.id} · Rango objetivo {room.targetRange}
                </p>
                <h2 className="mt-1 text-lg font-bold text-brand-plum">
                  {room.name}
                </h2>
              </div>
              <span
                className={`rounded-full px-3 py-1 text-xs font-semibold ${
                  room.status === "Óptima"
                    ? "bg-brand-green/12 text-brand-green"
                    : "bg-brand-yellow/40 text-brand-plum"
                }`}
              >
                {room.status}
              </span>
            </div>

            <div className="mt-5 flex items-end justify-between">
              <div>
                <p className="text-xs text-brand-plum/55">Temperatura actual</p>
                <p className="text-3xl font-bold text-brand-plum">
                  {room.tempC} °C
                </p>
              </div>
              <div className="text-right">
                <p className="text-xs text-brand-plum/55">Volumen alojado</p>
                <p className="text-lg font-bold text-brand-green">
                  {room.stockKg.toLocaleString("es-AR")} kg
                </p>
              </div>
            </div>

            <div className="mt-4">
              <div className="flex items-center justify-between text-xs font-semibold text-brand-plum/65">
                <span>Ocupación de cámara</span>
                <span>{room.occupancyPct}%</span>
              </div>
              <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-[#FAF9F5]">
                <div
                  className={`h-full rounded-full ${
                    room.occupancyPct >= 90
                      ? "bg-brand-red"
                      : "bg-brand-green"
                  }`}
                  style={{ width: `${room.occupancyPct}%` }}
                />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Alertas de stock */}
      <div className="rounded-[24px] border border-brand-plum/10 bg-white p-6">
        <h2 className="text-base font-bold text-brand-plum">
          Control de stock y reposición
        </h2>
        <div className="mt-4 divide-y divide-brand-plum/8">
          {stockAlerts.map((item) => (
            <div
              key={item.sku}
              className="flex flex-wrap items-center justify-between gap-3 py-3.5 text-sm"
            >
              <div>
                <p className="font-semibold text-brand-plum">{item.sku}</p>
                <p className="text-xs text-brand-plum/55">
                  Stock actual: {item.stock} · Mínimo sugerido: {item.min}
                </p>
              </div>
              <span
                className={`rounded-full px-3 py-1 text-xs font-semibold ${
                  item.status === "Reponer"
                    ? "bg-brand-red/12 text-brand-red"
                    : item.status === "Bajo"
                      ? "bg-brand-yellow/40 text-brand-plum"
                      : "bg-brand-green/12 text-brand-green"
                }`}
              >
                {item.status}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
