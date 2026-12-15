"use client";

import { useState } from "react";
import {
  adminClients,
  categoryMix,
  zoneVolumeReport,
} from "@/data/admin-mock";

export default function AdminReportesPage() {
  const [exportedMsg, setExportedMsg] = useState<string | null>(null);
  const maxKg = Math.max(...zoneVolumeReport.map((z) => z.kg));

  function handleExport(format: "Excel" | "PDF") {
    setExportedMsg(
      `Reporte mensual en ${format} generado correctamente (vista de demostración).`
    );
  }

  return (
    <div className="mx-auto max-w-7xl space-y-6">
      {/* Cabecera de exportación */}
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-[24px] border border-brand-plum/10 bg-white p-6">
        <div>
          <h2 className="text-lg font-bold text-brand-plum">
            Análisis comercial y rentabilidad mensual
          </h2>
          <p className="text-xs text-brand-plum/60">
            Volumen despachado por zona, margen promedio y ranking de cuentas
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => handleExport("Excel")}
            className="h-10 cursor-pointer rounded-full bg-brand-green px-5 text-xs font-semibold text-white transition-colors hover:bg-[#05732E]"
          >
            Exportar Excel (.xlsx)
          </button>
          <button
            type="button"
            onClick={() => handleExport("PDF")}
            className="h-10 cursor-pointer rounded-full border border-brand-plum/15 bg-[#FAF9F5] px-5 text-xs font-semibold text-brand-plum transition-colors hover:border-brand-green hover:text-brand-green"
          >
            Exportar PDF
          </button>
        </div>
      </div>

      {exportedMsg && (
        <div className="rounded-2xl border border-brand-green/25 bg-brand-green/10 px-4 py-2.5 text-xs font-semibold text-brand-green">
          {exportedMsg}
        </div>
      )}

      <div className="grid gap-6 lg:grid-cols-12">
        {/* Kilos por zona */}
        <div className="rounded-[24px] border border-brand-plum/10 bg-white p-6 lg:col-span-7">
          <h3 className="text-base font-bold text-brand-plum">
            Kilos despachados por zona de reparto
          </h3>
          <div className="mt-5 space-y-4">
            {zoneVolumeReport.map((row) => {
              const pct = Math.round((row.kg / maxKg) * 100);
              return (
                <div key={row.zone}>
                  <div className="flex items-center justify-between text-xs font-semibold">
                    <span className="text-brand-plum">{row.zone}</span>
                    <span className="text-brand-plum/70">
                      {row.kg.toLocaleString("es-AR")} kg · Margen{" "}
                      <strong className="text-brand-green">
                        {row.marginPct}%
                      </strong>
                    </span>
                  </div>
                  <div className="mt-1.5 h-2.5 w-full overflow-hidden rounded-full bg-[#FAF9F5]">
                    <div
                      className="h-full rounded-full bg-brand-green"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Ranking clientes + participación */}
        <div className="space-y-6 lg:col-span-5">
          <div className="rounded-[24px] border border-brand-plum/10 bg-white p-6">
            <h3 className="text-base font-bold text-brand-plum">
              Top clientes por volumen mensual
            </h3>
            <div className="mt-4 divide-y divide-brand-plum/8">
              {[...adminClients]
                .sort((a, b) => b.monthlyVolumeKg - a.monthlyVolumeKg)
                .slice(0, 5)
                .map((client, idx) => (
                  <div
                    key={client.id}
                    className="flex items-center justify-between py-3 text-sm"
                  >
                    <div className="flex items-center gap-3">
                      <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#FAF9F5] text-xs font-bold text-brand-green">
                        {idx + 1}
                      </span>
                      <div>
                        <p className="font-semibold text-brand-plum">
                          {client.name}
                        </p>
                        <p className="text-xs text-brand-plum/55">
                          {client.zone} · {client.type}
                        </p>
                      </div>
                    </div>
                    <span className="font-bold text-brand-plum">
                      {client.monthlyVolumeKg.toLocaleString("es-AR")} kg
                    </span>
                  </div>
                ))}
            </div>
          </div>

          <div className="rounded-[24px] border border-brand-plum/10 bg-brand-green p-6 text-white">
            <h3 className="text-base font-bold">Mix de facturación</h3>
            <div className="mt-4 grid grid-cols-2 gap-3">
              {categoryMix.map((c) => (
                <div
                  key={c.label}
                  className="rounded-2xl border border-white/12 bg-white/8 p-3.5"
                >
                  <p className="text-[11px] text-white/75">{c.label}</p>
                  <p className="mt-1 text-xl font-bold text-brand-yellow">
                    {c.pct}%
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
