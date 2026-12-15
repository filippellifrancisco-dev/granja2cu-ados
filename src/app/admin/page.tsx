"use client";

import Link from "next/link";
import { motion } from "motion/react";
import {
  adminKpis,
  categoryMix,
  coldRooms,
  initialOrders,
  weeklySalesSeries,
} from "@/data/admin-mock";
import { formatArs } from "@/data/catalog";

const statusBadge: Record<string, string> = {
  Pendiente: "bg-brand-yellow/35 text-brand-plum",
  "En cámara": "bg-[#298AC2]/15 text-[#192A57]",
  "En reparto": "bg-brand-green/15 text-brand-green",
  Entregado: "bg-brand-plum/10 text-brand-plum/80",
};

export default function AdminOverviewPage() {
  const maxSale = Math.max(...weeklySalesSeries.map((d) => d.amountM));

  return (
    <div className="mx-auto max-w-7xl space-y-6">
      {/* KPIs principales */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {adminKpis.map((kpi, idx) => (
          <motion.div
            key={kpi.label}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.05, duration: 0.35 }}
            className="rounded-[24px] border border-brand-plum/10 bg-white p-5"
          >
            <div className="flex items-center justify-between">
              <p className="text-xs font-semibold text-brand-plum/60">
                {kpi.label}
              </p>
              <span
                className={`h-2.5 w-2.5 rounded-full ${
                  kpi.tone === "green"
                    ? "bg-brand-green"
                    : kpi.tone === "yellow"
                      ? "bg-brand-yellow"
                      : "bg-brand-red"
                }`}
              />
            </div>
            <p className="mt-2.5 text-2xl font-bold text-brand-plum sm:text-[26px]">
              {kpi.value}
            </p>
            <p className="mt-1.5 text-xs font-medium text-brand-plum/60">
              {kpi.delta}
            </p>
          </motion.div>
        ))}
      </div>

      {/* Gráfico semanal + Mix por rubro */}
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="rounded-[24px] border border-brand-plum/10 bg-white p-6 lg:col-span-7">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="text-base font-bold text-brand-plum">
                Facturación semanal mayorista
              </h2>
              <p className="text-xs text-brand-plum/60">
                En millones de pesos · Lunes a sábados
              </p>
            </div>
            <Link
              href="/admin/facturacion"
              className="text-xs font-semibold text-brand-green hover:underline"
            >
              Ver facturación →
            </Link>
          </div>

          <div className="mt-7 grid h-52 grid-cols-6 items-end gap-3 sm:gap-5">
            {weeklySalesSeries.map((item, idx) => {
              const heightPct = Math.round((item.amountM / maxSale) * 100);
              return (
                <div
                  key={item.day}
                  className="flex h-full flex-col items-center justify-end gap-2"
                >
                  <span className="text-[11px] font-bold text-brand-plum/75">
                    ${item.amountM}M
                  </span>
                  <div className="flex h-36 w-full items-end rounded-2xl bg-[#FAF9F5] p-1">
                    <motion.div
                      initial={{ height: 0 }}
                      animate={{ height: `${heightPct}%` }}
                      transition={{
                        duration: 0.55,
                        delay: idx * 0.06,
                        ease: "easeOut",
                      }}
                      className={`w-full rounded-xl ${
                        item.day === "Vie" ? "bg-brand-green" : "bg-brand-green/75"
                      }`}
                    />
                  </div>
                  <span className="text-xs font-semibold text-brand-plum/65">
                    {item.day}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Mix de ventas + estado de cámaras */}
        <div className="flex flex-col gap-6 lg:col-span-5">
          <div className="rounded-[24px] border border-brand-plum/10 bg-white p-6">
            <h2 className="text-base font-bold text-brand-plum">
              Participación por línea de producto
            </h2>
            <div className="mt-5 space-y-3.5">
              {categoryMix.map((cat) => (
                <div key={cat.label}>
                  <div className="flex items-center justify-between text-xs font-semibold">
                    <span className="text-brand-plum/80">{cat.label}</span>
                    <span className="text-brand-plum">{cat.pct}%</span>
                  </div>
                  <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-[#FAF9F5]">
                    <div
                      className={`h-full rounded-full ${cat.color}`}
                      style={{ width: `${cat.pct}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Resumen rápido de cámaras */}
          <div className="rounded-[24px] border border-brand-plum/10 bg-brand-green p-6 text-white">
            <div className="flex items-center justify-between">
              <h2 className="text-base font-bold">Cámaras frigoríficas</h2>
              <Link
                href="/admin/logistica"
                className="text-xs font-semibold text-brand-yellow hover:underline"
              >
                Monitorear →
              </Link>
            </div>
            <div className="mt-4 grid grid-cols-2 gap-3">
              {coldRooms.map((room) => (
                <div
                  key={room.id}
                  className="rounded-2xl border border-white/12 bg-white/8 p-3"
                >
                  <p className="truncate text-[11px] font-medium text-white/75">
                    {room.name.split("·")[1]?.trim() ?? room.name}
                  </p>
                  <div className="mt-1 flex items-baseline justify-between">
                    <span className="text-lg font-bold text-brand-yellow">
                      {room.tempC} °C
                    </span>
                    <span className="text-[11px] font-semibold text-white/80">
                      {room.occupancyPct}%
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Últimos pedidos mayoristas */}
      <div className="rounded-[24px] border border-brand-plum/10 bg-white p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-base font-bold text-brand-plum">
              Últimos pedidos mayoristas
            </h2>
            <p className="text-xs text-brand-plum/60">
              Órdenes ingresadas por catálogo web y WhatsApp comercial
            </p>
          </div>
          <Link
            href="/admin/pedidos"
            className="inline-flex h-9 items-center rounded-full bg-brand-green px-4 text-xs font-semibold text-white transition-colors hover:bg-[#05732E]"
          >
            Gestionar todos →
          </Link>
        </div>

        <div className="mt-5 overflow-x-auto">
          <table className="w-full min-w-[680px] text-left text-sm">
            <thead>
              <tr className="border-b border-brand-plum/10 text-xs font-semibold text-brand-plum/55">
                <th className="pb-3 pr-4">Pedido</th>
                <th className="pb-3 pr-4">Comercio</th>
                <th className="pb-3 pr-4">Zona</th>
                <th className="pb-3 pr-4">Peso</th>
                <th className="pb-3 pr-4">Total</th>
                <th className="pb-3">Estado</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-brand-plum/8">
              {initialOrders.slice(0, 5).map((order) => (
                <tr key={order.id} className="hover:bg-[#FAF9F5]/70">
                  <td className="py-3.5 pr-4 font-bold text-brand-plum">
                    {order.id}
                  </td>
                  <td className="py-3.5 pr-4">
                    <p className="font-semibold text-brand-plum">
                      {order.client}
                    </p>
                    <p className="text-xs text-brand-plum/55">
                      {order.itemsSummary}
                    </p>
                  </td>
                  <td className="py-3.5 pr-4 text-brand-plum/80">
                    {order.zone}
                  </td>
                  <td className="py-3.5 pr-4 font-medium text-brand-plum/80">
                    {order.weightKg} kg
                  </td>
                  <td className="py-3.5 pr-4 font-bold text-brand-plum">
                    {formatArs(order.total)}
                  </td>
                  <td className="py-3.5">
                    <span
                      className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${
                        statusBadge[order.status] ?? "bg-surface-soft"
                      }`}
                    >
                      {order.status}
                    </span>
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
