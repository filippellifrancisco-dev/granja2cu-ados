"use client";

import { useState } from "react";
import { deliveryRoutes, type DeliveryRoute } from "@/data/admin-mock";

export default function AdminRutasPage() {
  const [routes, setRoutes] = useState<DeliveryRoute[]>(deliveryRoutes);
  const [selectedId, setSelectedId] = useState(deliveryRoutes[0].id);

  const activeRoute =
    routes.find((r) => r.id === selectedId) ?? routes[0];

  function toggleStop(stopIdx: number) {
    setRoutes((prev) =>
      prev.map((route) => {
        if (route.id !== activeRoute.id) return route;
        return {
          ...route,
          stops: route.stops.map((s, i) =>
            i === stopIdx ? { ...s, done: !s.done } : s
          ),
        };
      })
    );
  }

  return (
    <div className="mx-auto max-w-7xl space-y-6">
      <div className="grid gap-6 lg:grid-cols-12">
        {/* Lista de rutas */}
        <div className="space-y-3 lg:col-span-5">
          {routes.map((route) => {
            const isSelected = route.id === activeRoute.id;
            const doneCount = route.stops.filter((s) => s.done).length;
            return (
              <button
                key={route.id}
                type="button"
                onClick={() => setSelectedId(route.id)}
                className={`w-full cursor-pointer rounded-[24px] border p-5 text-left transition-colors ${
                  isSelected
                    ? "border-brand-green bg-brand-green text-white"
                    : "border-brand-plum/10 bg-white text-brand-plum hover:border-brand-green/45"
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`text-xs font-bold ${
                      isSelected ? "text-brand-yellow" : "text-brand-green"
                    }`}
                  >
                    {route.id} · {route.days}
                  </span>
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                      isSelected
                        ? "bg-white/15 text-white"
                        : "bg-[#FAF9F5] text-brand-plum/70"
                    }`}
                  >
                    {doneCount}/{route.stops.length} paradas
                  </span>
                </div>

                <h2 className="mt-2 text-lg font-bold">{route.name}</h2>
                <p
                  className={`mt-1 text-xs ${
                    isSelected ? "text-white/80" : "text-brand-plum/65"
                  }`}
                >
                  {route.zones}
                </p>

                <div className="mt-4 flex items-center justify-between text-xs">
                  <span className={isSelected ? "text-white/75" : "text-brand-plum/60"}>
                    {route.truck} · {route.driver}
                  </span>
                  <span className="font-bold">{route.distanceKm} km</span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Detalle y hoja de ruta interactiva */}
        <div className="rounded-[24px] border border-brand-plum/10 bg-white p-6 lg:col-span-7">
          <div className="flex flex-wrap items-start justify-between gap-4 border-b border-brand-plum/10 pb-5">
            <div>
              <p className="text-xs font-semibold text-brand-green">
                Hoja de ruta activa · {activeRoute.days}
              </p>
              <h2 className="mt-1 text-2xl font-bold text-brand-plum">
                {activeRoute.name}
              </h2>
              <p className="mt-1 text-sm text-brand-plum/65">
                {activeRoute.truck} · Chofer {activeRoute.driver}
              </p>
            </div>

            <div className="rounded-2xl bg-[#FAF9F5] px-4 py-2.5 text-right">
              <p className="text-[11px] font-semibold text-brand-plum/55">
                Carga de camión
              </p>
              <p className="text-xl font-bold text-brand-green">
                {activeRoute.loadPct}%
              </p>
            </div>
          </div>

          <div className="mt-6 space-y-3">
            {activeRoute.stops.map((stop, idx) => (
              <div
                key={stop.client}
                className={`flex flex-wrap items-center justify-between gap-3 rounded-2xl border p-4 transition-colors ${
                  stop.done
                    ? "border-brand-green/30 bg-brand-green/5"
                    : "border-brand-plum/10 bg-[#FAF9F5]"
                }`}
              >
                <div className="flex items-center gap-3.5">
                  <button
                    type="button"
                    onClick={() => toggleStop(idx)}
                    aria-label={`Marcar parada ${stop.client}`}
                    className={`flex h-7 w-7 shrink-0 cursor-pointer items-center justify-center rounded-full border-2 text-xs font-bold transition-colors ${
                      stop.done
                        ? "border-brand-green bg-brand-green text-white"
                        : "border-brand-plum/25 bg-white text-brand-plum/50 hover:border-brand-green"
                    }`}
                  >
                    {stop.done ? "✓" : idx + 1}
                  </button>
                  <div>
                    <p
                      className={`text-sm font-bold ${
                        stop.done
                          ? "text-brand-green line-through"
                          : "text-brand-plum"
                      }`}
                    >
                      {stop.client}
                    </p>
                    <p className="text-xs text-brand-plum/60">
                      {stop.locality} · Ventana {stop.timeWindow}
                    </p>
                  </div>
                </div>

                <div className="text-right">
                  {stop.weightKg > 0 ? (
                    <span className="rounded-full bg-white px-3 py-1 text-xs font-bold text-brand-plum">
                      {stop.weightKg} kg
                    </span>
                  ) : (
                    <span className="text-xs font-semibold text-brand-plum/50">
                      Punto de salida
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
