import React, { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/evaluacion/satisfaccion/ui/card";
import { Button } from "@/components/evaluacion/satisfaccion/ui/button";
import { Separator } from "@/components/evaluacion/satisfaccion/ui/separator";
import { FileText, CheckSquare, Users, PlusCircle, TrendingUp } from "lucide-react";

import { api } from "@/lib/evaluacion/satisfaccion/api";
import { EvaluationConfig } from "@/config/evaluation-config";
import { buildUrl } from "@/lib/evaluacion/satisfaccion/api";

export default function Dashboard() {
  const [surveys, setSurveys] = useState<any[]>([]);
  const [responsesCount, setResponsesCount] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);

    // 📌 Obtener encuestas (modular)
    api.get(EvaluationConfig.endpoints.surveys.list)
      .then((res) => setSurveys(res.data.data || []))
      .catch((err) => console.error("Error surveys:", err));

    // 📌 Obtener conteo de respuestas (modular)
    api.get(EvaluationConfig.endpoints.responses.count)
      .then((res) => {
        const total = res.data.data.reduce(
          (acc: number, s: any) => acc + s.responses_count,
          0
        );
        setResponsesCount(total);
      })
      .catch((err) => console.error("Error responses count:", err))
      .finally(() => setLoading(false));
  }, []);

  const totalQuestions = surveys.reduce(
    (acc, s) => acc + (s.questions?.length || 0),
    0
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800 p-6">
      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
            Dashboard
          </h1>
          <p className="text-gray-600 dark:text-gray-300 mt-2">
            Resumen general de tu sistema de encuestas
          </p>
        </div>

        {/* Tarjetas métricas */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          
          {/* Total Encuestas */}
          <Card className="border-l-4 border-l-purple-500 shadow-md hover:shadow-lg transition-shadow dark:bg-gray-800">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardTitle className="text-sm font-medium text-gray-600 dark:text-gray-300">
                  Encuestas Totales
                </CardTitle>
                <div className="w-10 h-10 rounded-full bg-purple-100 dark:bg-purple-900 flex items-center justify-center">
                  <FileText className="w-5 h-5 text-purple-600 dark:text-purple-300" />
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-bold text-gray-900 dark:text-gray-100">{surveys.length}</p>
              <p className="text-xs text-gray-500 dark:text-gray-300 mt-1 flex items-center gap-1">
                <TrendingUp className="w-3 h-3" />
                Activas en el sistema
              </p>
            </CardContent>
          </Card>

          {/* Preguntas */}
          <Card className="border-l-4 border-l-green-500 shadow-md hover:shadow-lg transition-shadow dark:bg-gray-800">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardTitle className="text-sm font-medium text-gray-600 dark:text-gray-300">
                  Preguntas
                </CardTitle>
                <div className="w-10 h-10 rounded-full bg-green-100 dark:bg-green-900 flex items-center justify-center">
                  <CheckSquare className="w-5 h-5 text-green-600 dark:text-green-300" />
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-bold text-gray-900 dark:text-gray-100">{totalQuestions}</p>
              <p className="text-xs text-gray-500 dark:text-gray-300 mt-1 flex items-center gap-1">
                <TrendingUp className="w-3 h-3" />
                En todas las encuestas
              </p>
            </CardContent>
          </Card>

          {/* Respuestas */}
          <Card className="border-l-4 border-l-blue-500 shadow-md hover:shadow-lg transition-shadow dark:bg-gray-800">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardTitle className="text-sm font-medium text-gray-600 dark:text-gray-300">
                  Respuestas
                </CardTitle>
                <div className="w-10 h-10 rounded-full bg-blue-100 dark:bg-blue-900 flex items-center justify-center">
                  <Users className="w-5 h-5 text-blue-600 dark:text-blue-300" />
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-bold text-gray-900 dark:text-gray-100">{responsesCount}</p>
              <p className="text-xs text-gray-500 dark:text-gray-300 mt-1 flex items-center gap-1">
                <TrendingUp className="w-3 h-3" />
                Totales recibidas
              </p>
            </CardContent>
          </Card>

          {/* Acciones rápidas */}
          <Card className="border-l-4 border-l-pink-500 shadow-md hover:shadow-lg transition-shadow dark:bg-gray-800">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardTitle className="text-sm font-medium text-gray-600 dark:text-gray-300">
                  Acciones Rápidas
                </CardTitle>
                <div className="w-10 h-10 rounded-full bg-pink-100 dark:bg-pink-900 flex items-center justify-center">
                  <PlusCircle className="w-5 h-5 text-pink-600 dark:text-pink-300" />
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-2">
              <Button
                asChild
                variant="default"
                className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700"
              >
                <a href="/evaluacion/satisfaccion/admin/encuestas/new">Crear Encuesta</a>
              </Button>

              <Button
                asChild
                variant="outline"
                className="w-full border-gray-300 text-gray-700 hover:bg-gray-100 dark:border-gray-500 dark:text-gray-200 dark:hover:bg-gray-700"
              >
                <a href="/evaluacion/satisfaccion/admin/encuestas">Ver Encuestas</a>
              </Button>
            </CardContent>
          </Card>
        </div>

        <Separator className="my-8" />

        {/* Últimas encuestas */}
        <div className="mb-6">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-2">Últimas Encuestas</h2>
          <p className="text-gray-600 dark:text-gray-300">Gestiona y visualiza tus encuestas recientes</p>
        </div>

        {loading ? (
          <Card className="p-12 text-center dark:bg-gray-800">
            <div className="flex flex-col items-center gap-3">
              <div className="w-12 h-12 border-4 border-purple-200 border-t-purple-600 rounded-full animate-spin" />
              <p className="text-gray-600 dark:text-gray-300">Cargando encuestas...</p>
            </div>
          </Card>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {surveys.slice(-4).reverse().map((survey) => (
              <Card
                key={survey.id}
                className="shadow-md hover:shadow-xl transition-all duration-300 border-t-4 border-t-purple-500 dark:bg-gray-800"
              >
                <CardHeader>
                  <CardTitle className="text-xl text-gray-900 dark:text-gray-100">
                    {survey.title}
                  </CardTitle>
                  {survey.description && (
                    <p className="text-sm text-gray-600 dark:text-gray-300 mt-2 line-clamp-2">
                      {survey.description}
                    </p>
                  )}
                </CardHeader>
                <CardContent>
                  <div className="flex gap-3">
                    <Button
                      asChild
                      size="sm"
                      className="flex-1 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700"
                    >
                      <a href={`/evaluacion/satisfaccion/admin/encuestas/${survey.id}/edit`}>
                        Editar
                      </a>
                    </Button>

                    <Button
                      asChild
                      size="sm"
                      variant="outline"
                      className="flex-1 border-gray-300 text-gray-700 hover:bg-gray-100 dark:border-gray-500 dark:text-gray-200 dark:hover:bg-gray-700"
                    >
                      <a href={`/evaluacion/satisfaccion/admin/encuestas/${survey.id}`}>
                        Ver Detalles
                      </a>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
