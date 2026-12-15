"use client";

import { useMemo, useState } from "react";
import {
  adminClients,
  type AdminClient,
  type ClientCallNote,
} from "@/data/admin-mock";
import { formatArs } from "@/data/catalog";

type DossierTab = "pedidos" | "llamadas" | "mensajes";

const types: ("Todos" | AdminClient["type"])[] = [
  "Todos",
  "Carnicería",
  "Supermercado",
  "Gastronomía",
];

export default function AdminClientesPage() {
  const [clients, setClients] = useState<AdminClient[]>(adminClients);
  const [selectedId, setSelectedId] = useState<string>(adminClients[0].id);
  const [typeFilter, setTypeFilter] =
    useState<"Todos" | AdminClient["type"]>("Todos");
  const [query, setQuery] = useState("");
  const [activeTab, setActiveTab] = useState<DossierTab>("pedidos");

  // Formularios interactivos de la ficha del cliente
  const [newOutcome, setNewOutcome] =
    useState<ClientCallNote["outcome"]>("Observación");
  const [newCallNote, setNewCallNote] = useState("");
  const [newWaText, setNewWaText] = useState("");

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return clients.filter((c) => {
      const okType = typeFilter === "Todos" || c.type === typeFilter;
      const okQ =
        q === "" ||
        c.name.toLowerCase().includes(q) ||
        c.zone.toLowerCase().includes(q) ||
        c.cuit.toLowerCase().includes(q);
      return okType && okQ;
    });
  }, [clients, typeFilter, query]);

  const selectedClient =
    clients.find((c) => c.id === selectedId) ?? visible[0] ?? clients[0];

  const usedPct = Math.min(
    100,
    Math.round((selectedClient.currentDebt / selectedClient.creditLimit) * 100)
  );

  const avgTicket =
    selectedClient.orders.length > 0
      ? Math.round(
          selectedClient.orders.reduce((acc, o) => acc + o.total, 0) /
            selectedClient.orders.length
        )
      : 0;

  function settleDebt(id: string) {
    setClients((prev) =>
      prev.map((c) =>
        c.id === id
          ? {
              ...c,
              currentDebt: 0,
              status: "Al día",
              orders: c.orders.map((o) =>
                o.status === "Pendiente" ? { ...o, status: "Pagada" } : o
              ),
              calls: [
                {
                  id: `CAL-${Date.now()}`,
                  date: "Ahora · Demo",
                  agent: "Administración",
                  outcome: "Gestión de cobro",
                  note: "Se registró el pago total del saldo en cuenta corriente.",
                },
                ...c.calls,
              ],
            }
          : c
      )
    );
  }

  function handleAddCallNote(e: React.FormEvent) {
    e.preventDefault();
    const trimmed = newCallNote.trim();
    if (!trimmed) return;
    setClients((prev) =>
      prev.map((c) =>
        c.id === selectedClient.id
          ? {
              ...c,
              calls: [
                {
                  id: `CAL-${Date.now()}`,
                  date: "Ahora · Demo",
                  agent: "Administración",
                  outcome: newOutcome,
                  note: trimmed,
                },
                ...c.calls,
              ],
            }
          : c
      )
    );
    setNewCallNote("");
  }

  function handleSendMessage(e: React.FormEvent) {
    e.preventDefault();
    const trimmed = newWaText.trim();
    if (!trimmed) return;
    setClients((prev) =>
      prev.map((c) =>
        c.id === selectedClient.id
          ? {
              ...c,
              messages: [
                ...c.messages,
                {
                  id: `MSG-${Date.now()}`,
                  date: "Ahora",
                  direction: "enviado",
                  text: trimmed,
                },
              ],
            }
          : c
      )
    );
    setNewWaText("");
  }

  return (
    <div className="mx-auto max-w-7xl space-y-6">
      {/* Vista Master-Detail: Cartera a la izquierda + Perfil / Dossier completo a la derecha */}
      <div className="grid items-start gap-6 lg:grid-cols-12">
        {/* Columna izquierda: Cartera de clientes */}
        <div className="space-y-4 lg:col-span-4">
          <div className="rounded-[24px] border border-brand-plum/10 bg-white p-4">
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Buscar comercio, CUIT o zona..."
              className="h-10 w-full rounded-full border border-brand-plum/15 bg-[#FAF9F5] px-4 text-xs font-medium text-brand-plum placeholder:text-brand-plum/45 focus:border-brand-green focus:bg-white focus:outline-none"
            />
            <div className="mt-3 flex flex-wrap gap-1.5">
              {types.map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => setTypeFilter(t)}
                  className={`h-8 cursor-pointer rounded-full px-3 text-[11px] font-semibold transition-colors ${
                    typeFilter === t
                      ? "bg-brand-green text-white"
                      : "border border-brand-plum/12 bg-[#FAF9F5] text-brand-plum/80 hover:border-brand-green/50 hover:text-brand-green"
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-2.5">
            {visible.map((client) => {
              const isSelected = client.id === selectedClient.id;
              return (
                <button
                  key={client.id}
                  type="button"
                  onClick={() => {
                    setSelectedId(client.id);
                    setActiveTab("pedidos");
                  }}
                  className={`w-full cursor-pointer rounded-[22px] border p-4 text-left transition-all ${
                    isSelected
                      ? "border-brand-green bg-brand-green text-white"
                      : "border-brand-plum/10 bg-white text-brand-plum hover:border-brand-green/45"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`text-[11px] font-bold ${
                        isSelected ? "text-brand-yellow" : "text-brand-green"
                      }`}
                    >
                      {client.id} · {client.type}
                    </span>
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold ${
                        isSelected
                          ? "bg-white/18 text-white"
                          : client.status === "Al día"
                            ? "bg-brand-green/12 text-brand-green"
                            : client.status === "Límite cerca"
                              ? "bg-brand-red/12 text-brand-red"
                              : "bg-brand-yellow/40 text-brand-plum"
                      }`}
                    >
                      {client.status}
                    </span>
                  </div>

                  <p className="mt-1.5 text-sm font-bold">{client.name}</p>
                  <p
                    className={`mt-0.5 text-xs ${
                      isSelected ? "text-white/85" : "text-brand-plum/60"
                    }`}
                  >
                    {client.zone} · Lista {client.priceList}
                  </p>

                  <div
                    className={`mt-3 flex items-center justify-between border-t pt-2.5 text-xs ${
                      isSelected ? "border-white/18" : "border-brand-plum/8"
                    }`}
                  >
                    <span className={isSelected ? "text-white/80" : "text-brand-plum/55"}>
                      {client.monthlyVolumeKg.toLocaleString("es-AR")} kg/mes
                    </span>
                    <span className="font-bold">
                      {client.currentDebt > 0
                        ? formatArs(client.currentDebt)
                        : "Sin saldo"}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Columna derecha: Dossier / Perfil completo del cliente */}
        <div className="space-y-5 lg:col-span-8">
          {/* Cabecera del perfil */}
          <div className="rounded-[28px] border border-brand-plum/10 bg-white p-6 sm:p-7">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full bg-brand-green px-3 py-0.5 text-xs font-bold text-white">
                    {selectedClient.id}
                  </span>
                  <span className="rounded-full bg-[#FAF9F5] px-3 py-0.5 text-xs font-semibold text-brand-plum">
                    {selectedClient.type} · Lista {selectedClient.priceList}
                  </span>
                  <span
                    className={`rounded-full px-3 py-0.5 text-xs font-semibold ${
                      selectedClient.status === "Al día"
                        ? "bg-brand-green/12 text-brand-green"
                        : selectedClient.status === "Límite cerca"
                          ? "bg-brand-red/12 text-brand-red"
                          : "bg-brand-yellow/40 text-brand-plum"
                    }`}
                  >
                    {selectedClient.status}
                  </span>
                </div>

                <h2 className="mt-3 text-2xl font-bold text-brand-plum sm:text-3xl">
                  {selectedClient.name}
                </h2>
                <p className="mt-1 text-sm text-brand-plum/70">
                  CUIT <strong className="text-brand-plum">{selectedClient.cuit}</strong> ·{" "}
                  {selectedClient.contactName}
                </p>
                <p className="mt-1 text-xs text-brand-plum/60">
                  {selectedClient.address} · Reparto: {selectedClient.deliveryDays}
                </p>
              </div>

              <div className="flex flex-wrap gap-2">
                <a
                  href={`https://wa.me/${selectedClient.phone.replace(/\D/g, "")}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-10 items-center gap-1.5 rounded-full bg-brand-green px-4 text-xs font-semibold text-white transition-colors hover:bg-[#05732E]"
                >
                  <span>WhatsApp</span>
                  <span aria-hidden="true">↗</span>
                </a>
                <a
                  href={`tel:${selectedClient.phone.replace(/\s+/g, "")}`}
                  className="inline-flex h-10 items-center rounded-full border border-brand-plum/15 bg-[#FAF9F5] px-4 text-xs font-semibold text-brand-plum transition-colors hover:border-brand-green hover:text-brand-green"
                >
                  Llamar
                </a>
                {selectedClient.currentDebt > 0 && (
                  <button
                    type="button"
                    onClick={() => settleDebt(selectedClient.id)}
                    className="inline-flex h-10 cursor-pointer items-center rounded-full border border-brand-green/35 bg-brand-green/10 px-4 text-xs font-semibold text-brand-green transition-colors hover:bg-brand-green hover:text-white"
                  >
                    Saldar cuenta
                  </button>
                )}
              </div>
            </div>

            {/* 4 KPIs de la ficha */}
            <div className="mt-6 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
              <div className="rounded-2xl bg-[#FAF9F5] p-3.5">
                <p className="text-[11px] font-semibold text-brand-plum/55">
                  Volumen mensual
                </p>
                <p className="mt-1 text-lg font-bold text-brand-plum">
                  {selectedClient.monthlyVolumeKg.toLocaleString("es-AR")} kg
                </p>
              </div>
              <div className="rounded-2xl bg-[#FAF9F5] p-3.5">
                <p className="text-[11px] font-semibold text-brand-plum/55">
                  Ticket promedio
                </p>
                <p className="mt-1 text-lg font-bold text-brand-plum">
                  {formatArs(avgTicket)}
                </p>
              </div>
              <div className="rounded-2xl bg-[#FAF9F5] p-3.5">
                <p className="text-[11px] font-semibold text-brand-plum/55">
                  Límite de crédito
                </p>
                <p className="mt-1 text-lg font-bold text-brand-green">
                  {formatArs(selectedClient.creditLimit)}
                </p>
              </div>
              <div className="rounded-2xl bg-[#FAF9F5] p-3.5">
                <p className="text-[11px] font-semibold text-brand-plum/55">
                  Saldo pendiente
                </p>
                <p
                  className={`mt-1 text-lg font-bold ${
                    selectedClient.currentDebt > 0
                      ? "text-brand-red"
                      : "text-brand-green"
                  }`}
                >
                  {formatArs(selectedClient.currentDebt)}
                </p>
              </div>
            </div>

            {/* Barra de uso de cuenta corriente */}
            <div className="mt-4">
              <div className="flex items-center justify-between text-xs font-semibold text-brand-plum/65">
                <span>Crédito utilizado ({usedPct}%)</span>
                <span>
                  Disponible:{" "}
                  {formatArs(
                    Math.max(
                      0,
                      selectedClient.creditLimit - selectedClient.currentDebt
                    )
                  )}
                </span>
              </div>
              <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-[#FAF9F5]">
                <div
                  className={`h-full rounded-full transition-all ${
                    usedPct >= 80 ? "bg-brand-red" : "bg-brand-green"
                  }`}
                  style={{ width: `${usedPct}%` }}
                />
              </div>
            </div>

            {/* Cortes habituales del cliente */}
            <div className="mt-5 border-t border-brand-plum/10 pt-4">
              <p className="text-xs font-semibold text-brand-plum/55">
                Cortes y productos habituales
              </p>
              <div className="mt-2 flex flex-wrap gap-2">
                {selectedClient.favoriteCuts.map((cut) => (
                  <span
                    key={cut}
                    className="rounded-full border border-brand-plum/10 bg-[#FAF9F5] px-3 py-1 text-xs font-semibold text-brand-plum/85"
                  >
                    {cut}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Pestañas del dossier (estilo Faena Propia: Pedidos y Facturas / Llamadas y Observaciones / Mensajes) */}
          <div className="rounded-[28px] border border-brand-plum/10 bg-white p-6">
            <div className="flex flex-wrap gap-2 border-b border-brand-plum/10 pb-4">
              {(
                [
                  {
                    id: "pedidos" as const,
                    label: `Pedidos y facturas (${selectedClient.orders.length})`,
                  },
                  {
                    id: "llamadas" as const,
                    label: `Llamadas y observaciones (${selectedClient.calls.length})`,
                  },
                  {
                    id: "mensajes" as const,
                    label: `Mensajes WhatsApp (${selectedClient.messages.length})`,
                  },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`h-9 cursor-pointer rounded-full px-4 text-xs font-semibold transition-colors ${
                    activeTab === tab.id
                      ? "bg-brand-green text-white"
                      : "border border-brand-plum/12 bg-[#FAF9F5] text-brand-plum/80 hover:border-brand-green/50 hover:text-brand-green"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Tab 1: Pedidos y facturas */}
            {activeTab === "pedidos" && (
              <div className="mt-5 divide-y divide-brand-plum/8">
                {selectedClient.orders.map((order) => (
                  <div
                    key={order.id}
                    className="flex flex-wrap items-center justify-between gap-3 py-3.5 text-sm"
                  >
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-brand-plum">
                          {order.id}
                        </span>
                        <span className="text-xs text-brand-plum/50">
                          · {order.invoiceId} · {order.date}
                        </span>
                      </div>
                      <p className="mt-0.5 text-xs text-brand-plum/70">
                        {order.summary} ({order.weightKg} kg)
                      </p>
                    </div>

                    <div className="flex items-center gap-3">
                      <span className="font-bold text-brand-plum">
                        {formatArs(order.total)}
                      </span>
                      <span
                        className={`rounded-full px-3 py-1 text-xs font-semibold ${
                          order.status === "Pagada"
                            ? "bg-brand-green/15 text-brand-green"
                            : order.status === "En reparto"
                              ? "bg-[#298AC2]/15 text-[#192A57]"
                              : "bg-brand-yellow/40 text-brand-plum"
                        }`}
                      >
                        {order.status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Tab 2: Llamadas y observaciones */}
            {activeTab === "llamadas" && (
              <div className="mt-5 space-y-5">
                <form
                  onSubmit={handleAddCallNote}
                  className="rounded-2xl bg-[#FAF9F5] p-4"
                >
                  <div className="flex flex-wrap items-center gap-2">
                    <select
                      value={newOutcome}
                      onChange={(e) =>
                        setNewOutcome(
                          e.target.value as ClientCallNote["outcome"]
                        )
                      }
                      aria-label="Tipo de registro"
                      className="h-9 rounded-full border border-brand-plum/15 bg-white px-3.5 text-xs font-semibold text-brand-plum focus:border-brand-green focus:outline-none"
                    >
                      <option value="Observación">Observación</option>
                      <option value="Confirmó pedido">Confirmó pedido</option>
                      <option value="Consulta de precios">
                        Consulta de precios
                      </option>
                      <option value="Gestión de cobro">Gestión de cobro</option>
                    </select>
                    <input
                      type="text"
                      value={newCallNote}
                      onChange={(e) => setNewCallNote(e.target.value)}
                      placeholder="Registrar llamada u observación interna en la ficha..."
                      className="h-9 min-w-[220px] flex-1 rounded-full border border-brand-plum/15 bg-white px-4 text-xs font-medium text-brand-plum placeholder:text-brand-plum/45 focus:border-brand-green focus:outline-none"
                    />
                    <button
                      type="submit"
                      className="h-9 cursor-pointer rounded-full bg-brand-green px-4 text-xs font-semibold text-white transition-colors hover:bg-[#05732E]"
                    >
                      Guardar nota
                    </button>
                  </div>
                </form>

                <div className="space-y-3">
                  {selectedClient.calls.map((call) => (
                    <div
                      key={call.id}
                      className="rounded-2xl border border-brand-plum/10 bg-[#FAF9F5]/60 p-4"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                        <span className="rounded-full bg-brand-green/12 px-2.5 py-0.5 font-semibold text-brand-green">
                          {call.outcome}
                        </span>
                        <span className="text-brand-plum/55">
                          {call.agent} · {call.date}
                        </span>
                      </div>
                      <p className="mt-2 text-sm text-brand-plum/85">
                        {call.note}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Tab 3: Mensajes WhatsApp */}
            {activeTab === "mensajes" && (
              <div className="mt-5 space-y-4">
                <div className="space-y-2.5 rounded-2xl bg-[#FAF9F5] p-4">
                  {selectedClient.messages.map((msg) => (
                    <div
                      key={msg.id}
                      className={`flex ${
                        msg.direction === "enviado"
                          ? "justify-end"
                          : "justify-start"
                      }`}
                    >
                      <div
                        className={`max-w-[82%] rounded-2xl px-4 py-2.5 text-sm ${
                          msg.direction === "enviado"
                            ? "bg-brand-green text-white"
                            : "border border-brand-plum/10 bg-white text-brand-plum"
                        }`}
                      >
                        <p>{msg.text}</p>
                        <p
                          className={`mt-1 text-[10px] ${
                            msg.direction === "enviado"
                              ? "text-white/75"
                              : "text-brand-plum/50"
                          }`}
                        >
                          {msg.date}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                <form
                  onSubmit={handleSendMessage}
                  className="flex flex-wrap gap-2"
                >
                  <input
                    type="text"
                    value={newWaText}
                    onChange={(e) => setNewWaText(e.target.value)}
                    placeholder={`Escribir mensaje de seguimiento a ${selectedClient.name}...`}
                    className="h-10 min-w-[220px] flex-1 rounded-full border border-brand-plum/15 bg-[#FAF9F5] px-4 text-xs font-medium text-brand-plum placeholder:text-brand-plum/45 focus:border-brand-green focus:bg-white focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="h-10 cursor-pointer rounded-full bg-brand-green px-5 text-xs font-semibold text-white transition-colors hover:bg-[#05732E]"
                  >
                    Registrar envío
                  </button>
                </form>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
