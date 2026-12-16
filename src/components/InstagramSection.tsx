"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { siteContent } from "@/data/site-content";

interface InstagramPostItem {
  id: string;
  image: string;
  caption: string;
  dateLabel: string;
  mediaType: "reel" | "post";
  href: string;
}

// Publicaciones reales de @granja2cunados guardadas localmente como fallback permanente
const instagramPosts: InstagramPostItem[] = [
  {
    id: "Df8StV0hf8o",
    image: "/images/instagram/post-1.jpg",
    caption: "Cámara frigorífica y despacho diario de media res para comercios.",
    dateLabel: "19 nov",
    mediaType: "reel",
    href: "https://www.instagram.com/granja2cunados/reel/Df8StV0hf8o/",
  },
  {
    id: "Dfm6TfJt7CF",
    image: "/images/instagram/post-2.jpg",
    caption: "Selección de asado y cortes mayoristas listos para repartir.",
    dateLabel: "11 nov",
    mediaType: "reel",
    href: "https://www.instagram.com/granja2cunados/reel/Dfm6TfJt7CF/",
  },
  {
    id: "DfPo0_fFrOH",
    image: "/images/instagram/post-3.jpg",
    caption: "Troceo cuidado en planta con control de frío y trazabilidad.",
    dateLabel: "2 nov",
    mediaType: "post",
    href: "https://www.instagram.com/granja2cunados/p/DfPo0_fFrOH/",
  },
  {
    id: "DeR1ulzlh3w",
    image: "/images/instagram/post-4.jpg",
    caption: "Hay mucho más detrás de una buena carne · Granja 2 Cuñados.",
    dateLabel: "9 oct",
    mediaType: "post",
    href: "https://www.instagram.com/granja2cunados/p/DeR1ulzlh3w/",
  },
  {
    id: "Dd2ILJ7ll0X",
    image: "/images/instagram/post-5.jpg",
    caption: "Cortes frescos seleccionados uno por uno para tu mostrador.",
    dateLabel: "28 sep",
    mediaType: "post",
    href: "https://www.instagram.com/granja2cunados/p/Dd2ILJ7ll0X/",
  },
  {
    id: "Ddrz3hvlv8l",
    image: "/images/instagram/post-6.jpg",
    caption: "Matambre y cortes especiales de calidad constante todo el año.",
    dateLabel: "24 sep",
    mediaType: "post",
    href: "https://www.instagram.com/granja2cunados/p/Ddrz3hvlv8l/",
  },
];

export function InstagramSection() {
  return (
    <section
      aria-labelledby="home-instagram-heading"
      className="bg-white py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Encabezado con entrada suave y subrayado animado */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end"
        >
          <div>
            <a
              href={siteContent.contact.socials.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm font-semibold text-brand-green transition-opacity hover:opacity-80"
            >
              <svg
                className="h-4 w-4"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
              </svg>
              <span>@granja2cunados</span>
            </a>

            <h2
              id="home-instagram-heading"
              className="mt-2 text-3xl font-bold leading-[1.1] text-brand-plum sm:text-4xl"
            >
              Nuestro día a día en{" "}
              <span className="relative inline-block text-brand-green">
                Instagram
                <svg
                  viewBox="0 0 190 12"
                  fill="none"
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-1.5 left-0 w-full"
                >
                  <motion.path
                    d="M3 8.5C50 2.5 140 2.5 187 8"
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
          </div>

          <a
            href={siteContent.contact.socials.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-11 shrink-0 items-center justify-center gap-2 self-start rounded-full bg-brand-green px-6 text-sm font-semibold text-white transition-colors hover:bg-[#05732E] sm:self-auto"
          >
            <span>Seguir a @granja2cunados</span>
            <span aria-hidden="true">↗</span>
          </a>
        </motion.div>

        {/* Grilla de 6 publicaciones reales en formato 4:5 */}
        <div className="mt-9 grid grid-cols-2 gap-3.5 sm:grid-cols-3 sm:gap-4 lg:grid-cols-6">
          {instagramPosts.map((post, idx) => (
            <motion.a
              key={post.id}
              href={post.href}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: idx * 0.05, ease: "easeOut" }}
              className="group relative aspect-[4/5] overflow-hidden rounded-[22px] bg-surface-soft"
            >
              <Image
                src={post.image}
                alt={post.caption}
                fill
                sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 17vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-108"
              />

              {/* Ícono de Reel o Instagram en esquina superior derecha */}
              <span
                aria-hidden="true"
                className="absolute right-2.5 top-2.5 flex h-7 w-7 items-center justify-center rounded-full bg-black/40 text-white backdrop-blur-xs transition-colors duration-300 group-hover:bg-brand-green"
              >
                {post.mediaType === "reel" ? (
                  <svg
                    className="h-3.5 w-3.5 translate-x-[0.5px] fill-current"
                    viewBox="0 0 24 24"
                  >
                    <path d="M8 5.14v14l11-7-11-7z" />
                  </svg>
                ) : (
                  <svg
                    className="h-3.5 w-3.5"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                  </svg>
                )}
              </span>

              {/* Overlay en hover con descripción y enlace directo */}
              <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-[#06180D]/92 via-[#06180D]/45 to-transparent p-3.5 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                <p className="line-clamp-3 text-xs font-medium leading-snug text-white">
                  {post.caption}
                </p>
                <div className="mt-2 flex items-center justify-between text-[11px] font-semibold text-brand-yellow">
                  <span>{post.dateLabel}</span>
                  <span>Ver en IG ↗</span>
                </div>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
