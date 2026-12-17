"use client";

import Image from "next/image";
import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { PageShell } from "@/components/PageShell";
import { MiniBrandedTruckSvg } from "@/components/MiniBrandedTruckSvg";
import { useCart } from "@/context/CartContext";
import {
  catalogProducts,
  FREE_SHIPPING_THRESHOLD,
  formatArs,
  productCategories,
  type Product,
  type ProductCategory,
} from "@/data/catalog";

const badgeToneClasses = {
  green: "bg-brand-green text-white",
  red: "bg-brand-red text-white",
  yellow: "bg-brand-yellow text-brand-plum",
};

export default function TiendaPage() {
  const [selectedCategory, setSelectedCategory] =
    useState<ProductCategory>("Todas");
  const [search, setSearch] = useState("");
  const [activeProduct, setActiveProduct] = useState<Product | null>(null);
  const [loadedImages, setLoadedImages] = useState<Record<string, boolean>>({});
  const { items, totalItems, subtotal, addItem, updateQuantity, openCart } =
    useCart();

  useEffect(() => {
    if (!activeProduct) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveProduct(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeProduct]);

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { Todas: catalogProducts.length };
    for (const p of catalogProducts) {
      counts[p.category] = (counts[p.category] ?? 0) + 1;
    }
    return counts;
  }, []);

  const filteredProducts = useMemo(() => {
    const q = search.trim().toLowerCase();
    return catalogProducts.filter((product) => {
      const matchesCategory =
        selectedCategory === "Todas" || product.category === selectedCategory;
      const matchesQuery =
        q === "" ||
        product.name.toLowerCase().includes(q) ||
        product.category.toLowerCase().includes(q) ||
        product.description.toLowerCase().includes(q);
      return matchesCategory && matchesQuery;
    });
  }, [selectedCategory, search]);

  function getQuantity(productId: string) {
    return items.find((i) => i.product.id === productId)?.quantity ?? 0;
  }

  const remainingForFreeShipping = Math.max(
    0,
    FREE_SHIPPING_THRESHOLD - subtotal
  );
  const freeShippingProgress = Math.min(
    100,
    Math.round((subtotal / FREE_SHIPPING_THRESHOLD) * 100)
  );
  const hasFreeShipping = subtotal >= FREE_SHIPPING_THRESHOLD;

  return (
    <PageShell>
      {/* Cabecera limpia y jerarquizada: Título → Categorías + Buscador → Barra de envío sin cargo */}
      <section className="relative overflow-hidden border-b border-brand-plum/8 pb-5 pt-0 sm:pb-6">
        <div
          aria-hidden="true"
          className="hero-dot-grid pointer-events-none absolute inset-0 opacity-40"
        />

        <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
          {/* 1. Título + buscador alineados a la misma altura (cero superposición) */}
          <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <h1 className="text-3xl font-bold leading-[1.08] text-brand-plum sm:text-[40px]">
                Elegí tus cortes en el{" "}
                <span className="relative inline-block text-brand-green">
                  mostrador
                  <svg
                    viewBox="0 0 210 12"
                    fill="none"
                    aria-hidden="true"
                    className="pointer-events-none absolute -bottom-1.5 left-0 w-full"
                  >
                    <motion.path
                      d="M3 8.5C58 2.5 148 2.5 207 8"
                      stroke="#EDD43E"
                      strokeWidth="4.5"
                      strokeLinecap="round"
                      initial={{ pathLength: 0 }}
                      animate={{ pathLength: 1 }}
                      transition={{ duration: 0.8, ease: "easeOut" }}
                    />
                  </svg>
                </span>
              </h1>

              <p className="mt-2.5 text-[15px] leading-relaxed text-brand-plum/70">
                Media res, troceo, envasados al vacío, pollo, cerdo, embutidos y
                congelados listos para despachar a tu comercio o retirar en
                sucursal.
              </p>
            </div>

            {/* Buscador limpio a la derecha del encabezado */}
            <div className="relative flex h-10 w-full shrink-0 items-center rounded-full border border-brand-plum/15 bg-white px-4 transition-colors focus-within:border-brand-green lg:w-72">
              <label htmlFor="store-search" className="sr-only">
                Buscar productos
              </label>
              <svg
                className="h-4 w-4 shrink-0 text-brand-plum/50"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <circle cx="11" cy="11" r="8" />
                <path d="m21 21-4.3-4.3" />
              </svg>
              <input
                id="store-search"
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Buscar corte o caja..."
                className="h-full w-full bg-transparent px-2.5 text-sm font-medium text-brand-plum placeholder:text-brand-plum/45 focus:outline-none"
              />
              {search && (
                <button
                  type="button"
                  onClick={() => setSearch("")}
                  aria-label="Limpiar búsqueda"
                  className="inline-flex h-5 w-5 shrink-0 cursor-pointer items-center justify-center rounded-full bg-surface-soft text-brand-plum/60 transition-colors hover:text-brand-red"
                >
                  <svg
                    className="h-3 w-3"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M18 6 6 18" />
                    <path d="m6 6 12 12" />
                  </svg>
                </button>
              )}
            </div>
          </div>

          {/* 2. Barra de categorías a ancho completo con aire limpio */}
          <div className="mt-4 flex items-center gap-1.5 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:flex-wrap sm:overflow-visible sm:pb-0">
            {productCategories.map((category) => {
              const isActive = selectedCategory === category;
              return (
                <motion.button
                  key={category}
                  type="button"
                  whileTap={{ scale: 0.96 }}
                  onClick={() => setSelectedCategory(category)}
                  className={`relative inline-flex h-9 shrink-0 cursor-pointer items-center gap-1.5 rounded-full px-3.5 text-[13px] font-semibold transition-colors duration-200 ${
                    isActive
                      ? "text-white"
                      : "border border-brand-plum/12 bg-white text-brand-plum/80 hover:border-brand-green/50 hover:text-brand-green"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="store-category-pill"
                      transition={{
                        type: "spring",
                        stiffness: 360,
                        damping: 28,
                      }}
                      className="absolute inset-0 rounded-full bg-brand-green"
                    />
                  )}
                  <span className="relative z-10">{category}</span>
                  <span
                    className={`relative z-10 text-[11px] font-medium ${
                      isActive ? "text-white/80" : "text-brand-plum/45"
                    }`}
                  >
                    {categoryCounts[category] ?? 0}
                  </span>
                </motion.button>
              );
            })}
          </div>

          {/* 3. Barra horizontal de envío sin cargo debajo de las categorías (ancho completo, aireado y sin solapamientos) */}
          <div className="mt-3.5 flex flex-col gap-3 rounded-2xl border border-brand-plum/10 bg-white px-5 py-3 sm:flex-row sm:items-center sm:gap-6">
            <div className="shrink-0 text-[13px] font-semibold">
              {hasFreeShipping ? (
                <span className="inline-flex items-center gap-1.5 text-brand-green">
                  <span className="h-2 w-2 rounded-full bg-brand-green" />
                  ¡Envío refrigerado sin cargo desbloqueado!
                </span>
              ) : (
                <span className="text-brand-plum/85">
                  Faltan{" "}
                  <span className="font-bold text-brand-red">
                    {formatArs(remainingForFreeShipping)}
                  </span>{" "}
                  para envío sin cargo
                </span>
              )}
            </div>

            {/* Pista horizontal amplia con camión animado */}
            <div className="relative flex-1 pt-3 sm:pt-2">
              <div className="relative h-2 w-full overflow-hidden rounded-full bg-brand-plum/10">
                <motion.div
                  initial={false}
                  animate={{ width: `${freeShippingProgress}%` }}
                  transition={{
                    type: "spring",
                    stiffness: 180,
                    damping: 26,
                  }}
                  className="h-full rounded-full bg-brand-green"
                />
              </div>

              <motion.div
                initial={false}
                animate={{
                  left: `${Math.min(92, Math.max(0, freeShippingProgress - 4))}%`,
                }}
                transition={{
                  type: "spring",
                  stiffness: 180,
                  damping: 24,
                }}
                className="pointer-events-none absolute -top-2.5 sm:-top-3.5"
              >
                <MiniBrandedTruckSvg />
              </motion.div>

              <div
                aria-hidden="true"
                className={`absolute right-0 top-[5px] flex h-5 w-5 items-center justify-center rounded-full border-2 border-white sm:top-[1px] ${
                  hasFreeShipping
                    ? "bg-brand-green text-white"
                    : "bg-brand-plum/14 text-brand-plum/60"
                }`}
              >
                <svg
                  className="h-2.5 w-2.5"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M20 6 9 17l-5-5" />
                </svg>
              </div>
            </div>

            <div className="hidden shrink-0 items-center gap-2 sm:flex">
              <span
                className={`rounded-full px-2.5 py-0.5 text-xs font-bold ${
                  hasFreeShipping
                    ? "bg-brand-green text-white"
                    : "bg-brand-plum/8 text-brand-plum/70"
                }`}
              >
                {hasFreeShipping ? "Listo" : `${freeShippingProgress}%`}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Grilla creativa de tarjetas de mostrador (limpias y sin ojal suelto) */}
      <section className="bg-white py-8 sm:py-10">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          {filteredProducts.length === 0 ? (
            <div className="rounded-3xl border border-brand-plum/12 bg-surface-soft px-6 py-16 text-center">
              <h2 className="text-xl font-bold text-brand-plum">
                No encontramos cortes con esa búsqueda
              </h2>
              <p className="mt-2 text-sm text-brand-plum/70">
                Probá con otra categoría o limpiá el filtro para ver todo el
                mostrador.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory("Todas");
                  setSearch("");
                }}
                className="mt-6 inline-flex h-11 cursor-pointer items-center justify-center rounded-full bg-brand-green px-7 text-sm font-semibold text-white transition-colors hover:bg-[#05732E]"
              >
                Ver todo el catálogo
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-3 sm:gap-7 lg:grid-cols-3">
              {filteredProducts.map((product) => {
                const qty = getQuantity(product.id);
                return (
                  <motion.article
                    key={product.id}
                    layout
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    whileHover={{ y: -5 }}
                    transition={{ type: "spring", stiffness: 260, damping: 24 }}
                    className={`group relative flex flex-col overflow-hidden rounded-[18px] border bg-white transition-colors sm:rounded-[24px] ${
                      qty > 0
                        ? "border-brand-green/55 shadow-[0_8px_24px_rgba(20,25,35,0.06)]"
                        : "border-brand-plum/10 hover:border-brand-green/35 hover:shadow-[0_12px_30px_rgba(20,25,35,0.06)]"
                    }`}
                  >
                    {/* Escenario blanco limpio que toma un tinte verde suave de marca al pasar el cursor */}
                    <button
                      type="button"
                      onClick={() => setActiveProduct(product)}
                      aria-label={`Ver detalle de ${product.name}`}
                      className="relative aspect-[4/3] w-full cursor-pointer overflow-hidden border-b border-brand-plum/6 bg-white p-2.5 text-left transition-colors duration-300 ease-out group-hover:bg-[#DFF2E6] sm:p-4"
                    >
                      <div className="relative h-full w-full">
                        {!loadedImages[product.id] && (
                          <div
                            aria-hidden="true"
                            className="absolute inset-1 animate-pulse rounded-2xl bg-brand-plum/6"
                          />
                        )}
                        <Image
                          src={product.image}
                          alt={product.name}
                          fill
                          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 50vw, 33vw"
                          onLoad={() =>
                            setLoadedImages((prev) =>
                              prev[product.id]
                                ? prev
                                : { ...prev, [product.id]: true }
                            )
                          }
                          className={`object-contain transition-all duration-500 group-hover:scale-105 ${
                            loadedImages[product.id]
                              ? "opacity-100"
                              : "opacity-0"
                          }`}
                        />
                      </div>

                      {/* Etiqueta destacada redondeada */}
                      {product.badge && (
                        <span
                          className={`absolute left-2 top-2 rounded-full px-2 py-0.5 text-[10px] font-bold sm:left-3.5 sm:top-3.5 sm:px-3 sm:py-1 sm:text-[11px] ${
                            badgeToneClasses[product.badgeTone ?? "green"]
                          }`}
                        >
                          {product.badge}
                        </span>
                      )}

                      {/* Sello discreto si ya está en el pedido */}
                      {qty > 0 && (
                        <motion.span
                          initial={{ scale: 0.7, opacity: 0 }}
                          animate={{ scale: 1, opacity: 1 }}
                          className="absolute right-2 top-2 inline-flex items-center rounded-full bg-brand-green px-2 py-0.5 text-[10px] font-semibold text-white sm:right-3.5 sm:top-3.5 sm:px-2.5 sm:py-1 sm:text-[11px]"
                        >
                          {qty}
                          <span className="hidden sm:inline">&nbsp;en pedido</span>
                        </motion.span>
                      )}

                      <span className="absolute bottom-3 right-3.5 hidden items-center rounded-full bg-white/95 px-3 py-1 text-[11px] font-semibold text-brand-plum opacity-0 shadow-xs transition-opacity duration-200 group-hover:opacity-100 sm:inline-flex">
                        Ver detalle
                      </span>
                    </button>

                    {/* Cuerpo limpio sobre blanco */}
                    <div className="flex flex-1 flex-col justify-between p-3 sm:p-5">
                      <div>
                        <p className="truncate text-[11px] font-semibold text-brand-green sm:text-xs">
                          {product.category} · {product.unit}
                        </p>
                        <h2 className="mt-0.5 line-clamp-2 text-[14px] font-bold leading-snug text-brand-plum sm:mt-1 sm:line-clamp-none sm:text-xl">
                          <button
                            type="button"
                            onClick={() => setActiveProduct(product)}
                            className="cursor-pointer text-left transition-colors hover:text-brand-green"
                          >
                            {product.name}
                          </button>
                        </h2>
                        <p className="mt-2 hidden line-clamp-2 text-sm leading-relaxed text-brand-plum/70 sm:block">
                          {product.description}
                        </p>
                      </div>

                      {/* Pie con precio mayorista y acción */}
                      <div className="mt-3 flex flex-col gap-2.5 border-t border-brand-plum/10 pt-2.5 sm:mt-5 sm:flex-row sm:items-center sm:justify-between sm:gap-3 sm:pt-4">
                        <div>
                          <p className="text-[10px] font-medium text-brand-plum/55 sm:text-[11px]">
                            Precio mayorista
                          </p>
                          <p className="text-[16px] font-bold text-brand-plum sm:text-xl">
                            {formatArs(product.price)}
                          </p>
                        </div>

                        {qty === 0 ? (
                          <motion.button
                            type="button"
                            whileTap={{ scale: 0.95 }}
                            onClick={() => addItem(product, 1)}
                            className="inline-flex h-9 w-full cursor-pointer items-center justify-center rounded-full bg-brand-green px-3 text-xs font-semibold text-white transition-colors hover:bg-[#05732E] sm:h-10 sm:w-auto sm:px-5 sm:text-sm"
                          >
                            <span>Agregar</span>
                          </motion.button>
                        ) : (
                          <div className="inline-flex h-9 w-full items-center justify-between rounded-full border-2 border-brand-green bg-white px-1 sm:h-10 sm:w-auto sm:justify-center">
                            <button
                              type="button"
                              onClick={() =>
                                updateQuantity(product.id, qty - 1)
                              }
                              aria-label={`Quitar uno de ${product.name}`}
                              className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full text-base font-bold text-brand-plum transition-colors hover:bg-surface-soft hover:text-brand-red"
                            >
                              −
                            </button>
                            <span className="min-w-[28px] text-center text-sm font-bold text-brand-green">
                              {qty}
                            </span>
                            <button
                              type="button"
                              onClick={() =>
                                updateQuantity(product.id, qty + 1)
                              }
                              aria-label={`Sumar uno de ${product.name}`}
                              className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full text-base font-bold text-brand-plum transition-colors hover:bg-surface-soft hover:text-brand-green"
                            >
                              +
                            </button>
                          </div>
                        )}
                      </div>
                    </div>
                  </motion.article>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* Modal de vista rápida de producto */}
      <AnimatePresence>
        {activeProduct && (() => {
          const modalQty = getQuantity(activeProduct.id);
          const waHref = `https://wa.me/541162361106?text=${encodeURIComponent(
            `Hola Granja 2 Cuñados, quiero consultar disponibilidad y precio mayorista de ${activeProduct.name} (${activeProduct.unit}).`
          )}`;
          return (
            <motion.div
              key="product-quick-view"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setActiveProduct(null)}
              className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4 backdrop-blur-[2px]"
            >
              <motion.div
                role="dialog"
                aria-modal="true"
                aria-labelledby="quick-view-title"
                initial={{ opacity: 0, scale: 0.96, y: 12 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96, y: 12 }}
                transition={{ type: "spring", stiffness: 320, damping: 28 }}
                onClick={(e) => e.stopPropagation()}
                className="relative grid max-h-[90svh] w-full max-w-2xl overflow-y-auto rounded-[28px] bg-white sm:max-h-none sm:grid-cols-2 sm:overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() => setActiveProduct(null)}
                  aria-label="Cerrar vista rápida"
                  className="absolute right-3.5 top-3.5 z-10 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-white/95 text-brand-plum transition-colors hover:bg-brand-green hover:text-white"
                >
                  <svg
                    className="h-4 w-4"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M18 6 6 18" />
                    <path d="m6 6 12 12" />
                  </svg>
                </button>

                <div className="relative aspect-[16/10] bg-[#F5F3EC] p-4 sm:aspect-auto sm:min-h-[340px] sm:p-6">
                  <div className="relative h-full w-full">
                    <Image
                      src={activeProduct.image}
                      alt={activeProduct.name}
                      fill
                      sizes="(max-width: 640px) 100vw, 340px"
                      className="object-contain"
                    />
                  </div>
                  {activeProduct.badge && (
                    <span
                      className={`absolute left-3.5 top-3.5 rounded-full px-3 py-1 text-[11px] font-bold ${
                        badgeToneClasses[activeProduct.badgeTone ?? "green"]
                      }`}
                    >
                      {activeProduct.badge}
                    </span>
                  )}
                </div>

                <div className="flex flex-col justify-between p-6">
                  <div>
                    <span className="inline-flex items-center rounded-full bg-[#FAF9F5] px-3 py-1 text-xs font-semibold text-brand-green">
                      {activeProduct.category}
                    </span>
                    <h2
                      id="quick-view-title"
                      className="mt-3 text-2xl font-bold leading-snug text-brand-plum"
                    >
                      {activeProduct.name}
                    </h2>
                    <p className="mt-1 text-xs font-semibold text-brand-plum/60">
                      Presentación: {activeProduct.unit}
                    </p>
                    <p className="mt-3.5 text-sm leading-relaxed text-brand-plum/80">
                      {activeProduct.description}
                    </p>
                  </div>

                  <div className="mt-6 border-t border-dashed border-brand-plum/18 pt-4">
                    <div className="flex items-end justify-between gap-3">
                      <div>
                        <p className="text-[11px] font-medium text-brand-plum/55">
                          Precio mayorista
                        </p>
                        <p className="text-2xl font-bold text-brand-plum">
                          {formatArs(activeProduct.price)}
                        </p>
                      </div>

                      {modalQty === 0 ? (
                        <button
                          type="button"
                          onClick={() => addItem(activeProduct, 1)}
                          className="inline-flex h-10 cursor-pointer items-center justify-center rounded-full bg-brand-green px-5 text-sm font-semibold text-white transition-colors hover:bg-[#05732E]"
                        >
                          Agregar al pedido
                        </button>
                      ) : (
                        <div className="inline-flex h-10 items-center rounded-full border-2 border-brand-green bg-white px-1">
                          <button
                            type="button"
                            onClick={() =>
                              updateQuantity(activeProduct.id, modalQty - 1)
                            }
                            aria-label={`Quitar uno de ${activeProduct.name}`}
                            className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full text-base font-bold text-brand-plum transition-colors hover:bg-surface-soft hover:text-brand-red"
                          >
                            −
                          </button>
                          <span className="min-w-[28px] text-center text-sm font-bold text-brand-green">
                            {modalQty}
                          </span>
                          <button
                            type="button"
                            onClick={() =>
                              updateQuantity(activeProduct.id, modalQty + 1)
                            }
                            aria-label={`Sumar uno de ${activeProduct.name}`}
                            className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full text-base font-bold text-brand-plum transition-colors hover:bg-surface-soft hover:text-brand-green"
                          >
                            +
                          </button>
                        </div>
                      )}
                    </div>

                    <a
                      href={waHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-full border border-brand-plum/15 bg-[#FAF9F5] px-4 py-2.5 text-xs font-semibold text-brand-plum transition-colors hover:border-brand-green hover:text-brand-green"
                    >
                      Consultar stock de este corte por WhatsApp →
                    </a>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          );
        })()}
      </AnimatePresence>

      {/* Barra inferior de pedido: visible solo en móvil (en desktop el carrito sticky + subtotal están siempre visibles arriba) */}
      <AnimatePresence>
        {totalItems > 0 && (
          <motion.div
            initial={{ y: 72, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 72, opacity: 0 }}
            transition={{ type: "spring", stiffness: 280, damping: 26 }}
            className="fixed bottom-4 left-1/2 z-40 w-[calc(100%-1.5rem)] max-w-md -translate-x-1/2 sm:hidden"
          >
            <div className="flex items-center justify-between gap-3 rounded-full bg-brand-green py-2 pl-3 pr-2 text-white">
              <div className="flex min-w-0 items-center gap-2.5">
                <span className="flex h-9 min-w-9 shrink-0 items-center justify-center rounded-full bg-white/18 px-2 text-sm font-bold text-white">
                  {totalItems}
                </span>
                <div className="min-w-0">
                  <p className="text-sm font-bold leading-tight text-white">
                    {formatArs(subtotal)}
                  </p>
                  <p className="truncate text-[11px] font-medium text-white/85">
                    {hasFreeShipping
                      ? "Envío sin cargo desbloqueado"
                      : `Faltan ${formatArs(remainingForFreeShipping)}`}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={openCart}
                className="inline-flex h-9 shrink-0 cursor-pointer items-center justify-center gap-1 rounded-full bg-white px-4 text-xs font-bold text-brand-green transition-colors hover:bg-brand-yellow hover:text-brand-plum"
              >
                <span>Ver pedido</span>
                <span aria-hidden="true">→</span>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </PageShell>
  );
}
