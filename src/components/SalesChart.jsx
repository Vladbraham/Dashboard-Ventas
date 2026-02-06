import { useSalesStore } from "../store/useSalesStore";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";

export default function SalesChart() {
  const history = useSalesStore((s) => s.history);

  // Convertimos el historial en datos para la gráfica
  const chartData = history.map((sale) => ({
    time: new Date(sale.timestamp).toLocaleTimeString(),
    amount: Number(sale.amount),
  }));

  return (
    <div className="bg-gray-900/60 p-6 rounded-xl border border-white/10">
      <h2 className="text-xl font-semibold mb-4">Ventas por minuto</h2>

      <div className="w-full h-72">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={chartData}>
            <defs>
              <linearGradient id="colorSales" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#4ade80" stopOpacity={0.9} />
                <stop offset="100%" stopColor="#4ade80" stopOpacity={0.1} />
              </linearGradient>
            </defs>

            <CartesianGrid strokeDasharray="3 3" stroke="#ffffff20" />
            <XAxis dataKey="time" stroke="#888" />
            <YAxis stroke="#888" />
            <Tooltip
              contentStyle={{
                background: "#111",
                border: "1px solid #333",
                borderRadius: "8px",
              }}
            />

            <Line
              type="monotone"
              dataKey="amount"
              stroke="#4ade80"
              strokeWidth={3}
              dot={false}
              activeDot={{ r: 6 }}
              fill="url(#colorSales)"
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
