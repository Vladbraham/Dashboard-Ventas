import Sidebar from "./components/Sidebar";
import Navbar from "./components/Navbar";
import KpiCard from "./components/KpiCard";
import { useEffect } from "react";
import { socket } from "./socket";
import { useSalesStore } from "./store/useSalesStore";
import SalesChart from "./components/SalesChart";
import SalesTable from "./components/SalesTable";

export default function App() {
  const setHistory = useSalesStore((s) => s.setHistory);
  const addSale = useSalesStore((s) => s.addSale);

  // ⭐ IMPORTANTE: aquí traemos los valores del store
  const { salesToday, orders, newClients } = useSalesStore();

  useEffect(() => {
    socket.on("sales:history", (history) => {
      console.log("📘 Historial recibido:", history);
      setHistory: (history) =>
  set(() => ({
    history: [...history], // <-- fuerza nuevo array
    salesToday: history.reduce((acc, s) => acc + Number(s.amount), 0),
    orders: history.length,
  }))

    });

    socket.on("sales:new", (newSale) => {
      console.log("🆕 Nueva venta:", newSale);
      addSale(newSale);
    });

    return () => {
      socket.off("sales:history");
      socket.off("sales:new");
    };
  }, []);

  return (
    <div className="flex">
      <Sidebar />

      <main className="ml-64 w-full min-h-screen bg-gray-950 text-white">
        <Navbar />

        <section className="p-6">
          <h1 className="text-4xl font-bold mb-6">Resumen General</h1>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <KpiCard title="Ventas Hoy" value={`$${salesToday}`} icon="💰" />
            <KpiCard title="Pedidos" value={orders} icon="🛒" />
            <KpiCard title="Clientes Nuevos" value={newClients} icon="👥" />
          </div>
        </section>
        <section className="p-6">
          <SalesChart />
        </section>
        <section className="p-6">
          <SalesTable />
        </section>


      </main>
    </div>
  );
}
