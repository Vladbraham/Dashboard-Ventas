export default function KpiCard({ title, value, icon }) {
  return (
    <div className="bg-gray-900/60 p-6 rounded-xl border border-white/10 shadow-lg shadow-black/20">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-gray-300">{title}</h3>
        <span className="text-2xl">{icon}</span>
      </div>

      <p className="text-4xl font-bold mt-4 text-white truncate">{value}</p>
    </div>
  );
}
