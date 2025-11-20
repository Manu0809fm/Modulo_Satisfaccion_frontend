"use client";

import React, { useEffect, useState } from "react";
import {
  Card, CardContent, CardHeader, CardTitle, CardDescription
} from "@/components/evaluacion/satisfaccion/ui/card";
import { Button } from "@/components/evaluacion/satisfaccion/ui/button";
import { Separator } from "@/components/evaluacion/satisfaccion/ui/separator";
import { FileText, Edit, Trash2, Eye, Plus, AlertCircle } from "lucide-react";

import { api } from "@/lib/evaluacion/satisfaccion/api";
import { EvaluationConfig } from "@/config/evaluation-config";

interface Survey {
  id: number;
  title: string;
  description?: string;
}

export default function EncuestasList() {
  const [surveys, setSurveys] = useState<Survey[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // URL limpia del endpoint
  const ENDPOINT_LIST = EvaluationConfig.endpoints.surveys.list;

  const fetchSurveys = async () => {
    try {
      setLoading(true);

      const res = await api.get(ENDPOINT_LIST);

      setSurveys(res.data.data || res.data);
      setError(null);
    } catch (err) {
      console.error(err);
      setError("Error al cargar encuestas");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSurveys();
  }, []);

  const handleDeleteSurvey = async (id: number) => {
    if (!window.confirm("¿Seguro quieres eliminar esta encuesta?")) return;

    const url = EvaluationConfig.endpoints.surveys.delete.replace(":id", String(id));

    try {
      await api.delete(url);
      alert("✅ Encuesta eliminada correctamente");
      fetchSurveys();
    } catch (err: any) {
      console.error(err);
      alert("❌ Error al eliminar: " + (err.response?.data?.error || err.message));
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-950 p-6 transition-colors">
      <div className="max-w-5xl mx-auto">

        {/* HEADER */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
          <div>
            <h1 className="text-4xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
              Encuestas
            </h1>
            <p className="text-gray-600 dark:text-gray-300 mt-2 transition-colors">
              Gestiona todas tus encuestas desde aquí
            </p>
          </div>

          <Button
            asChild
            className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 shadow-lg"
          >
            <a className="flex items-center gap-2" href="/evaluacion/satisfaccion/admin/encuestas/new">
              <Plus className="w-4 h-4" />
              Crear nueva encuesta
            </a>
          </Button>
        </div>

        <Separator className="mb-8" />

        {/* LOADING */}
        {loading && (
          <Card className="p-12 text-center shadow-md bg-white dark:bg-gray-900 dark:border-gray-700 transition-colors">
            <div className="flex flex-col items-center gap-3">
              <div className="w-12 h-12 border-4 border-purple-200 dark:border-purple-900 border-t-purple-600 dark:border-t-purple-400 rounded-full animate-spin"></div>
              <p className="text-gray-600 dark:text-gray-300 transition-colors">
                Cargando encuestas…
              </p>
            </div>
          </Card>
        )}

        {/* ERROR */}
        {error && (
          <Card className="p-8 text-center border-l-4 border-l-red-500 bg-white dark:bg-gray-900 dark:border-gray-700 shadow-md">
            <div className="flex flex-col items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-red-100 dark:bg-red-900/40 flex items-center justify-center">
                <AlertCircle className="w-6 h-6 text-red-600 dark:text-red-400" />
              </div>
              <p className="text-red-600 dark:text-red-400 font-medium">{error}</p>
            </div>
          </Card>
        )}

        {/* LISTA */}
        {!loading && !error && (
          <>
            {surveys.length === 0 ? (
              <Card className="p-12 text-center border-2 border-dashed border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 shadow-md">
                <div className="flex flex-col items-center gap-4">
                  <div className="w-16 h-16 rounded-full bg-purple-100 dark:bg-purple-900 flex items-center justify-center">
                    <FileText className="w-8 h-8 text-purple-600 dark:text-purple-300" />
                  </div>

                  <div>
                    <h3 className="text-xl font-bold text-gray-900 dark:text-gray-100">
                      No hay encuestas registradas
                    </h3>
                    <p className="text-gray-600 dark:text-gray-300 mb-4">
                      Comienza creando tu primera encuesta
                    </p>
                  </div>

                  <Button asChild>
                    <a href="/evaluacion/satisfaccion/admin/encuestas/new">Crear una encuesta</a>
                  </Button>
                </div>
              </Card>
            ) : (
              <div className="grid gap-6">
                {surveys.map((survey) => (
                  <Card
                    key={survey.id}
                    className="shadow-md hover:shadow-xl transition-all duration-300 border-t-4 border-t-purple-500 bg-white dark:bg-gray-900 dark:border-gray-700"
                  >
                    {/* HEADER */}
                    <CardHeader>
                      <div className="flex items-start gap-3">
                        <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-purple-100 to-pink-100 dark:from-purple-900 dark:to-pink-900 flex items-center justify-center flex-shrink-0">
                          <FileText className="w-6 h-6 text-purple-600 dark:text-purple-300" />
                        </div>

                        <div className="flex-1 min-w-0">
                          <CardTitle className="text-xl text-gray-900 dark:text-gray-100">
                            {survey.title}
                          </CardTitle>

                          {survey.description && (
                            <CardDescription className="mt-2 text-gray-600 dark:text-gray-300">
                              {survey.description}
                            </CardDescription>
                          )}
                        </div>
                      </div>
                    </CardHeader>

                    {/* ACCIONES */}
                    <CardContent>
                      <div className="flex flex-wrap gap-3">

                        <Button
                          asChild
                          variant="outline"
                          className="flex-1 min-w-[120px] dark:hover:bg-purple-900/30 dark:border-gray-600"
                        >
                          <a
                            href={`/evaluacion/satisfaccion/admin/encuestas/${survey.id}`}
                            className="flex items-center justify-center gap-2"
                          >
                            <Eye className="w-4 h-4" />
                            Ver detalles
                          </a>
                        </Button>

                        <Button
                          asChild
                          className="flex-1 min-w-[120px] bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700"
                        >
                          <a
                            href={`/evaluacion/satisfaccion/admin/encuestas/${survey.id}/edit`}
                            className="flex items-center justify-center gap-2"
                          >
                            <Edit className="w-4 h-4" />
                            Editar
                          </a>
                        </Button>

                        <Button
                          variant="destructive"
                          onClick={() => handleDeleteSurvey(survey.id)}
                          className="flex-1 min-w-[120px] flex items-center justify-center gap-2"
                        >
                          <Trash2 className="w-4 h-4" />
                          Eliminar
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
