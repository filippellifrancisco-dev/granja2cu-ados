"use client";

import { useState } from "react";
import { adminBranches, type AdminBranch } from "@/data/admin-mock";
import { formatArs } from "@/data/catalog";

export default function AdminSucursalesPage() {
  const [branches, setBranches] = useState<AdminBranch[]>(adminBranches);

  const totalToday = branches.reduce((acc, b) => acc + b.todaySales, 0);
  const totalPickups = branches.reduce((acc, b) => acc + b.pendingPickups, 0);

  function dispatchPickup(id: string) {
    setBranches((prev) =>
      prev.map((b) =>
        b.id === id && b.pendingPickups > 0
          ? { ...b, pendingPickups: b.pendingPickups - 1 }
          : b
      )
    );
  }

  function toggleRegister(id: string) {
    setBranches((prev) =>
      prev.map((b) =>
        b.id === id ? { ...b, cashRegisterOpen: !b.cashRegisterOpen } : b
      )
    );
  }

  return (
    <div className="mx-auto max-w-7xl space-y-6">
      <div className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-[24px] border border-brand-plum/10 bg-white p-5">
          <p className="text-xs font-semibold text-brand-plum/60">
            Ventas en mostrador hoy (5 sucursales)
          </p>
          <p className="mt-2 text-2xl font-bold text-brand-green">
            {formatArs(totalToday)}
          </p>
        </div>
        <div className="rounded-[24px] border border-brand-plum/10 bg-white p-5">
          <p className="text-xs font-semibold text-brand-plum/60">
            Retiros pendientes hoy
          </p>
          <p className="mt-2 text-2xl font-bold text-brand-plum">
            {totalPickups} pedidos
          </p>
        </div>
        <div className="rounded-[24px] border border-brand-plum/10 bg-white p-5">
          <p className="text-xs font-semibold text-brand-plum/60">
            Cajas activas
          </p>
          <p className="mt-2 text-2xl font-bold text-brand-plum">
            {branches.filter((b) => b.cashRegisterOpen).length} /{" "}
            {branches.length}
          </p>
        </div>
      </div>

      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {branches.map((branch) => (
          <div
            key={branch.id}
            className="flex flex-col justify-between rounded-[24px] border border-brand-plum/10 bg-white p-6"
          >
            <div>
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-xs font-semibold text-brand-plum/55">
                    {branch.id} · Encargado: {branch.manager}
                  </p>
                  <h2 className="mt-1 text-xl font-bold text-brand-plum">
                    Sucursal {branch.name}
                  </h2>
                  <p className="mt-0.5 text-xs text-brand-plum/65">
                    {branch.address}
                  </p>
                </div>
                <span
                  className={`shrink-0 rounded-full px-3 py-1 text-[11px] font-semibold ${
                    branch.cashRegisterOpen
                      ? "bg-brand-green/15 text-brand-green"
                      : "bg-brand-plum/10 text-brand-plum/65"
                  }`}
                >
                  {branch.cashRegisterOpen ? "Caja abierta" : "Cerrada"}
                </span>
              </div>

              <div className="mt-5 grid grid-cols-2 gap-3 rounded-2xl bg-[#FAF9F5] p-3.5">
                <div>
                  <p className="text-[11px] text-brand-plum/55">Venta hoy</p>
                  <p className="text-sm font-bold text-brand-plum">
                    {formatArs(branch.todaySales)}
                  </p>
                </div>
                <div>
                  <p className="text-[11px] text-brand-plum/55">
                    Retiros en espera
                  </p>
                  <p className="text-sm font-bold text-brand-green">
                    {branch.pendingPickups} pedidos
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-5 flex items-center justify-between gap-2 border-t border-brand-plum/8 pt-4">
              <button
                type="button"
                onClick={() => toggleRegister(branch.id)}
                className="inline-flex h-8 cursor-pointer items-center rounded-full border border-brand-plum/15 px-3.5 text-xs font-semibold text-brand-plum transition-colors hover:border-brand-green hover:text-brand-green"
              >
                {branch.cashRegisterOpen ? "Cerrar caja" : "Abrir caja"}
              </button>

              <button
                type="button"
                disabled={branch.pendingPickups === 0}
                onClick={() => dispatchPickup(branch.id)}
                className="inline-flex h-8 cursor-pointer items-center rounded-full bg-brand-green px-3.5 text-xs font-semibold text-white transition-colors hover:bg-[#05732E] disabled:cursor-not-allowed disabled:opacity-45"
              >
                Entregar retiro
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
