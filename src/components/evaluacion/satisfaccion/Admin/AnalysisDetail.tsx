import React, { useEffect, useState } from "react";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

interface AnalysisDetailProps {
  id: string | number;
}

export default function AnalysisDetail({ id }: AnalysisDetailProps) {
  const [survey, setSurvey] = useState<any>(null);
  const [kpis, setKpis] = useState<any[]>([]);
  const [chartData, setChartData] = useState<any[]>([]);
  const [recommendation, setRecommendation] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    console.log("🟣 ID recibido en AnalysisDetail:", id);

    // 🔥 ENDPOINT ORIGINAL QUE SÍ FUNCIONA
    const apiUrl = `http://localhost:8000/api/surveys/${id}/analysis`;
    console.log("🔵 URL del fetch:", apiUrl);

    fetch(apiUrl)
      .then((res) => {
        console.log("🟢 Respuesta HTTP:", res.status, res.statusText);
        if (!res.ok) throw new Error(`Error HTTP ${res.status}`);
        return res.json();
      })
      .then((data) => {
        console.log("📦 Datos recibidos:", data);
        setSurvey(data.survey);
        setKpis(data.kpis);
        setChartData(data.chartData);

        const formattedRec = data.recommendation
          ?.replace(/\n—/g, "\n•")
          ?.trim();

        setRecommendation(formattedRec || "");
      })
      .catch((err) => {
        console.error("❌ Error en fetch o parseo:", err);
        setError("No se pudo cargar el análisis. Revisa la consola.");
      });
  }, [id]);

  if (error)
    return (
      <p className="text-center text-red-600 dark:text-red-400 font-semibold mt-6">
        {error}
      </p>
    );

  if (!survey)
    return (
      <p className="text-center text-gray-500 dark:text-gray-400 mt-6">
        Cargando análisis...
      </p>
    );

  const COLORS = ["#0088FE", "#00C49F", "#FFBB28", "#FF8042", "#9932CC"];

  return (
    <div className="p-6 bg-white dark:bg-gray-900 rounded-xl shadow-md dark:shadow-gray-700">
      <h2 className="text-2xl font-semibold text-gray-800 dark:text-gray-100 mb-2">
        {survey.title}
      </h2>
      {survey.description && (
        <p className="text-gray-500 dark:text-gray-300 mb-6">
          {survey.description}
        </p>
      )}

      {/* KPIs */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        {kpis.map((kpi) => (
          <div
            key={kpi.label}
            className="bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg p-4 text-center"
          >
            <h3 className="text-lg font-semibold text-gray-700 dark:text-gray-300">
              {kpi.label}
            </h3>
            <p className="text-2xl font-bold text-purple-600 dark:text-purple-400">
              {kpi.value}
            </p>
          </div>
        ))}
      </div>

      {/* Gráfico circular */}
      <div className="flex justify-center mb-8 w-full h-[350px] md:h-[400px]">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={chartData}
              dataKey="value"
              nameKey="label"
              cx="50%"
              cy="50%"
              outerRadius="70%"
              label={(entry) =>
                entry.label.length > 25
                  ? entry.label.slice(0, 25) + "..."
                  : entry.label
              }
            >
              {chartData.map((entry, index) => (
                <Cell
                  key={`cell-${index}`}
                  fill={COLORS[index % COLORS.length]}
                />
              ))}
            </Pie>
            <Tooltip
              contentStyle={{
                backgroundColor: "#1f2937",
                borderRadius: 8,
                color: "#f9fafb",
              }}
              itemStyle={{ color: "#f9fafb" }}
              formatter={(value, name) => [`Puntaje: ${value}`, name]}
            />
            <Legend
              wrapperStyle={{ color: "#9ca3af" }}
              formatter={(value) => (
                <span className="text-gray-700 dark:text-gray-300">
                  {value}
                </span>
              )}
            />
          </PieChart>
        </ResponsiveContainer>
      </div>

      {/* Recomendación */}
      <div className="bg-gray-50 dark:bg-gray-800 border-l-4 border-purple-600 p-4 rounded-lg">
        <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-100 mb-2">
          Recomendaciones del sistema
        </h3>
        <p className="text-gray-700 dark:text-gray-300 whitespace-pre-line leading-relaxed">
          {recommendation}
        </p>
      </div>
    </div>
  );
}
