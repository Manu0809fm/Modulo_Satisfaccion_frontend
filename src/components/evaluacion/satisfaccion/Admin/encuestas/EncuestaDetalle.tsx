"use client";

import React, { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/evaluacion/satisfaccion/ui/card";
import { Button } from "@/components/evaluacion/satisfaccion/ui/button";
import { Separator } from "@/components/evaluacion/satisfaccion/ui/separator";
import { ArrowLeft, FileText, CheckSquare, Users, AlertCircle } from "lucide-react";
import { api } from "@/lib/evaluacion/satisfaccion/api";
import { EvaluationConfig } from "@/config/evaluation-config";

interface Survey {
  id: number;
  title: string;
  description?: string;
  questions_count: number;
  responses_count: number;
}

interface Props {
  surveyId: string;
}

export default function EncuestaDetalle({ surveyId }: Props) {
  const [survey, setSurvey] = useState<Survey | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!surveyId) return;

    const endpoints = EvaluationConfig.endpoints;

    api.get(endpoints.responses.count)
      .then(res => {
        const surveyData = res.data.data.find((s: any) => s.id === Number(surveyId));

        if (!surveyData) {
          setError("Encuesta no encontrada");
          return;
        }

        api.get(endpoints.surveys.getById.replace(":id", surveyId))
          .then(resp => {
            const detail = resp.data.data;

            setSurvey({
              ...surveyData,
              description: detail.description ?? surveyData.description,
              questions_count: detail.questions?.length || 0,
            });
          });
      })
      .catch(err => {
        console.error(err);
        setError("Error al cargar la encuesta");
      })
      .finally(() => setLoading(false));
  }, [surveyId]);

  // ================= LOADING =================
  if (loading) return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 
    dark:from-gray-900 dark:to-gray-950 p-6 flex items-center justify-center">
      <Card className="p-12 text-center shadow-md dark:bg-gray-800 dark:border-gray-700">
        <div className="flex flex-col items-center gap-3">
          <div className="w-12 h-12 border-4 border-purple-200 border-t-purple-600 
          dark:border-purple-900 dark:border-t-purple-400 rounded-full animate-spin"></div>
          <p className="text-gray-600 dark:text-gray-300">Cargando encuesta…</p>
        </div>
      </Card>
    </div>
  );

  // ================= ERROR =================
  if (error) return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 
    dark:from-gray-900 dark:to-gray-950 p-6 flex items-center justify-center">
      <Card className="p-8 text-center border-l-4 border-l-red-500 shadow-md 
      dark:bg-gray-800 dark:border-gray-700 max-w-md">
        <div className="flex flex-col items-center gap-3">
          <div className="w-12 h-12 rounded-full bg-red-100 dark:bg-red-900 flex items-center justify-center">
            <AlertCircle className="w-6 h-6 text-red-600 dark:text-red-400" />
          </div>
          <p className="text-red-600 dark:text-red-400 font-medium">{error}</p>
        </div>
      </Card>
    </div>
  );

  // ================= SIN ENCUESTA =================
  if (!survey) return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 
    dark:from-gray-900 dark:to-gray-950 p-6 flex items-center justify-center">
      <Card className="p-12 text-center border-2 border-dashed border-gray-300 
      dark:border-gray-600 shadow-md max-w-md dark:bg-gray-800">
        <div className="flex flex-col items-center gap-4">
          <div className="w-16 h-16 rounded-full bg-purple-100 dark:bg-purple-900 flex items-center justify-center">
            <FileText className="w-8 h-8 text-purple-600 dark:text-purple-300" />
          </div>
          <p className="text-gray-900 dark:text-gray-200 font-semibold">Encuesta no encontrada</p>
        </div>
      </Card>
    </div>
  );

  // ================= DETALLE =================
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 
    dark:from-gray-900 dark:to-gray-950 p-6">
      <div className="max-w-4xl mx-auto">

        <div className="mb-8">
          <Button 
            variant="outline" 
            asChild 
            className="mb-4 h-10 border-gray-300 hover:bg-gray-100 
            dark:border-gray-700 dark:hover:bg-gray-800 dark:text-gray-200"
          >
            <a href="/evaluacion/satisfaccion/admin/encuestas" className="flex items-center gap-2">
              <ArrowLeft className="w-4 h-4" />
              Volver a encuestas
            </a>
          </Button>

          <h1 className="text-4xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 
          dark:from-purple-400 dark:to-pink-400 bg-clip-text text-transparent">
            {survey.title}
          </h1>

          {survey.description && (
            <p className="text-gray-600 dark:text-gray-300 mt-3 text-lg">{survey.description}</p>
          )}
        </div>

        <Separator className="my-8 dark:bg-gray-700" />

        {/* ================= ESTADÍSTICAS ================= */}
        <div className="mb-8">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-200 mb-4">Estadísticas</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

            {/* Preguntas */}
            <Card className="border-l-4 border-l-purple-500 shadow-md hover:shadow-lg 
            transition-shadow dark:bg-gray-800 dark:border-gray-700">
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium text-gray-600 dark:text-gray-300">
                  Total de Preguntas
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-4xl font-bold text-gray-900 dark:text-white">{survey.questions_count}</p>
              </CardContent>
            </Card>

            {/* Respuestas */}
            <Card className="border-l-4 border-l-blue-500 shadow-md hover:shadow-lg 
            transition-shadow dark:bg-gray-800 dark:border-gray-700">
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium text-gray-600 dark:text-gray-300">
                  Total de Respuestas
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-4xl font-bold text-gray-900 dark:text-white">{survey.responses_count}</p>
              </CardContent>
            </Card>

          </div>
        </div>

        {/* ================= ACCIONES ================= */}
        <Card className="shadow-lg border-t-4 border-t-purple-500 dark:bg-gray-800 dark:border-gray-700">
          <CardHeader>
            <CardTitle className="text-xl text-gray-900 dark:text-gray-200">Acciones</CardTitle>
          </CardHeader>

          <CardContent className="p-6">
            <Button 
              asChild 
              variant="outline"
              className="flex-1 h-11 border-gray-300 hover:bg-gray-100 
              dark:border-gray-700 dark:hover:bg-gray-800 dark:text-gray-200"
            >
              <a href={`/evaluacion/satisfaccion/admin/encuestas/${survey.id}/edit`}>
                <FileText className="w-4 h-4" /> Editar encuesta
              </a>
            </Button>
          </CardContent>
        </Card>

      </div>
    </div>
  );
}
