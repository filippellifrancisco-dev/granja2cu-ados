"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useRef, useState } from "react";
import { motion } from "motion/react";
import { useCart } from "@/context/CartContext";
import {
  catalogProducts,
  formatArs,
  productCategories,
  type ProductCategory,
} from "@/data/catalog";

const badgeToneClasses = {
  green: "bg-brand-green text-white",
  red: "bg-brand-red text-white",
  yellow: "bg-brand-yellow text-brand-plum",
};

export function CatalogCarouselSection() {
  const [selectedCategory, setSelectedCategory] =
    useState<ProductCategory>("Todas");
  const trackRef = useRef<HTMLDivElement | null>(null);
  const { items, addItem, updateQuantity } = useCart();

  const filteredProducts = useMemo(() => {
    if (selectedCategory !== "Todas") {
      return catalogProducts.filter((p) => p.category === selectedCategory);
    }
    // Selección equilibrada de 12 productos representando todas las categorías
    const featured: typeof catalogProducts = [];
    const seen = new Set<string>();
    const categoriesOrder = productCategories.filter((c) => c !== "Todas");

    for (const cat of categoriesOrder) {
      const catItems = catalogProducts.filter((p) => p.category === cat);
      for (const item of catItems.slice(0, 2)) {
        if (!seen.has(item.id) && featured.length < 12) {
          featured.push(item);
          seen.add(item.id);
        }
      }
    }
    for (const item of catalogProducts) {
      if (featured.length >= 12) break;
      if (!seen.has(item.id)) {
        featured.push(item);
        seen.add(item.id);
      }
    }
    return featured;
  }, [selectedCategory]);

  function getQuantity(productId: string) {
    return items.find((i) => i.product.id === productId)?.quantity ?? 0;
  }

  function handleSelectCategory(category: ProductCategory) {
    setSelectedCategory(category);
    trackRef.current?.scrollTo({ left: 0, behavior: "smooth" });
  }

  function scrollCarousel(direction: "prev" | "next") {
    const el = trackRef.current;
    if (!el) return;
    const step = Math.max(300, Math.round(el.clientWidth * 0.78));
    el.scrollBy({
      left: direction === "next" ? step : -step,
      behavior: "smooth",
    });
  }

  return (
    <section
      aria-labelledby="home-catalog-carousel-heading"
      className="bg-white py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Encabezado + controles de navegación */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end"
        >
          <div className="max-w-xl">
            <h2
              id="home-catalog-carousel-heading"
              className="text-3xl font-bold leading-[1.1] text-brand-plum sm:text-4xl"
            >
              Conocé nuestros{" "}
              <span className="relative inline-block text-brand-green">
                productos mayoristas
                <svg
                  viewBox="0 0 260 12"
                  fill="none"
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-1.5 left-0 w-full"
                >
                  <motion.path
                    d="M3 8.5C72 2.5 188 2.5 257 8"
                    stroke="#EDD43E"
                    strokeWidth="4.2"
                    strokeLinecap="round"
                    initial={{ pathLength: 0 }}
                    whileInView={{ pathLength: 1 }}
                    viewport={{ once: true, amount: 0.5 }}
                    transition={{
                      duration: 0.75,
                      delay: 0.15,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  />
                </svg>
              </span>
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-brand-plum/70">
              Explorá por categoría y sumá cortes directo a tu pedido mayorista.
            </p>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => scrollCarousel("prev")}
              aria-label="Ver productos anteriores"
              className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-brand-plum/15 bg-white text-brand-plum transition-colors hover:border-brand-green hover:bg-brand-green hover:text-white"
            >
              <svg
                className="h-4 w-4"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.3"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="m15 18-6-6 6-6" />
              </svg>
            </button>
            <button
              type="button"
              onClick={() => scrollCarousel("next")}
              aria-label="Ver siguientes productos"
              className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-brand-plum/15 bg-white text-brand-plum transition-colors hover:border-brand-green hover:bg-brand-green hover:text-white"
            >
              <svg
                className="h-4 w-4"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.3"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="m9 18 6-6-6-6" />
              </svg>
            </button>

            <Link
              href="/tienda"
              className="ml-1 inline-flex h-10 items-center justify-center gap-1.5 rounded-full bg-brand-green px-5 text-sm font-semibold text-white transition-colors hover:bg-[#05732E]"
            >
              <span>Ver catálogo</span>
              <span aria-hidden="true">→</span>
            </Link>
          </div>
        </motion.div>

        {/* Filtros por categoría coherentes con la tienda */}
        <div className="mt-7 flex items-center gap-2 overflow-x-auto pb-2 lg:overflow-visible lg:pb-0">
          {productCategories.map((category) => {
            const isActive = selectedCategory === category;
            return (
              <motion.button
                key={category}
                type="button"
                whileTap={{ scale: 0.96 }}
                onClick={() => handleSelectCategory(category)}
                className={`relative inline-flex h-9 shrink-0 cursor-pointer items-center rounded-full px-4 text-[13px] font-semibold transition-colors duration-200 ${
                  isActive
                    ? "text-white"
                    : "border border-brand-plum/12 bg-[#FAF9F5] text-brand-plum/80 hover:border-brand-green/50 hover:text-brand-green"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="home-carousel-cat-pill"
                    transition={{
                      type: "spring",
                      stiffness: 360,
                      damping: 28,
                    }}
                    className="absolute inset-0 rounded-full bg-brand-green"
                  />
                )}
                <span className="relative z-10">{category}</span>
              </motion.button>
            );
          })}
        </div>

        {/* Pista del carrusel horizontal con scroll snap suave */}
        <div className="relative mt-8">
          <div
            ref={trackRef}
            className="flex snap-x snap-mandatory gap-5 overflow-x-auto overflow-y-hidden overscroll-x-contain scroll-smooth pb-4 pt-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
          {filteredProducts.map((product, index) => {
            const qty = getQuantity(product.id);
            return (
              <motion.article
                key={product.id}
                initial={{ opacity: 0, scale: 0.97 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.4,
                  delay: Math.min(index, 5) * 0.05,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className={`group flex w-[285px] shrink-0 snap-start flex-col overflow-hidden rounded-[24px] border bg-white transition-colors sm:w-[310px] ${
                  qty > 0
                    ? "border-brand-green/55 shadow-[0_8px_24px_rgba(7,141,57,0.08)]"
                    : "border-brand-plum/10 hover:border-brand-green/35 hover:shadow-[0_12px_30px_rgba(20,25,35,0.06)]"
                }`}
              >
                {/* Escenario blanco limpio que toma un tinte verde suave de marca al pasar el cursor */}
                <div className="relative aspect-[4/3] overflow-hidden border-b border-brand-plum/6 bg-white p-4 transition-colors duration-300 ease-out group-hover:bg-[#DFF2E6]">
                  <div className="relative h-full w-full">
                    <Image
                      src={product.image}
                      alt={product.name}
                      fill
                      sizes="320px"
                      className="object-contain transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>

                  {product.badge && (
                    <span
                      className={`absolute left-3 top-3 rounded-full px-3 py-1 text-[11px] font-bold ${
                        badgeToneClasses[product.badgeTone ?? "green"]
                      }`}
                    >
                      {product.badge}
                    </span>
                  )}

                  {qty > 0 && (
                    <span className="absolute right-3 top-3 inline-flex items-center rounded-full bg-brand-green px-2.5 py-0.5 text-[11px] font-semibold text-white">
                      {qty} en pedido
                    </span>
                  )}
                </div>

                {/* Detalle + acción rápida de carrito */}
                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <p className="text-xs font-semibold text-brand-green">
                      {product.category} · {product.unit}
                    </p>
                    <h3 className="mt-1 text-lg font-bold leading-snug text-brand-plum">
                      {product.name}
                    </h3>
                    <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-brand-plum/70">
                      {product.description}
                    </p>
                  </div>

                  <div className="mt-4 flex items-center justify-between gap-3 border-t border-brand-plum/10 pt-3.5">
                    <div>
                      <p className="text-[11px] font-medium text-brand-plum/55">
                        Mayorista
                      </p>
                      <p className="text-lg font-bold text-brand-plum">
                        {formatArs(product.price)}
                      </p>
                    </div>

                    {qty === 0 ? (
                      <motion.button
                        type="button"
                        whileTap={{ scale: 0.95 }}
                        onClick={() => addItem(product, 1)}
                        className="inline-flex h-9 cursor-pointer items-center justify-center rounded-full bg-brand-green px-4 text-xs font-semibold text-white transition-colors hover:bg-[#05732E]"
                      >
                        Agregar
                      </motion.button>
                    ) : (
                      <div className="inline-flex h-9 items-center rounded-full border-2 border-brand-green bg-white px-1">
                        <button
                          type="button"
                          onClick={() => updateQuantity(product.id, qty - 1)}
                          aria-label={`Quitar uno de ${product.name}`}
                          className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-full text-sm font-bold text-brand-plum transition-colors hover:bg-surface-soft hover:text-brand-red"
                        >
                          −
                        </button>
                        <span className="min-w-[24px] text-center text-xs font-bold text-brand-green">
                          {qty}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateQuantity(product.id, qty + 1)}
                          aria-label={`Sumar uno de ${product.name}`}
                          className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-full text-sm font-bold text-brand-plum transition-colors hover:bg-surface-soft hover:text-brand-green"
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

            {/* Tarjeta final de cierre hacia el catálogo completo */}
            <Link
              href="/tienda"
              className="group flex w-[260px] shrink-0 snap-start flex-col justify-between overflow-hidden rounded-[24px] bg-brand-green p-6 text-white transition-colors hover:bg-[#05732E] sm:w-[280px]"
            >
              <div>
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/15 text-lg font-bold text-white transition-transform duration-300 group-hover:translate-x-1">
                  →
                </span>
                <p className="mt-5 text-xs font-semibold text-brand-yellow">
                  Catálogo mayorista completo
                </p>
                <h3 className="mt-1.5 text-2xl font-bold leading-snug">
                  Ver los {catalogProducts.length} productos disponibles
                </h3>
                <p className="mt-2.5 text-xs leading-relaxed text-white/80">
                  Filtrá por categoría, buscá por corte y armá tu pedido con
                  envío sin cargo desde $150.000.
                </p>
              </div>

              <span className="mt-6 inline-flex h-10 w-fit items-center justify-center gap-1.5 rounded-full bg-white px-5 text-xs font-bold text-brand-green transition-transform duration-200 group-hover:scale-[1.02]">
                <span>Ir al catálogo</span>
                <span aria-hidden="true">→</span>
              </span>
            </Link>
          </div>

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 hidden w-12 bg-gradient-to-l from-white to-transparent lg:block"
          />
        </div>
      </div>
    </section>
  );
}
