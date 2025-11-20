"use client";
import React, { useEffect, useState } from "react";

import { EvaluationConfig } from "@/config/evaluation-config";
import { api } from "@/lib/evaluacion/satisfaccion/api";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription
} from "@/components/evaluacion/satisfaccion/ui/card";
import { Button } from "@/components/evaluacion/satisfaccion/ui/button";
import { Separator } from "@/components/evaluacion/satisfaccion/ui/separator";

import { FileText, Download, FileSpreadsheet } from "lucide-react";

export default function ReportesList() {
  const [surveys, setSurveys] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const url = EvaluationConfig.apiUrl + EvaluationConfig.endpoints.reports.list;
    console.log("🔵 Fetch ReportesList:", url);

    setLoading(true);

    api
      .get(url)
      .then((res) => {
        setSurveys(res.data);
      })
      .catch((err) => {
        console.error("❌ Error cargando reportes:", err);
      })
      .finally(() => setLoading(false));
  }, []);

 const downloadPdf = (id: number) => {
  const pdfUrl =
    EvaluationConfig.apiUrl +
    EvaluationConfig.endpoints.reports.pdf.replace(":id", String(id));

  console.log("📄 Descargar PDF:", pdfUrl);
  window.open(pdfUrl, "_blank");
};

const downloadExcel = (id: number) => {
  const excelUrl =
    EvaluationConfig.apiUrl +
    EvaluationConfig.endpoints.reports.excel.replace(":id", String(id));

  console.log("📊 Descargar Excel:", excelUrl);
  window.open(excelUrl, "_blank");
};


  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 
                    dark:from-gray-900 dark:to-gray-950 p-6 transition-colors">
      <div className="max-w-5xl mx-auto">
        <div className="mb-8">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 
                         bg-clip-text text-transparent">
            Reportes
          </h1>
          <p className="text-gray-600 dark:text-gray-300 mt-2 transition-colors">
            Descarga reportes en PDF o Excel
          </p>
        </div>

        <Separator className="mb-8 dark:bg-gray-700 transition-colors" />

        {loading ? (
          <Card className="p-12 text-center shadow-md bg-white dark:bg-gray-900 
                           border border-gray-200 dark:border-gray-700 transition-colors">
            <div className="flex flex-col items-center gap-3">
              <div className="w-12 h-12 border-4 border-purple-200 border-t-purple-600 
                              rounded-full animate-spin"></div>
              <p className="text-gray-600 dark:text-gray-300 transition-colors">
                Cargando reportes…
              </p>
            </div>
          </Card>
        ) : surveys.length === 0 ? (
          <Card className="p-12 text-center border-2 border-dashed border-gray-300 
                           dark:border-gray-700 shadow-md bg-white dark:bg-gray-900 
                           transition-colors">
            <div className="flex flex-col items-center gap-4">
              <div className="w-16 h-16 rounded-full bg-purple-100 dark:bg-purple-800 
                              flex items-center justify-center transition-colors">
                <FileText className="w-8 h-8 text-purple-600 dark:text-purple-300" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-gray-100 transition-colors">
                  No hay reportes disponibles
                </h3>
                <p className="text-gray-600 dark:text-gray-300 transition-colors">
                  Los reportes aparecerán aquí cuando estén disponibles
                </p>
              </div>
            </div>
          </Card>
        ) : (
          <div className="grid gap-6">
            {surveys.map((s) => (
              <Card
                key={s.id}
                className="shadow-md hover:shadow-xl transition-all duration-300 
                           bg-white dark:bg-gray-900 border-t-4 border-t-purple-500
                           border border-gray-200 dark:border-gray-700 transition-colors"
              >
                <CardHeader>
                  <div className="flex items-start gap-3">
                    <div className="w-12 h-12 rounded-lg bg-gradient-to-br 
                                    from-purple-100 to-pink-100 dark:from-purple-900 
                                    dark:to-pink-900 flex items-center justify-center">
                      <FileText className="w-6 h-6 text-purple-600 dark:text-purple-300" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <CardTitle className="text-xl text-gray-900 dark:text-gray-100 transition-colors">
                        {s.title}
                      </CardTitle>
                      {s.description && (
                        <CardDescription className="mt-2 text-gray-600 dark:text-gray-300 transition-colors">
                          {s.description}
                        </CardDescription>
                      )}
                    </div>
                  </div>
                </CardHeader>

                <CardContent>
                  <div className="flex flex-wrap gap-3">
                    <Button
                      onClick={() => downloadPdf(s.id)}
                      className="flex-1 min-w-[150px] bg-gradient-to-r from-red-600 to-pink-600 
                                 hover:from-red-700 hover:to-pink-700 text-white"
                    >
                      <Download className="w-4 h-4" />
                      Descargar PDF
                    </Button>

                    <Button
                      onClick={() => downloadExcel(s.id)}
                      className="flex-1 min-w-[150px] bg-gradient-to-r from-green-600 to-emerald-600 
                                 hover:from-green-700 hover:to-emerald-700 text-white"
                    >
                      <FileSpreadsheet className="w-4 h-4" />
                      Descargar Excel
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
