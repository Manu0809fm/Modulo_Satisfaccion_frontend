import { Home, ClipboardList, BarChart3 } from "lucide-react";

export default function Navbar() {
  return (
    <nav className="bg-primary text-white px-6 py-3 flex justify-between items-center shadow">
      <div className="font-bold text-lg flex items-center gap-2">
        <Home size={20} /> Módulo Satisfacción Estudiantil
      </div>
      <div className="flex gap-6 text-sm">
        <a href="/dashboard" className="hover:underline">Dashboard</a>
        <a href="/encuestas" className="hover:underline">Encuestas</a>
        <a href="/preguntas" className="hover:underline">Preguntas</a>
        <a href="/respuestas" className="hover:underline">Respuestas</a>
        <a href="/reportes" className="hover:underline">Reportes</a>
      </div>
    </nav>
  );
}
