import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageShell } from "@/components/PageShell";
import { JsonLd } from "@/components/SeoJsonLd";
import {
  blogPosts,
  formatBlogDate,
  getBlogPostBySlug,
} from "@/data/blog";
import { siteContent } from "@/data/site-content";

const SITE_URL = "https://granja2cunados.com.ar";

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);
  if (!post) {
    return { title: "Artículo no encontrado" };
  }
  const url = `${SITE_URL}/blog/${post.slug}`;
  return {
    title: post.title,
    description: post.excerpt,
    alternates: {
      canonical: `/blog/${post.slug}`,
    },
    openGraph: {
      type: "article",
      locale: "es_AR",
      url,
      title: post.title,
      description: post.excerpt,
      publishedTime: post.publishedAt,
      authors: ["Granja 2 Cuñados"],
      images: [
        {
          url: post.image,
          alt: post.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.excerpt,
      images: [post.image],
    },
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const relatedPosts = blogPosts
    .filter((p) => p.slug !== post.slug)
    .sort((a, b) =>
      a.category === post.category && b.category !== post.category
        ? -1
        : b.category === post.category && a.category !== post.category
          ? 1
          : 0
    )
    .slice(0, 3);

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.excerpt,
    image: `${SITE_URL}${post.image}`,
    datePublished: post.publishedAt,
    dateModified: post.publishedAt,
    inLanguage: "es-AR",
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `${SITE_URL}/blog/${post.slug}`,
    },
    author: {
      "@type": "Organization",
      name: "Granja 2 Cuñados",
      url: SITE_URL,
    },
    publisher: {
      "@type": "Organization",
      name: "Granja 2 Cuñados",
      logo: {
        "@type": "ImageObject",
        url: `${SITE_URL}/logo.svg`,
      },
    },
  };

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Inicio", item: SITE_URL },
      {
        "@type": "ListItem",
        position: 2,
        name: "Blog",
        item: `${SITE_URL}/blog`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: post.title,
        item: `${SITE_URL}/blog/${post.slug}`,
      },
    ],
  };

  return (
    <PageShell>
      <JsonLd data={articleJsonLd} />
      <JsonLd data={breadcrumbJsonLd} />
      {/* Cabecera del artículo */}
      <article className="bg-white">
        <header className="relative overflow-hidden border-b border-brand-plum/8 bg-[#FAF9F5] pb-12 pt-6 sm:pb-16 sm:pt-10">
          <div
            aria-hidden="true"
            className="hero-dot-grid pointer-events-none absolute inset-0 opacity-40"
          />

          <div className="relative mx-auto max-w-4xl px-5 sm:px-8">
            <Link
              href="/blog"
              className="inline-flex items-center gap-2 text-sm font-semibold text-brand-green transition-opacity hover:opacity-80"
            >
              <span aria-hidden="true">←</span>
              <span>Volver al blog</span>
            </Link>

            <div className="mt-6 flex flex-wrap items-center gap-2.5 text-xs font-semibold">
              <span className="rounded-full bg-brand-green px-3.5 py-1 text-white">
                {post.category}
              </span>
              <span className="text-brand-plum/60">
                {formatBlogDate(post.publishedAt)}
              </span>
              <span className="text-brand-plum/35">·</span>
              <span className="text-brand-plum/60">
                {post.readTimeMinutes} min de lectura
              </span>
            </div>

            <h1 className="mt-4 text-3xl font-bold leading-[1.1] text-brand-plum sm:text-4xl lg:text-[46px]">
              {post.title}
            </h1>

            <div className="relative mt-8 aspect-[16/9] w-full overflow-hidden rounded-[28px] bg-white">
              <Image
                src={post.image}
                alt={post.title}
                fill
                sizes="(max-width: 1024px) 100vw, 900px"
                className="object-cover"
                preload
              />
            </div>
          </div>
        </header>

        {/* Cuerpo editorial del artículo */}
        <div className="mx-auto max-w-3xl px-5 py-12 sm:px-8 sm:py-16">
          <div className="flex flex-col gap-4 text-[16px] leading-relaxed text-brand-plum/85 sm:text-[17px]">
            {post.blocks.map((block, idx) => {
              if (block.type === "h2") {
                return (
                  <h2
                    key={idx}
                    className="mt-6 text-2xl font-bold leading-snug text-brand-plum sm:text-[26px]"
                  >
                    {block.text}
                  </h2>
                );
              }
              if (block.type === "h3" || block.type === "h4") {
                return (
                  <h3
                    key={idx}
                    className="mt-4 text-xl font-bold leading-snug text-brand-green"
                  >
                    {block.text}
                  </h3>
                );
              }
              if (block.type === "li") {
                return (
                  <div
                    key={idx}
                    className="flex items-start gap-3 pl-1 text-brand-plum/82"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-2.5 h-2 w-2 shrink-0 rounded-full bg-brand-green"
                    />
                    <p>{block.text}</p>
                  </div>
                );
              }
              return <p key={idx}>{block.text}</p>;
            })}
          </div>

          {/* CTA de cierre del artículo */}
          <div className="mt-14 flex flex-col items-start justify-between gap-6 rounded-[28px] bg-brand-green p-7 text-white sm:flex-row sm:items-center sm:p-9">
            <div className="max-w-md">
              <p className="text-xs font-semibold text-brand-yellow">
                Abastecimiento mayorista · Granja 2 Cuñados
              </p>
              <h2 className="mt-1.5 text-xl font-bold sm:text-2xl">
                ¿Querés sumar estos cortes a tu comercio?
              </h2>
              <p className="mt-1.5 text-sm text-white/80">
                Consultá nuestro catálogo mayorista o escribinos directo por
                WhatsApp.
              </p>
            </div>

            <div className="flex flex-wrap gap-2.5">
              <Link
                href="/tienda"
                className="inline-flex h-11 items-center justify-center rounded-full bg-white px-6 text-sm font-bold text-brand-green transition-colors hover:bg-brand-yellow hover:text-brand-plum"
              >
                Ver catálogo
              </Link>
              <a
                href={siteContent.contact.whatsappWholesaleUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 items-center justify-center rounded-full border border-white/25 bg-white/10 px-6 text-sm font-semibold text-white transition-colors hover:border-brand-green hover:bg-brand-green"
              >
                WhatsApp
              </a>
            </div>
          </div>
        </div>
      </article>

      {/* Artículos relacionados */}
      <section className="border-t border-brand-plum/8 bg-[#FAF9F5] py-14 sm:py-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="flex items-end justify-between gap-4">
            <h2 className="text-2xl font-bold text-brand-plum sm:text-3xl">
              Seguí leyendo
            </h2>
            <Link
              href="/blog"
              className="text-sm font-semibold text-brand-green hover:underline"
            >
              Ver todos →
            </Link>
          </div>

          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {relatedPosts.map((rel) => (
              <Link
                key={rel.slug}
                href={`/blog/${rel.slug}`}
                className="group flex flex-col overflow-hidden rounded-[24px] border border-brand-plum/10 bg-white transition-all duration-300 hover:-translate-y-1 hover:border-brand-green/40"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-surface-soft">
                  <Image
                    src={rel.image}
                    alt={rel.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-106"
                  />
                </div>
                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <p className="text-xs font-semibold text-brand-green">
                      {rel.category}
                    </p>
                    <h3 className="mt-2 text-base font-bold leading-snug text-brand-plum transition-colors group-hover:text-brand-green">
                      {rel.title}
                    </h3>
                  </div>
                  <p className="mt-4 text-xs font-semibold text-brand-green">
                    Leer nota →
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </PageShell>
  );
}
