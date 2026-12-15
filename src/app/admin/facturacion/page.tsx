"use client";

import { useState } from "react";
import { invoicesData, type Invoice } from "@/data/admin-mock";
import { formatArs } from "@/data/catalog";

const filters: ("Todas" | Invoice["status"])[] = [
  "Todas",
  "Pagada",
  "Pendiente",
  "Vencida",
];

const statusClasses: Record<Invoice["status"], string> = {
  Pagada: "bg-brand-green/15 text-brand-green",
  Pendiente: "bg-brand-yellow/40 text-brand-plum",
  Vencida: "bg-brand-red/15 text-brand-red",
};

export default function AdminFacturacionPage() {
  const [invoices, setInvoices] = useState<Invoice[]>(invoicesData);
  const [filter, setFilter] = useState<"Todas" | Invoice["status"]>("Todas");

  const visible =
    filter === "Todas"
      ? invoices
      : invoices.filter((inv) => inv.status === filter);

  const totalPaid = invoices
    .filter((i) => i.status === "Pagada")
    .reduce((acc, i) => acc + i.amount, 0);
  const totalPending = invoices
    .filter((i) => i.status !== "Pagada")
    .reduce((acc, i) => acc + i.amount, 0);

  function markPaid(id: string) {
    setInvoices((prev) =>
      prev.map((inv) => (inv.id === id ? { ...inv, status: "Pagada" } : inv))
    );
  }

  return (
    <div className="mx-auto max-w-7xl space-y-6">
      {/* KPIs de facturación */}
      <div className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-[24px] border border-brand-plum/10 bg-white p-5">
          <p className="text-xs font-semibold text-brand-plum/60">
            Cobrado en el período
          </p>
          <p className="mt-2 text-2xl font-bold text-brand-green">
            {formatArs(totalPaid)}
          </p>
        </div>
        <div className="rounded-[24px] border border-brand-plum/10 bg-white p-5">
          <p className="text-xs font-semibold text-brand-plum/60">
            Saldo pendiente / cuenta corriente
          </p>
          <p className="mt-2 text-2xl font-bold text-brand-red">
            {formatArs(totalPending)}
          </p>
        </div>
        <div className="rounded-[24px] border border-brand-plum/10 bg-white p-5">
          <p className="text-xs font-semibold text-brand-plum/60">
            Comprobantes emitidos
          </p>
          <p className="mt-2 text-2xl font-bold text-brand-plum">
            {invoices.length} documentos
          </p>
        </div>
      </div>

      {/* Filtros + tabla */}
      <div className="rounded-[24px] border border-brand-plum/10 bg-white p-6">
        <div className="flex flex-wrap items-center justify-between gap-4 pb-5">
          <div className="flex flex-wrap gap-2">
            {filters.map((f) => (
              <button
                key={f}
                type="button"
                onClick={() => setFilter(f)}
                className={`h-9 cursor-pointer rounded-full px-4 text-xs font-semibold transition-colors ${
                  filter === f
                    ? "bg-brand-green text-white"
                    : "border border-brand-plum/12 bg-[#FAF9F5] text-brand-plum/80 hover:border-brand-green/50 hover:text-brand-green"
                }`}
              >
                {f}
              </button>
            ))}
          </div>
          <span className="text-xs font-medium text-brand-plum/55">
            Integración simulada ARCA / Factura electrónica
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[760px] text-left text-sm">
            <thead>
              <tr className="border-b border-brand-plum/10 text-xs font-semibold text-brand-plum/55">
                <th className="pb-3 pr-4">Comprobante</th>
                <th className="pb-3 pr-4">Cliente / CUIT</th>
                <th className="pb-3 pr-4">Emisión</th>
                <th className="pb-3 pr-4">Vencimiento</th>
                <th className="pb-3 pr-4">Importe</th>
                <th className="pb-3 pr-4">Estado</th>
                <th className="pb-3 text-right">Acción</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-brand-plum/8">
              {visible.map((inv) => (
                <tr key={inv.id} className="hover:bg-[#FAF9F5]/70">
                  <td className="py-3.5 pr-4">
                    <p className="font-bold text-brand-plum">{inv.id}</p>
                    <p className="text-xs text-brand-plum/55">{inv.type}</p>
                  </td>
                  <td className="py-3.5 pr-4">
                    <p className="font-semibold text-brand-plum">
                      {inv.client}
                    </p>
                    <p className="text-xs text-brand-plum/55">{inv.cuit}</p>
                  </td>
                  <td className="py-3.5 pr-4 text-brand-plum/75">{inv.date}</td>
                  <td className="py-3.5 pr-4 text-brand-plum/75">
                    {inv.dueDate}
                  </td>
                  <td className="py-3.5 pr-4 font-bold text-brand-plum">
                    {formatArs(inv.amount)}
                  </td>
                  <td className="py-3.5 pr-4">
                    <span
                      className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${statusClasses[inv.status]}`}
                    >
                      {inv.status}
                    </span>
                  </td>
                  <td className="py-3.5 text-right">
                    {inv.status !== "Pagada" ? (
                      <button
                        type="button"
                        onClick={() => markPaid(inv.id)}
                        className="inline-flex h-8 cursor-pointer items-center rounded-full bg-brand-green px-3.5 text-xs font-semibold text-white transition-colors hover:bg-[#05732E]"
                      >
                        Registrar cobro
                      </button>
                    ) : (
                      <span className="text-xs font-semibold text-brand-green">
                        Acreditada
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
