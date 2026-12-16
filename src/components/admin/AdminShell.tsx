"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useSyncExternalStore } from "react";

const ADMIN_AUTH_KEY = "granja2_admin_demo_auth";
const adminAuthListeners = new Set<() => void>();

function subscribeAdminAuth(listener: () => void) {
  adminAuthListeners.add(listener);
  return () => {
    adminAuthListeners.delete(listener);
  };
}

function getAdminAuthSnapshot() {
  if (typeof window === "undefined") return false;
  return window.sessionStorage.getItem(ADMIN_AUTH_KEY) === "1";
}

function getAdminAuthServerSnapshot() {
  return false;
}

function setAdminAuthSession(value: boolean) {
  if (typeof window === "undefined") return;
  if (value) {
    window.sessionStorage.setItem(ADMIN_AUTH_KEY, "1");
  } else {
    window.sessionStorage.removeItem(ADMIN_AUTH_KEY);
  }
  adminAuthListeners.forEach((l) => l());
}

interface NavItem {
  label: string;
  href: string;
  badge?: string;
}

const navGroups: { title: string; items: NavItem[] }[] = [
  {
    title: "Comercial",
    items: [
      { label: "Resumen", href: "/admin" },
      { label: "Pedidos mayoristas", href: "/admin/pedidos", badge: "34" },
      { label: "Clientes y cta. cte.", href: "/admin/clientes" },
      { label: "Catálogo y precios", href: "/admin/productos" },
      { label: "Sucursales y mostrador", href: "/admin/sucursales", badge: "5" },
    ],
  },
  {
    title: "Operaciones y logística",
    items: [
      { label: "Logística y cámara", href: "/admin/logistica" },
      { label: "Envíos en curso", href: "/admin/envios", badge: "5" },
      { label: "Rutas de reparto", href: "/admin/rutas" },
      { label: "Flota y SENASA", href: "/admin/flota" },
      { label: "Hacienda y faena", href: "/admin/hacienda" },
    ],
  },
  {
    title: "Administración y web",
    items: [
      { label: "Facturación", href: "/admin/facturacion" },
      { label: "Reportes y márgenes", href: "/admin/reportes" },
      { label: "Web, novedades y blog", href: "/admin/contenidos" },
    ],
  },
];

const flatNav = navGroups.flatMap((g) => g.items);

export function AdminShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [email, setEmail] = useState("administracion@granja2cunados.com.ar");
  const [password, setPassword] = useState("");
  const isAuthenticated = useSyncExternalStore(
    subscribeAdminAuth,
    getAdminAuthSnapshot,
    getAdminAuthServerSnapshot
  );

  const currentNav =
    flatNav.find((n) =>
      n.href === "/admin"
        ? pathname === "/admin"
        : pathname.startsWith(n.href)
    ) ?? flatNav[0];

  function handleDemoLogin(e: React.FormEvent) {
    e.preventDefault();
    setAdminAuthSession(true);
  }

  function handleLogout() {
    setSidebarOpen(false);
    setPassword("");
    setAdminAuthSession(false);
  }

  if (!isAuthenticated) {
    return (
      <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#FAF9F5] px-4 py-10 text-brand-plum">
        <div
          aria-hidden="true"
          className="hero-dot-grid pointer-events-none absolute inset-0 opacity-45"
        />

        <div className="relative grid w-full max-w-4xl overflow-hidden rounded-[28px] border border-brand-plum/10 bg-white shadow-[0_24px_70px_rgba(12,24,18,0.10)] md:grid-cols-12">
          {/* Columna izquierda de marca */}
          <div className="relative flex flex-col justify-between bg-brand-green p-8 text-white md:col-span-5 md:p-9">
            <div
              aria-hidden="true"
              className="absolute inset-x-0 top-0 grid h-1.5 grid-cols-3"
            >
              <span className="bg-brand-green" />
              <span className="bg-brand-yellow" />
              <span className="bg-brand-red" />
            </div>

            <div>
              <div className="flex justify-start">
                <Image
                  src="/logo-white.svg"
                  alt="Granja 2 Cuñados"
                  width={196}
                  height={48}
                  className="h-11 w-auto select-none"
                />
              </div>

              <h1 className="mt-8 text-2xl font-bold leading-snug">
                Panel de gestión mayorista
              </h1>
              <p className="mt-2.5 text-sm leading-relaxed text-white/80">
                Centralizá pedidos, clientes, cámaras frigoríficas, flota
                refrigerada, facturación y hacienda en un solo lugar.
              </p>

              <ul className="mt-7 space-y-3 text-xs font-medium text-white/90">
                <li className="flex items-center gap-2.5">
                  <span className="h-2 w-2 shrink-0 rounded-full bg-brand-yellow" />
                  <span>Pedidos mayoristas y cuenta corriente por cliente</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <span className="h-2 w-2 shrink-0 rounded-full bg-brand-yellow" />
                  <span>Seguimiento de flota refrigerada y rutas de reparto</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <span className="h-2 w-2 shrink-0 rounded-full bg-brand-yellow" />
                  <span>Facturación, reportes y gestión de hacienda</span>
                </li>
              </ul>
            </div>

            <p className="mt-8 text-xs text-white/65">
              Centro operativo Moreno · Acceso de demostración
            </p>
          </div>

          {/* Columna derecha: formulario de acceso demo */}
          <div className="flex flex-col justify-center p-8 md:col-span-7 md:p-11">
            <div>
              <p className="text-xs font-semibold text-brand-green">
                Acceso al sistema
              </p>
              <h2 className="mt-1.5 text-2xl font-bold text-brand-plum sm:text-3xl">
                Iniciar sesión
              </h2>
              <p className="mt-2 text-sm text-brand-plum/65">
                Entorno de muestra: podés ingresar con cualquier clave o
                haciendo clic directo en el botón.
              </p>
            </div>

            <form onSubmit={handleDemoLogin} className="mt-7 space-y-4">
              <div>
                <label
                  htmlFor="admin-login-email"
                  className="block text-xs font-semibold text-brand-plum/80"
                >
                  Correo electrónico
                </label>
                <input
                  id="admin-login-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="usuario@granja2cunados.com.ar"
                  className="mt-1.5 h-11 w-full rounded-full border border-brand-plum/15 bg-[#FAF9F5] px-4 text-sm text-brand-plum placeholder:text-brand-plum/40 focus:border-brand-green focus:bg-white focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="admin-login-password"
                  className="block text-xs font-semibold text-brand-plum/80"
                >
                  Contraseña
                </label>
                <input
                  id="admin-login-password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Cualquier clave o dejalo vacío"
                  className="mt-1.5 h-11 w-full rounded-full border border-brand-plum/15 bg-[#FAF9F5] px-4 text-sm text-brand-plum placeholder:text-brand-plum/40 focus:border-brand-green focus:bg-white focus:outline-none"
                />
              </div>

              <button
                type="submit"
                className="mt-2 inline-flex h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-brand-green px-6 text-sm font-semibold text-white transition-colors hover:bg-[#05732E]"
              >
                <span>Ingresar al panel</span>
                <span aria-hidden="true">→</span>
              </button>
            </form>

            <div className="mt-6 flex items-center justify-between border-t border-brand-plum/10 pt-5 text-xs">
              <Link
                href="/"
                className="font-semibold text-brand-plum/65 transition-colors hover:text-brand-green"
              >
                ← Volver al sitio web
              </Link>
              <span className="text-brand-plum/45">Granja 2 Cuñados · 1970</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen bg-[#FAF9F5] text-brand-plum">
      {sidebarOpen && (
        <div
          onClick={() => setSidebarOpen(false)}
          className="fixed inset-0 z-40 bg-[#06140C]/50 backdrop-blur-xs lg:hidden"
          aria-hidden="true"
        />
      )}

      {/* Sidebar institucional en el verde exacto del logo */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-64 shrink-0 flex-col bg-brand-green text-white transition-transform duration-200 lg:static lg:translate-x-0 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div aria-hidden="true" className="grid h-1.5 w-full shrink-0 grid-cols-3">
          <span className="bg-brand-green" />
          <span className="bg-brand-yellow" />
          <span className="bg-brand-red" />
        </div>

        <div className="relative flex items-center justify-center border-b border-white/12 px-5 py-6">
          <Link
            href="/admin"
            className="inline-flex items-center justify-center focus:outline-none"
          >
            <Image
              src="/logo-white.svg"
              alt="Granja 2 Cuñados"
              width={210}
              height={52}
              className="h-12 w-auto select-none"
              preload
            />
          </Link>
          <button
            type="button"
            onClick={() => setSidebarOpen(false)}
            aria-label="Cerrar menú lateral"
            className="absolute right-3.5 top-3.5 inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-white/12 text-white lg:hidden"
          >
            ✕
          </button>
        </div>

        <nav
          aria-label="Módulos administrativos"
          className="flex-1 space-y-5 overflow-y-auto px-3.5 py-4"
        >
          {navGroups.map((group, groupIdx) => (
            <div
              key={group.title}
              className={
                groupIdx > 0 ? "border-t border-white/12 pt-4" : undefined
              }
            >
              <p className="px-3.5 pb-2 text-[11px] font-semibold text-white/60">
                {group.title}
              </p>
              <div className="space-y-1">
                {group.items.map((item) => {
                  const isActive =
                    item.href === "/admin"
                      ? pathname === "/admin"
                      : pathname.startsWith(item.href);

                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setSidebarOpen(false)}
                      className={`flex items-center justify-between rounded-xl px-3.5 py-2 text-[13px] font-semibold transition-colors ${
                        isActive
                          ? "bg-white text-brand-green"
                          : "text-white/85 hover:bg-white/12 hover:text-white"
                      }`}
                    >
                      <span className="flex items-center gap-2.5">
                        <span
                          className={`h-1.5 w-1.5 rounded-full ${
                            isActive ? "bg-brand-red" : "bg-white/40"
                          }`}
                        />
                        <span>{item.label}</span>
                      </span>
                      {item.badge && (
                        <span
                          className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${
                            isActive
                              ? "bg-brand-green text-white"
                              : "bg-white/18 text-white"
                          }`}
                        >
                          {item.badge}
                        </span>
                      )}
                    </Link>
                  );
                })}
              </div>
            </div>
          ))}
        </nav>

        <div className="space-y-2 border-t border-white/12 p-4">
          <Link
            href="/"
            className="flex items-center justify-center gap-2 rounded-full border border-white/25 bg-white/8 px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:border-brand-yellow hover:bg-brand-yellow hover:text-brand-plum"
          >
            <span aria-hidden="true">←</span>
            <span>Volver al sitio web</span>
          </Link>
          <button
            type="button"
            onClick={handleLogout}
            className="flex w-full cursor-pointer items-center justify-center rounded-full px-4 py-2 text-xs font-semibold text-white/75 transition-colors hover:bg-white/10 hover:text-white"
          >
            Cerrar sesión
          </button>
        </div>
      </aside>

      {/* Contenido principal */}
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 flex h-16 shrink-0 items-center justify-between gap-4 border-b border-brand-plum/10 bg-white/95 px-4 backdrop-blur-md sm:px-7">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              aria-label="Abrir menú lateral"
              className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-brand-plum/15 bg-[#FAF9F5] text-brand-plum lg:hidden"
            >
              <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
                <path d="M4 7h16M4 12h16M4 17h16" />
              </svg>
            </button>
            <div>
              <h1 className="text-base font-bold text-brand-plum sm:text-lg">
                {currentNav.label}
              </h1>
              <p className="hidden text-xs text-brand-plum/55 sm:block">
                Centro operativo Moreno · Datos simulados de demostración
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <span className="hidden items-center gap-1.5 rounded-full border border-brand-green/25 bg-brand-green/8 px-3 py-1 text-xs font-semibold text-brand-green md:inline-flex">
              <span className="h-2 w-2 rounded-full bg-brand-green" />
              Cámaras 0.8 °C · 5 unidades activas
            </span>

            <div className="flex items-center gap-2.5 rounded-full border border-brand-plum/12 bg-[#FAF9F5] py-1 pl-1.5 pr-3.5">
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-brand-green text-xs font-bold text-white">
                G2
              </span>
              <span className="text-xs font-semibold text-brand-plum">
                Administración
              </span>
            </div>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-7">{children}</main>
      </div>
    </div>
  );
}
