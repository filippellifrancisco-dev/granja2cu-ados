"use client";

import { useMemo, useState } from "react";
import {
  initialOrders,
  type AdminOrder,
  type OrderStatus,
} from "@/data/admin-mock";
import { formatArs } from "@/data/catalog";

const statusOptions: ("Todos" | OrderStatus)[] = [
  "Todos",
  "Pendiente",
  "En cámara",
  "En reparto",
  "Entregado",
];

const nextStatusMap: Record<OrderStatus, OrderStatus> = {
  Pendiente: "En cámara",
  "En cámara": "En reparto",
  "En reparto": "Entregado",
  Entregado: "Entregado",
};

const statusBadge: Record<OrderStatus, string> = {
  Pendiente: "bg-brand-yellow/35 text-brand-plum",
  "En cámara": "bg-[#298AC2]/15 text-[#192A57]",
  "En reparto": "bg-brand-green/15 text-brand-green",
  Entregado: "bg-brand-plum/10 text-brand-plum/75",
};

export default function AdminPedidosPage() {
  const [orders, setOrders] = useState<AdminOrder[]>(initialOrders);
  const [statusFilter, setStatusFilter] = useState<"Todos" | OrderStatus>(
    "Todos"
  );
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return orders.filter((o) => {
      const okStatus = statusFilter === "Todos" || o.status === statusFilter;
      const okQuery =
        q === "" ||
        o.client.toLowerCase().includes(q) ||
        o.id.toLowerCase().includes(q) ||
        o.zone.toLowerCase().includes(q);
      return okStatus && okQuery;
    });
  }, [orders, statusFilter, query]);

  function advanceStatus(id: string) {
    setOrders((prev) =>
      prev.map((o) =>
        o.id === id ? { ...o, status: nextStatusMap[o.status] } : o
      )
    );
  }

  return (
    <div className="mx-auto max-w-7xl space-y-6">
      {/* Barra de filtros + buscador */}
      <div className="flex flex-col justify-between gap-4 rounded-[24px] border border-brand-plum/10 bg-white p-5 lg:flex-row lg:items-center">
        <div className="flex flex-wrap gap-2">
          {statusOptions.map((st) => {
            const active = statusFilter === st;
            return (
              <button
                key={st}
                type="button"
                onClick={() => setStatusFilter(st)}
                className={`h-9 cursor-pointer rounded-full px-4 text-xs font-semibold transition-colors ${
                  active
                    ? "bg-brand-green text-white"
                    : "border border-brand-plum/12 bg-[#FAF9F5] text-brand-plum/80 hover:border-brand-green/50 hover:text-brand-green"
                }`}
              >
                {st}
              </button>
            );
          })}
        </div>

        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Buscar por comercio, código o zona..."
          className="h-9 w-full rounded-full border border-brand-plum/15 bg-[#FAF9F5] px-4 text-xs font-medium text-brand-plum placeholder:text-brand-plum/45 focus:border-brand-green focus:bg-white focus:outline-none lg:w-72"
        />
      </div>

      {/* Tabla interactiva */}
      <div className="rounded-[24px] border border-brand-plum/10 bg-white p-6">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[780px] text-left text-sm">
            <thead>
              <tr className="border-b border-brand-plum/10 text-xs font-semibold text-brand-plum/55">
                <th className="pb-3 pr-4">Código</th>
                <th className="pb-3 pr-4">Comercio y detalle</th>
                <th className="pb-3 pr-4">Zona</th>
                <th className="pb-3 pr-4">Pago</th>
                <th className="pb-3 pr-4">Total</th>
                <th className="pb-3 pr-4">Estado</th>
                <th className="pb-3 text-right">Acción demo</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-brand-plum/8">
              {filtered.map((order) => (
                <tr key={order.id} className="hover:bg-[#FAF9F5]/70">
                  <td className="py-3.5 pr-4">
                    <p className="font-bold text-brand-plum">{order.id}</p>
                    <p className="text-[11px] text-brand-plum/50">
                      {order.createdAt}
                    </p>
                  </td>
                  <td className="py-3.5 pr-4">
                    <p className="font-semibold text-brand-plum">
                      {order.client}{" "}
                      <span className="text-xs font-normal text-brand-plum/55">
                        · {order.clientType}
                      </span>
                    </p>
                    <p className="text-xs text-brand-plum/60">
                      {order.itemsSummary} ({order.weightKg} kg)
                    </p>
                  </td>
                  <td className="py-3.5 pr-4 font-medium text-brand-plum/80">
                    {order.zone}
                  </td>
                  <td className="py-3.5 pr-4 text-xs font-medium text-brand-plum/70">
                    {order.payment}
                  </td>
                  <td className="py-3.5 pr-4 font-bold text-brand-plum">
                    {formatArs(order.total)}
                  </td>
                  <td className="py-3.5 pr-4">
                    <span
                      className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${statusBadge[order.status]}`}
                    >
                      {order.status}
                    </span>
                  </td>
                  <td className="py-3.5 text-right">
                    {order.status !== "Entregado" ? (
                      <button
                        type="button"
                        onClick={() => advanceStatus(order.id)}
                        className="inline-flex h-8 cursor-pointer items-center rounded-full border border-brand-green/35 bg-brand-green/10 px-3.5 text-xs font-semibold text-brand-green transition-colors hover:bg-brand-green hover:text-white"
                      >
                        Pasar a {nextStatusMap[order.status]}
                      </button>
                    ) : (
                      <span className="text-xs font-semibold text-brand-plum/45">
                        Completado
                      </span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
