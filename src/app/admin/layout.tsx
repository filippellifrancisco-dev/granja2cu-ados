import type { Metadata } from "next";
import { AdminShell } from "@/components/admin/AdminShell";

export const metadata: Metadata = {
  title: "Panel de Gestión · Granja 2 Cuñados",
  description:
    "Maqueta interactiva del sistema de gestión mayorista, logística, envíos, rutas, facturación y hacienda de Granja 2 Cuñados.",
};

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <AdminShell>{children}</AdminShell>;
}
