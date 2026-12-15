"use client";

import Image from "next/image";
import { useState } from "react";
import {
  catalogProducts,
  formatArs,
  productCategories,
  type ProductCategory,
} from "@/data/catalog";

interface EditableProduct {
  id: string;
  name: string;
  category: Exclude<ProductCategory, "Todas">;
  unit: string;
  price: number;
  image: string;
  active: boolean;
}

export default function AdminProductosPage() {
  const [products, setProducts] = useState<EditableProduct[]>(() =>
    catalogProducts.map((p) => ({
      id: p.id,
      name: p.name,
      category: p.category,
      unit: p.unit,
      price: p.price,
      image: p.image,
      active: true,
    }))
  );
  const [category, setCategory] = useState<ProductCategory>("Todas");
  const [lastAdjustMsg, setLastAdjustMsg] = useState<string | null>(null);

  const visible =
    category === "Todas"
      ? products
      : products.filter((p) => p.category === category);

  function adjustPrices(pct: number) {
    setProducts((prev) =>
      prev.map((p) => {
        if (category !== "Todas" && p.category !== category) return p;
        const nextPrice = Math.round((p.price * (1 + pct / 100)) / 100) * 100;
        return { ...p, price: nextPrice };
      })
    );
    setLastAdjustMsg(
      `Lista ${category === "Todas" ? "completa" : category} ajustada ${pct > 0 ? `+${pct}%` : `${pct}%`} (simulación).`
    );
  }

  function toggleActive(id: string) {
    setProducts((prev) =>
      prev.map((p) => (p.id === id ? { ...p, active: !p.active } : p))
    );
  }

  return (
    <div className="mx-auto max-w-7xl space-y-6">
      {/* Herramienta de ajuste masivo por porcentaje */}
      <div className="flex flex-col justify-between gap-4 rounded-[24px] bg-brand-green p-6 text-white lg:flex-row lg:items-center">
        <div>
          <p className="text-xs font-semibold text-brand-yellow">
            Actualización rápida de listas mayoristas
          </p>
          <h2 className="mt-1 text-xl font-bold">
            Ajuste masivo de precios ({category})
          </h2>
          <p className="mt-1 text-xs text-white/75">
            Aplicá un porcentaje sobre la categoría filtrada para simular cambios
            de lista de mercado.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {[-5, 5, 10].map((pct) => (
            <button
              key={pct}
              type="button"
              onClick={() => adjustPrices(pct)}
              className={`h-10 cursor-pointer rounded-full px-5 text-xs font-bold transition-colors ${
                pct > 0
                  ? "bg-white text-brand-green hover:bg-brand-yellow hover:text-brand-plum"
                  : "border border-white/30 bg-white/10 text-white hover:bg-brand-red"
              }`}
            >
              {pct > 0 ? `+${pct}%` : `${pct}%`}
            </button>
          ))}
        </div>
      </div>

      {lastAdjustMsg && (
        <div className="rounded-2xl border border-brand-green/25 bg-brand-green/10 px-4 py-2.5 text-xs font-semibold text-brand-green">
          {lastAdjustMsg}
        </div>
      )}

      {/* Filtros por categoría */}
      <div className="flex flex-wrap gap-2">
        {productCategories.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setCategory(cat)}
            className={`h-9 cursor-pointer rounded-full px-4 text-xs font-semibold transition-colors ${
              category === cat
                ? "bg-brand-green text-white"
                : "border border-brand-plum/12 bg-white text-brand-plum/80 hover:border-brand-green/50 hover:text-brand-green"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Tabla de catálogo */}
      <div className="rounded-[24px] border border-brand-plum/10 bg-white p-6">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[700px] text-left text-sm">
            <thead>
              <tr className="border-b border-brand-plum/10 text-xs font-semibold text-brand-plum/55">
                <th className="pb-3 pr-4">Producto</th>
                <th className="pb-3 pr-4">Categoría</th>
                <th className="pb-3 pr-4">Presentación</th>
                <th className="pb-3 pr-4">Precio mayorista</th>
                <th className="pb-3 pr-4">Estado en catálogo</th>
                <th className="pb-3 text-right">Visibilidad</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-brand-plum/8">
              {visible.map((p) => (
                <tr key={p.id} className="hover:bg-[#FAF9F5]/70">
                  <td className="py-3 pr-4">
                    <div className="flex items-center gap-3">
                      <div className="relative h-11 w-11 shrink-0 overflow-hidden rounded-xl bg-surface-soft">
                        <Image
                          src={p.image}
                          alt={p.name}
                          fill
                          sizes="44px"
                          className="object-cover"
                        />
                      </div>
                      <span className="font-bold text-brand-plum">
                        {p.name}
                      </span>
                    </div>
                  </td>
                  <td className="py-3 pr-4 text-xs font-semibold text-brand-green">
                    {p.category}
                  </td>
                  <td className="py-3 pr-4 text-xs text-brand-plum/70">
                    {p.unit}
                  </td>
                  <td className="py-3 pr-4 font-bold text-brand-plum">
                    {formatArs(p.price)}
                  </td>
                  <td className="py-3 pr-4">
                    <span
                      className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${
                        p.active
                          ? "bg-brand-green/15 text-brand-green"
                          : "bg-brand-plum/10 text-brand-plum/60"
                      }`}
                    >
                      {p.active ? "Publicado" : "Pausado"}
                    </span>
                  </td>
                  <td className="py-3 text-right">
                    <button
                      type="button"
                      onClick={() => toggleActive(p.id)}
                      className="inline-flex h-8 cursor-pointer items-center rounded-full border border-brand-plum/15 bg-[#FAF9F5] px-3.5 text-xs font-semibold text-brand-plum transition-colors hover:border-brand-green hover:text-brand-green"
                    >
                      {p.active ? "Pausar" : "Activar"}
                    </button>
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
