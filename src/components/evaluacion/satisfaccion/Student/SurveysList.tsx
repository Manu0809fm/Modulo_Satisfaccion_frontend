// src/components/Student/SurveysList.tsx
import React, { useEffect, useState } from "react";
import { api } from "@/lib/evaluacion/satisfaccion/api";
import { FileText } from "lucide-react";

interface Survey {
  id: number;
  title: string;
  description?: string;
}

export default function SurveysList() {
  const [surveys, setSurveys] = useState<Survey[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    api
      .get("/api/surveys") // 🔥 CORREGIDO como Dashboard
      .then((res) => {
        const data = res.data?.data ?? res.data;
        setSurveys(Array.isArray(data) ? data : []);
      })
      .catch(() => setError("Error al cargar las encuestas"))
      .finally(() => setLoading(false));
  }, []);

  if (loading)
    return (
      <div className="flex justify-center items-center h-40">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600"></div>
        <span className="ml-3 text-gray-600">Cargando encuestas...</span>
      </div>
    );

  if (error) return <p className="text-red-600 text-center">{error}</p>;
  if (surveys.length === 0)
    return (
      <p className="text-gray-500 text-center">No hay encuestas disponibles.</p>
    );

  return (
    <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 w-full">
      {surveys.map((s) => (
        <div
          key={s.id}
          className="bg-white rounded-3xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden flex flex-col"
        >
          {/* Header */}
          <div className="bg-gradient-to-r from-purple-500 to-pink-500 p-4 flex items-center gap-3">
            <div className="bg-white rounded-full p-2 shadow">
              <FileText className="w-6 h-6 text-purple-600" />
            </div>

            {/* TÍTULO SIN TRUNCATE */}
            <h3 className="text-white font-semibold text-base sm:text-lg leading-snug break-words flex-1">
              {s.title}
            </h3>
          </div>

          {/* Body */}
          <div className="p-5 flex-1 flex flex-col">
            {s.description && (
              <p className="text-gray-600 text-sm sm:text-base mb-4 line-clamp-3">
                {s.description}
              </p>
            )}

            {/* Botones */}
            <div className="mt-auto flex gap-3">
              <a
                href={`/evaluacion/satisfaccion/student/surveys/${s.id}`}
                className="flex-1 bg-purple-600 hover:bg-purple-700 text-white py-2 rounded-full text-center font-medium transition-colors text-sm"
              >
                Responder
              </a>
              <a
                href={`/evaluacion/satisfaccion/student/surveys/${s.id}`}
                className="flex-1 border border-gray-300 hover:border-gray-400 text-gray-700 py-2 rounded-full text-center font-medium transition-colors text-sm"
              >
                Ver
              </a>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
