"use client";

import Link from "next/link";
import { useState } from "react";
import { blogPosts, formatBlogDate } from "@/data/blog";

export default function AdminContenidosPage() {
  const [bannerText, setBannerText] = useState(
    "Envíos sin cargo desde $150.000 · La Matanza, Moreno, Merlo, Luján, Caseros, Pilar, Zona Norte, San Miguel y Buenos Aires."
  );
  const [savedNotice, setSavedNotice] = useState(false);
  const [draftSlugs, setDraftSlugs] = useState<Record<string, boolean>>({});

  function togglePostStatus(slug: string) {
    setDraftSlugs((prev) => ({ ...prev, [slug]: !prev[slug] }));
  }

  return (
    <div className="mx-auto max-w-7xl space-y-6">
      {/* Editor simulado de la barra verde de novedades */}
      <div className="rounded-[24px] border border-brand-plum/10 bg-white p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-base font-bold text-brand-plum">
              Barra superior de novedades
            </h2>
            <p className="text-xs text-brand-plum/60">
              Editá el texto para previsualizar cómo se ve en la web pública
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              setSavedNotice(true);
              setTimeout(() => setSavedNotice(false), 2500);
            }}
            className="h-9 cursor-pointer rounded-full bg-brand-green px-5 text-xs font-semibold text-white transition-colors hover:bg-[#05732E]"
          >
            {savedNotice ? "Guardado (demo) ✓" : "Guardar anuncio"}
          </button>
        </div>

        {/* Vista previa en vivo */}
        <div className="mt-4 overflow-hidden rounded-2xl bg-brand-green px-4 py-2.5 text-center text-xs font-medium text-white">
          {bannerText}
        </div>

        <input
          type="text"
          value={bannerText}
          onChange={(e) => setBannerText(e.target.value)}
          aria-label="Texto de la barra superior de novedades"
          className="mt-3 h-10 w-full rounded-full border border-brand-plum/15 bg-[#FAF9F5] px-4 text-xs font-medium text-brand-plum focus:border-brand-green focus:bg-white focus:outline-none"
        />
      </div>

      {/* Gestión de los 16 artículos reales del Blog */}
      <div className="rounded-[24px] border border-brand-plum/10 bg-white p-6">
        <div className="flex flex-wrap items-center justify-between gap-3 pb-4">
          <div>
            <h2 className="text-base font-bold text-brand-plum">
              Artículos del Blog ({blogPosts.length} notas)
            </h2>
            <p className="text-xs text-brand-plum/60">
              Sincronizados con la sección pública `/blog`
            </p>
          </div>
          <Link
            href="/blog"
            className="inline-flex h-9 items-center rounded-full border border-brand-plum/15 px-4 text-xs font-semibold text-brand-plum transition-colors hover:border-brand-green hover:text-brand-green"
          >
            Ver blog público ↗
          </Link>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[720px] text-left text-sm">
            <thead>
              <tr className="border-b border-brand-plum/10 text-xs font-semibold text-brand-plum/55">
                <th className="pb-3 pr-4">Artículo</th>
                <th className="pb-3 pr-4">Categoría</th>
                <th className="pb-3 pr-4">Publicación</th>
                <th className="pb-3 pr-4">Estado</th>
                <th className="pb-3 text-right">Acciones</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-brand-plum/8">
              {blogPosts.map((post) => {
                const isDraft = Boolean(draftSlugs[post.slug]);
                return (
                  <tr key={post.slug} className="hover:bg-[#FAF9F5]/70">
                    <td className="py-3 pr-4 font-semibold text-brand-plum">
                      {post.title}
                    </td>
                    <td className="py-3 pr-4 text-xs font-semibold text-brand-green">
                      {post.category}
                    </td>
                    <td className="py-3 pr-4 text-xs text-brand-plum/65">
                      {formatBlogDate(post.publishedAt)}
                    </td>
                    <td className="py-3 pr-4">
                      <span
                        className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${
                          isDraft
                            ? "bg-brand-yellow/40 text-brand-plum"
                            : "bg-brand-green/15 text-brand-green"
                        }`}
                      >
                        {isDraft ? "Borrador" : "Publicado"}
                      </span>
                    </td>
                    <td className="py-3 text-right">
                      <div className="inline-flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => togglePostStatus(post.slug)}
                          className="h-8 cursor-pointer rounded-full border border-brand-plum/15 bg-[#FAF9F5] px-3 text-xs font-semibold text-brand-plum transition-colors hover:border-brand-green hover:text-brand-green"
                        >
                          {isDraft ? "Publicar" : "Pasar a borrador"}
                        </button>
                        <Link
                          href={`/blog/${post.slug}`}
                          className="inline-flex h-8 items-center rounded-full bg-brand-green px-3 text-xs font-semibold text-white transition-colors hover:bg-[#05732E]"
                        >
                          Ver
                        </Link>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
