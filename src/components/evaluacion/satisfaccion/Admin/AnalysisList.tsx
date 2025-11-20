"use client";
import React, { useEffect, useState } from "react";
import { Button } from "@/components/evaluacion/satisfaccion/ui/button";
import { BarChart3 } from "lucide-react";

import { EvaluationConfig } from "@/config/evaluation-config"; // <-- IMPORTANTE

export default function AnalysisList() {
  const [surveys, setSurveys] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const url = EvaluationConfig.apiUrl + EvaluationConfig.endpoints.surveys.list;
    console.log("🔵 Fetch AnalysisList:", url);

    fetch(url)
      .then((res) => {
        if (!res.ok) throw new Error(`Error HTTP ${res.status}`);
        return res.json();
      })
      .then((data) => setSurveys(data.data || data))
      .catch((err) => {
        console.error(err);
        setError("No se pudieron cargar las encuestas");
      })
      .finally(() => setLoading(false));
  }, []);

  if (loading)
    return (
      <div className="p-6 flex justify-center items-center min-h-[200px]">
        <div className="w-12 h-12 border-4 border-purple-200 border-t-purple-600 rounded-full animate-spin"></div>
      </div>
    );

  if (error)
    return (
      <div className="p-6 bg-red-50 dark:bg-red-900 rounded-xl shadow-md transition-colors">
        <p className="text-center text-red-600 dark:text-red-400 font-semibold transition-colors">
          {error}
        </p>
      </div>
    );

  if (surveys.length === 0)
    return (
      <div className="p-6 bg-gray-100 dark:bg-gray-900 rounded-xl shadow-md text-center transition-colors">
        <p className="text-gray-700 dark:text-gray-200 font-medium transition-colors">
          No hay encuestas registradas.
        </p>
      </div>
    );

  return (
    <div className="p-6 bg-gray-100 dark:bg-gray-900 rounded-xl shadow-md transition-colors">
      <h2 className="text-2xl font-semibold mb-4 text-gray-800 dark:text-gray-100 transition-colors">
        Encuestas disponibles
      </h2>

      <div className="overflow-x-auto">
        <table className="min-w-full border border-gray-200 dark:border-gray-700 rounded-lg overflow-hidden transition-colors">
          <thead className="bg-gray-200 dark:bg-gray-800 text-gray-700 dark:text-gray-300 transition-colors">
            <tr>
              <th className="p-3 text-left">Título</th>
              <th className="p-3 text-left">Descripción</th>
              <th className="p-3 text-center">Acciones</th>
            </tr>
          </thead>
          <tbody>
            {surveys.map((survey) => (
              <tr
                key={survey.id}
                className="border-t border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
              >
                <td className="p-3 text-gray-800 dark:text-gray-100 transition-colors">{survey.title}</td>
                <td className="p-3 text-gray-600 dark:text-gray-300 transition-colors">{survey.description}</td>
                <td className="p-3 text-center">
                  <a href={`/evaluacion/satisfaccion/admin/analysis/${survey.id}`}>
                    <Button className="bg-purple-600 dark:bg-purple-700 hover:bg-purple-700 dark:hover:bg-purple-800 text-white flex items-center gap-2 transition-colors">
                      <BarChart3 className="w-4 h-4" /> Ver análisis
                    </Button>
                  </a>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
