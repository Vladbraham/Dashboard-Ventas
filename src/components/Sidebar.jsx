export default function Sidebar() {
  return (
    <aside className="w-64 h-screen bg-gray-900/80 backdrop-blur-xl border-r border-white/10 fixed left-0 top-0 flex flex-col p-6">
      <h1 className="text-2xl font-bold text-white mb-10">Dashboard</h1>
      <nav className="flex flex-col gap-4 text-gray-300">
        <a className="hover:text-white transition">📊 Panel</a>
        
      </nav>
    </aside>
  );
}
