"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { motion } from "motion/react";
import { PageShell } from "@/components/PageShell";
import {
  blogCategories,
  blogPosts,
  formatBlogDate,
  type BlogCategory,
} from "@/data/blog";

export default function BlogPage() {
  const [selectedCategory, setSelectedCategory] =
    useState<BlogCategory>("Todas");
  const [search, setSearch] = useState("");

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { Todas: blogPosts.length };
    for (const post of blogPosts) {
      counts[post.category] = (counts[post.category] ?? 0) + 1;
    }
    return counts;
  }, []);

  const filteredPosts = useMemo(() => {
    const q = search.trim().toLowerCase();
    return blogPosts.filter((post) => {
      const matchesCategory =
        selectedCategory === "Todas" || post.category === selectedCategory;
      const matchesQuery =
        q === "" ||
        post.title.toLowerCase().includes(q) ||
        post.excerpt.toLowerCase().includes(q) ||
        post.category.toLowerCase().includes(q);
      return matchesCategory && matchesQuery;
    });
  }, [selectedCategory, search]);

  const showFeatured =
    selectedCategory === "Todas" &&
    search.trim() === "" &&
    filteredPosts.length > 0;
  const featuredPost = showFeatured ? filteredPosts[0] : null;
  const gridPosts = showFeatured ? filteredPosts.slice(1) : filteredPosts;

  return (
    <PageShell>
      {/* Cabecera editorial limpia con categorías y buscador en la misma barra */}
      <section className="relative overflow-hidden border-b border-brand-plum/8 bg-[#FAF9F5] pb-7 pt-6 sm:pb-8 sm:pt-10">
        <div
          aria-hidden="true"
          className="hero-dot-grid pointer-events-none absolute inset-0 opacity-40"
        />

        <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
            <div className="max-w-2xl">
              <div className="flex items-center gap-2.5">
                <span
                  aria-hidden="true"
                  className="h-1.5 w-7 rounded-full bg-brand-green"
                />
                <span className="text-sm font-semibold text-brand-green">
                  Blog de Granja 2 Cuñados
                </span>
              </div>

              <h1 className="mt-3 text-3xl font-bold leading-[1.08] text-brand-plum sm:text-[44px]">
                Cortes, hacienda y{" "}
                <span className="relative inline-block text-brand-green">
                  consejos
                  <svg
                    viewBox="0 0 180 12"
                    fill="none"
                    aria-hidden="true"
                    className="pointer-events-none absolute -bottom-1.5 left-0 w-full"
                  >
                    <motion.path
                      d="M3 8.5C48 2.5 132 2.5 177 8"
                      stroke="#EDD43E"
                      strokeWidth="4.4"
                      strokeLinecap="round"
                      initial={{ pathLength: 0 }}
                      animate={{ pathLength: 1 }}
                      transition={{
                        duration: 0.75,
                        delay: 0.15,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                    />
                  </svg>
                </span>{" "}
                para tu negocio
              </h1>

              <p className="mt-3 text-[15px] leading-relaxed text-brand-plum/72 sm:text-base">
                Guías prácticas para carnicerías, gastronomía y productores:
                cortes tendencia, envasado al vacío y mercado ganadero.
              </p>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 12, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.55, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="hidden shrink-0 md:block"
            >
              <Image
                src="/images/blog-rooster.jpg"
                alt="Gallo de Granja 2 Cuñados tomando mate y leyendo el blog"
                width={210}
                height={220}
                priority
                className="h-auto w-[170px] select-none mix-blend-multiply lg:w-[195px]"
              />
            </motion.div>
          </div>

          {/* Barra unificada: categorías a la izquierda + buscador compacto a la derecha */}
          <div className="mt-7 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex items-center gap-1.5 overflow-x-auto pb-1 lg:overflow-visible lg:pb-0">
              {blogCategories.map((category) => {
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
                        layoutId="blog-cat-pill"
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

            <div className="relative flex h-9 w-full shrink-0 items-center rounded-full border border-brand-plum/15 bg-white px-3.5 transition-colors focus-within:border-brand-green lg:w-64">
              <label htmlFor="blog-search" className="sr-only">
                Buscar artículos
              </label>
              <svg
                className="h-3.5 w-3.5 shrink-0 text-brand-plum/50"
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
                id="blog-search"
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Buscar nota o corte..."
                className="h-full w-full bg-transparent px-2.5 text-[13px] font-medium text-brand-plum placeholder:text-brand-plum/45 focus:outline-none"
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
        </div>
      </section>

      {/* Listado de artículos */}
      <section className="bg-white py-12 sm:py-16">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          {filteredPosts.length === 0 ? (
            <div className="rounded-[28px] border border-brand-plum/10 bg-[#FAF9F5] px-6 py-16 text-center">
              <h2 className="text-xl font-bold text-brand-plum">
                No encontramos artículos con esa búsqueda
              </h2>
              <p className="mt-2 text-sm text-brand-plum/70">
                Probá con otra palabra clave o volvé a ver todas las notas.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory("Todas");
                  setSearch("");
                }}
                className="mt-6 inline-flex h-11 cursor-pointer items-center justify-center rounded-full bg-brand-green px-7 text-sm font-semibold text-white transition-colors hover:bg-[#05732E]"
              >
                Ver todos los artículos
              </button>
            </div>
          ) : (
            <>
              {/* Artículo destacado principal */}
              {featuredPost && (
                <Link
                  href={`/blog/${featuredPost.slug}`}
                  className="group mb-10 grid overflow-hidden rounded-[28px] border border-brand-plum/10 bg-[#FAF9F5] transition-all duration-300 hover:border-brand-green/40 lg:grid-cols-12"
                >
                  <div className="relative aspect-[16/10] overflow-hidden bg-white lg:col-span-6 lg:aspect-auto lg:min-h-[340px]">
                    <Image
                      src={featuredPost.image}
                      alt={featuredPost.title}
                      fill
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                      preload
                    />
                  </div>

                  <div className="flex flex-col justify-between p-7 sm:p-9 lg:col-span-6">
                    <div>
                      <div className="flex flex-wrap items-center gap-2.5 text-xs font-semibold">
                        <span className="rounded-full bg-brand-green px-3 py-1 text-white">
                          {featuredPost.category}
                        </span>
                        <span className="text-brand-plum/55">
                          {formatBlogDate(featuredPost.publishedAt)}
                        </span>
                        <span className="text-brand-plum/40">·</span>
                        <span className="text-brand-plum/55">
                          {featuredPost.readTimeMinutes} min de lectura
                        </span>
                      </div>

                      <h2 className="mt-4 text-2xl font-bold leading-snug text-brand-plum transition-colors group-hover:text-brand-green sm:text-3xl">
                        {featuredPost.title}
                      </h2>

                      <p className="mt-3 text-[15px] leading-relaxed text-brand-plum/72">
                        {featuredPost.excerpt}
                      </p>
                    </div>

                    <div className="mt-6 flex items-center justify-between border-t border-brand-plum/10 pt-4">
                      <span className="text-sm font-semibold text-brand-green">
                        Leer artículo completo
                      </span>
                      <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-brand-green transition-all duration-300 group-hover:bg-brand-green group-hover:text-white">
                        <svg
                          className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2.4"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          aria-hidden="true"
                        >
                          <path d="M5 12h14" />
                          <path d="m12 5 7 7-7 7" />
                        </svg>
                      </span>
                    </div>
                  </div>
                </Link>
              )}

              {/* Grilla de 3 columnas */}
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {gridPosts.map((post) => (
                  <Link
                    key={post.slug}
                    href={`/blog/${post.slug}`}
                    className="group flex flex-col overflow-hidden rounded-[24px] border border-brand-plum/10 bg-[#FAF9F5] transition-all duration-300 hover:-translate-y-1 hover:border-brand-green/40 hover:bg-white"
                  >
                    <div className="relative aspect-[16/10] w-full overflow-hidden bg-white">
                      <Image
                        src={post.image}
                        alt={post.title}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        className="object-cover transition-transform duration-700 ease-out group-hover:scale-106"
                      />
                    </div>

                    <div className="flex flex-1 flex-col justify-between p-6">
                      <div>
                        <div className="flex items-center justify-between gap-2 text-xs font-semibold">
                          <span className="text-brand-green">
                            {post.category}
                          </span>
                          <span className="text-brand-plum/50">
                            {post.readTimeMinutes} min
                          </span>
                        </div>

                        <h3 className="mt-2.5 text-lg font-bold leading-snug text-brand-plum transition-colors group-hover:text-brand-green">
                          {post.title}
                        </h3>

                        <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-brand-plum/70">
                          {post.excerpt}
                        </p>
                      </div>

                      <div className="mt-5 flex items-center justify-between border-t border-brand-plum/8 pt-3.5 text-xs font-semibold">
                        <span className="text-brand-plum/50">
                          {formatBlogDate(post.publishedAt)}
                        </span>
                        <span className="text-brand-green">Leer nota →</span>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </>
          )}
        </div>
      </section>
    </PageShell>
  );
}
