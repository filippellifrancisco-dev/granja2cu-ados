import { fleetTrucks } from "@/data/admin-mock";

export default function AdminFlotaPage() {
  return (
    <div className="mx-auto max-w-7xl space-y-6">
      <div className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-[24px] border border-brand-plum/10 bg-white p-5">
          <p className="text-xs font-semibold text-brand-plum/60">
            Unidades refrigeradas
          </p>
          <p className="mt-2 text-2xl font-bold text-brand-plum">
            {fleetTrucks.length} camiones
          </p>
          <p className="mt-1 text-xs text-brand-green">
            100% con habilitación SENASA vigente
          </p>
        </div>
        <div className="rounded-[24px] border border-brand-plum/10 bg-white p-5">
          <p className="text-xs font-semibold text-brand-plum/60">
            En ruta ahora
          </p>
          <p className="mt-2 text-2xl font-bold text-brand-green">
            {fleetTrucks.filter((t) => t.status === "En reparto").length}{" "}
            unidades
          </p>
          <p className="mt-1 text-xs text-brand-plum/60">
            GPS y control térmico activo
          </p>
        </div>
        <div className="rounded-[24px] border border-brand-plum/10 bg-white p-5">
          <p className="text-xs font-semibold text-brand-plum/60">
            Próximos services
          </p>
          <p className="mt-2 text-2xl font-bold text-brand-red">
            {fleetTrucks.filter((t) => t.status === "Service pronto").length}{" "}
            unidad
          </p>
          <p className="mt-1 text-xs text-brand-plum/60">
            Programación preventiva
          </p>
        </div>
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        {fleetTrucks.map((truck) => (
          <div
            key={truck.id}
            className="rounded-[24px] border border-brand-plum/10 bg-white p-6"
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-xs font-semibold text-brand-plum/55">
                  {truck.id} · Patente {truck.plate}
                </p>
                <h2 className="mt-1 text-lg font-bold text-brand-plum">
                  {truck.model}
                </h2>
                <p className="text-xs font-medium text-brand-green">
                  Chofer: {truck.driver}
                </p>
              </div>
              <span
                className={`rounded-full px-3 py-1 text-xs font-semibold ${
                  truck.status === "En reparto"
                    ? "bg-brand-green/15 text-brand-green"
                    : truck.status === "Service pronto"
                      ? "bg-brand-yellow/40 text-brand-plum"
                      : "bg-brand-plum/10 text-brand-plum/75"
                }`}
              >
                {truck.status}
              </span>
            </div>

            <div className="mt-5 grid grid-cols-2 gap-3 rounded-2xl bg-[#FAF9F5] p-4 text-xs">
              <div>
                <p className="text-brand-plum/55">Equipo de frío</p>
                <p className="mt-0.5 font-bold text-brand-plum">
                  {truck.coolingUnit}
                </p>
              </div>
              <div>
                <p className="text-brand-plum/55">Odómetro</p>
                <p className="mt-0.5 font-bold text-brand-plum">
                  {truck.km.toLocaleString("es-AR")} km
                </p>
              </div>
              <div>
                <p className="text-brand-plum/55">Habilitación SENASA</p>
                <p className="mt-0.5 font-semibold text-brand-green">
                  Vence {truck.senasaExpiry}
                </p>
              </div>
              <div>
                <p className="text-brand-plum/55">VTV</p>
                <p className="mt-0.5 font-semibold text-brand-plum">
                  Vence {truck.vtvExpiry}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
