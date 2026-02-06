// store/useSalesStore.js
import { create } from "zustand";

export const useSalesStore = create((set) => ({
  salesToday: 0,
  orders: 0,
  newClients: 0,
  history: [],

  setHistory: (history) =>
    set(() => {
      const salesToday = history.reduce(
        (acc, s) => acc + Number(s.amount || 0),
        0
      );

      const orders = history.length;

      const uniqueClients = new Set(
        history
          .map((s) => s.client)
          .filter(Boolean) // por si algún registro viejo no tiene client
      );

      return {
        history: [...history],
        salesToday,
        orders,
        newClients: uniqueClients.size,
      };
    }),

  addSale: (sale) =>
    set((state) => {
      const updatedHistory = [...state.history, sale];

      const salesToday = updatedHistory.reduce(
        (acc, s) => acc + Number(s.amount || 0),
        0
      );

      const orders = updatedHistory.length;

      const uniqueClients = new Set(
        updatedHistory
          .map((s) => s.client)
          .filter(Boolean)
      );

      return {
        history: updatedHistory,
        salesToday,
        orders,
        newClients: uniqueClients.size,
      };
    }),
}));
