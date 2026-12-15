import { cattleLots } from "@/data/admin-mock";

export default function AdminHaciendaPage() {
  const totalHeads = cattleLots.reduce((acc, l) => acc + l.heads, 0);
  const avgYield = (
    cattleLots.reduce((acc, l) => acc + l.yieldPct, 0) / cattleLots.length
  ).toFixed(1);

  return (
    <div className="mx-auto max-w-7xl space-y-6">
      <div className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-[24px] border border-brand-plum/10 bg-white p-5">
          <p className="text-xs font-semibold text-brand-plum/60">
            Cabezas ingresadas (semana)
          </p>
          <p className="mt-2 text-2xl font-bold text-brand-plum">
            {totalHeads} cabezas
          </p>
          <p className="mt-1 text-xs text-brand-green">
            Base Frigorífico de Chivilcoy
          </p>
        </div>
        <div className="rounded-[24px] border border-brand-plum/10 bg-white p-5">
          <p className="text-xs font-semibold text-brand-plum/60">
            Rinde promedio de faena
          </p>
          <p className="mt-2 text-2xl font-bold text-brand-green">
            {avgYield}%
          </p>
          <p className="mt-1 text-xs text-brand-plum/60">
            Romaneo trazado por tropa
          </p>
        </div>
        <div className="rounded-[24px] border border-brand-plum/10 bg-white p-5">
          <p className="text-xs font-semibold text-brand-plum/60">
            Tropas en proceso
          </p>
          <p className="mt-2 text-2xl font-bold text-brand-plum">
            {cattleLots.length} lotes
          </p>
          <p className="mt-1 text-xs text-brand-plum/60">
            Retiro directo en campo · Bs. As.
          </p>
        </div>
      </div>

      <div className="rounded-[24px] border border-brand-plum/10 bg-white p-6">
        <h2 className="text-base font-bold text-brand-plum">
          Registro de tropas y romaneo
        </h2>
        <p className="mt-1 text-xs text-brand-plum/60">
          Seguimiento de compra directa de hacienda, DT-e y liquidaciones
        </p>

        <div className="mt-5 overflow-x-auto">
          <table className="w-full min-w-[740px] text-left text-sm">
            <thead>
              <tr className="border-b border-brand-plum/10 text-xs font-semibold text-brand-plum/55">
                <th className="pb-3 pr-4">Tropa / DT-e</th>
                <th className="pb-3 pr-4">Productor y origen</th>
                <th className="pb-3 pr-4">Categoría</th>
                <th className="pb-3 pr-4">Cabezas</th>
                <th className="pb-3 pr-4">Peso prom.</th>
                <th className="pb-3 pr-4">Rinde</th>
                <th className="pb-3">Estado</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-brand-plum/8">
              {cattleLots.map((lot) => (
                <tr key={lot.id} className="hover:bg-[#FAF9F5]/70">
                  <td className="py-3.5 pr-4">
                    <p className="font-bold text-brand-plum">{lot.id}</p>
                    <p className="text-xs text-brand-plum/55">{lot.dte}</p>
                  </td>
                  <td className="py-3.5 pr-4">
                    <p className="font-semibold text-brand-plum">
                      {lot.producer}
                    </p>
                    <p className="text-xs text-brand-plum/55">{lot.origin}</p>
                  </td>
                  <td className="py-3.5 pr-4 text-brand-plum/80">
                    {lot.category}
                  </td>
                  <td className="py-3.5 pr-4 font-bold text-brand-plum">
                    {lot.heads}
                  </td>
                  <td className="py-3.5 pr-4 text-brand-plum/80">
                    {lot.avgWeightKg} kg
                  </td>
                  <td className="py-3.5 pr-4 font-bold text-brand-green">
                    {lot.yieldPct}%
                  </td>
                  <td className="py-3.5">
                    <span
                      className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${
                        lot.status === "Liquidado"
                          ? "bg-brand-green/15 text-brand-green"
                          : lot.status === "Romaneo listo"
                            ? "bg-brand-yellow/40 text-brand-plum"
                            : "bg-[#298AC2]/15 text-[#192A57]"
                      }`}
                    >
                      {lot.status}
                    </span>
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
