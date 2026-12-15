"use client";

import { useState } from "react";
import { activeShipments, type Shipment } from "@/data/admin-mock";

const shipmentStatuses: ("Todos" | Shipment["status"])[] = [
  "Todos",
  "En camino",
  "Cargando",
  "Entregado",
];

const badgeClass: Record<Shipment["status"], string> = {
  "En camino": "bg-brand-green/15 text-brand-green",
  Cargando: "bg-brand-yellow/40 text-brand-plum",
  Entregado: "bg-brand-plum/10 text-brand-plum/75",
  Demorado: "bg-brand-red/15 text-brand-red",
};

export default function AdminEnviosPage() {
  const [filter, setFilter] = useState<"Todos" | Shipment["status"]>("Todos");

  const visible =
    filter === "Todos"
      ? activeShipments
      : activeShipments.filter((s) => s.status === filter);

  return (
    <div className="mx-auto max-w-7xl space-y-6">
      {/* Filtros */}
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-[24px] border border-brand-plum/10 bg-white p-5">
        <div className="flex flex-wrap gap-2">
          {shipmentStatuses.map((st) => (
            <button
              key={st}
              type="button"
              onClick={() => setFilter(st)}
              className={`h-9 cursor-pointer rounded-full px-4 text-xs font-semibold transition-colors ${
                filter === st
                  ? "bg-brand-green text-white"
                  : "border border-brand-plum/12 bg-[#FAF9F5] text-brand-plum/80 hover:border-brand-green/50 hover:text-brand-green"
              }`}
            >
              {st}
            </button>
          ))}
        </div>
        <p className="text-xs font-semibold text-brand-plum/60">
          Flota propia refrigerada · 5 unidades activas hoy
        </p>
      </div>

      {/* Tarjetas de despachos */}
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {visible.map((ship) => (
          <div
            key={ship.id}
            className="flex flex-col justify-between rounded-[24px] border border-brand-plum/10 bg-white p-5"
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-bold text-brand-plum/55">
                  {ship.id} · {ship.orderId}
                </span>
                <span
                  className={`rounded-full px-3 py-1 text-xs font-semibold ${badgeClass[ship.status]}`}
                >
                  {ship.status}
                </span>
              </div>

              <h2 className="mt-3 text-lg font-bold text-brand-plum">
                {ship.client}
              </h2>
              <p className="text-xs font-semibold text-brand-green">
                Zona {ship.zone}
              </p>

              <div className="mt-4 space-y-1.5 border-t border-brand-plum/8 pt-3.5 text-xs text-brand-plum/75">
                <p>
                  Unidad:{" "}
                  <strong className="font-semibold text-brand-plum">
                    {ship.truck}
                  </strong>
                </p>
                <p>
                  Chofer:{" "}
                  <strong className="font-semibold text-brand-plum">
                    {ship.driver}
                  </strong>
                </p>
                <p>
                  Llegada estimada:{" "}
                  <strong className="font-semibold text-brand-plum">
                    {ship.eta}
                  </strong>
                </p>
              </div>
            </div>

            <div className="mt-4 flex items-center justify-between rounded-2xl bg-[#FAF9F5] px-3.5 py-2.5 text-xs">
              <span className="font-medium text-brand-plum/65">
                Caja térmica
              </span>
              <span className="font-bold text-brand-green">
                {ship.tempBoxC} °C
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
