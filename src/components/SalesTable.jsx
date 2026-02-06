import { useSalesStore } from "../store/useSalesStore";

export default function SalesTable() {
  const history = useSalesStore((s) => s.history);

  return (
    <div className="bg-gray-900/60 p-6 rounded-xl border border-white/10 mt-6">
      <h2 className="text-xl font-semibold mb-4">Ventas en vivo</h2>

      <div className="overflow-y-auto max-h-96">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="text-gray-400 text-sm border-b border-white/10">
              <th className="py-2">Cliente</th>
              <th className="py-2">Producto</th>
              <th className="py-2">Monto</th>
              <th className="py-2">Hora</th>
              <th className="py-2">Método</th>
            </tr>
          </thead>

          <tbody>
            {history
              .slice()
              .reverse()
              .map((sale) => (
                <tr
                  key={sale.id}
                  className="border-b border-white/5 hover:bg-white/5 transition"
                >
                  <td className="py-2">{sale.client}</td>
                  <td className="py-2">{sale.product}</td>
                  <td className="py-2 text-green-400 font-semibold">
                    ${Number(sale.amount).toLocaleString()}
                  </td>
                  <td className="py-2">
                    {new Date(sale.timestamp).toLocaleTimeString()}
                  </td>
                  <td className="py-2 text-gray-300">
                    {sale.method || "Tarjeta"}
                  </td>
                </tr>
              ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
