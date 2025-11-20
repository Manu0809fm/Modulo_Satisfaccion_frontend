"use client";

import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/evaluacion/satisfaccion/ui/card";
import { Button } from "@/components/evaluacion/satisfaccion/ui/button";
import { Input } from "@/components/evaluacion/satisfaccion/ui/input";
import { Textarea } from "@/components/evaluacion/satisfaccion/ui/textarea";
import { Separator } from "@/components/evaluacion/satisfaccion/ui/separator";
import { Plus, Trash2, Save, ArrowLeft } from "lucide-react";

import { api } from "@/lib/evaluacion/satisfaccion/api";
import { EvaluationConfig } from "@/config/evaluation-config";

export default function New() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [questions, setQuestions] = useState<string[]>([""]);
  const [loading, setLoading] = useState(false);

  const handleAddQuestion = () => setQuestions([...questions, ""]);
  const handleRemoveQuestion = (index: number) =>
    setQuestions(questions.filter((_, i) => i !== index));

  const handleQuestionChange = (index: number, value: string) => {
    const updated = [...questions];
    updated[index] = value;
    setQuestions(updated);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!title.trim()) return alert("Completa el título de la encuesta");
    if (questions.some((q) => !q.trim())) return alert("Completa todas las preguntas");

    const payload = { title, description, questions };

    try {
      setLoading(true);

      const url = EvaluationConfig.endpoints.surveys.create;

      const response = await api.post(url, payload);

      if (response.data.success) {
        alert("✅ Encuesta creada correctamente");
        setTitle("");
        setDescription("");
        setQuestions([""]);
      } else {
        alert("❌ Error: " + response.data.message);
      }
    } catch (err: any) {
      console.error(err);
      alert("❌ Error: " + (err.response?.data?.error || err.message));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800 p-6">
      <div className="max-w-4xl mx-auto">
        <div className="mb-8">
          <Button 
            variant="outline" 
            asChild 
            className="mb-4 h-10 border-gray-300 dark:border-gray-600 hover:bg-gray-100 dark:hover:bg-gray-700"
          >
            <a href="/evaluacion/satisfaccion/admin/encuestas" className="flex items-center gap-2 text-gray-900 dark:text-gray-100">
              <ArrowLeft className="w-4 h-4" />
              Volver a encuestas
            </a>
          </Button>
          
          <h1 className="text-4xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
            Crear Nueva Encuesta
          </h1>
          <p className="text-gray-600 dark:text-gray-300 mt-2">Completa la información para crear tu encuesta</p>
        </div>

        <Card className="shadow-lg border-t-4 border-t-purple-500 bg-white dark:bg-gray-900">
          <CardHeader className="bg-gradient-to-r from-purple-50 to-pink-50 dark:from-gray-800 dark:to-gray-700">
            <CardTitle className="text-2xl text-gray-900 dark:text-gray-100">Información de la Encuesta</CardTitle>
          </CardHeader>

          <CardContent className="p-6">
            <form onSubmit={handleSubmit} className="space-y-6">
              
              {/* TÍTULO */}
              <div className="space-y-2">
                <label className="text-sm font-semibold text-gray-700 dark:text-gray-300">Título de la encuesta</label>
                <Input
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="Ej: Satisfacción de laboratorios"
                  required
                  className="h-11 border-gray-300 dark:border-gray-600 focus:border-purple-500 dark:bg-gray-800 dark:text-gray-100"
                />
              </div>

              {/* DESCRIPCIÓN */}
              <div className="space-y-2">
                <label className="text-sm font-semibold text-gray-700 dark:text-gray-300">Descripción</label>
                <Textarea
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Breve descripción de la encuesta"
                  rows={3}
                  className="border-gray-300 dark:border-gray-600 focus:border-purple-500 dark:bg-gray-800 dark:text-gray-100"
                />
              </div>

              <Separator className="my-6 dark:border-gray-700" />

              {/* PREGUNTAS */}
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">Preguntas</h3>
                  <span className="text-sm text-gray-500 dark:text-gray-400">{questions.length} pregunta(s)</span>
                </div>

                <div className="space-y-3">
                  {questions.map((q, i) => (
                    <div key={i} className="flex items-start gap-3 p-4 border-2 border-gray-200 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 transition-colors">
                      <div className="flex-shrink-0 w-8 h-8 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center text-white font-bold text-sm mt-1.5">
                        {i + 1}
                      </div>

                      <Input
                        value={q}
                        onChange={(e) => handleQuestionChange(i, e.target.value)}
                        placeholder={`Pregunta ${i + 1}`}
                        required
                        className="flex-1 h-11 border-gray-300 dark:border-gray-600 focus:border-purple-500 dark:bg-gray-700 dark:text-gray-100"
                      />

                      {questions.length > 1 && (
                        <Button
                          type="button"
                          variant="outline"
                          size="icon"
                          onClick={() => handleRemoveQuestion(i)}
                          className="h-11 w-11 border-red-300 text-red-600 dark:border-red-600 dark:text-red-400"
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      )}
                    </div>
                  ))}
                </div>

                <Button
                  type="button"
                  variant="outline"
                  onClick={handleAddQuestion}
                  className="w-full h-11 border-2 border-dashed border-purple-300 dark:border-purple-600 text-purple-700 dark:text-purple-300"
                >
                  Agregar pregunta
                </Button>
              </div>

              <Separator className="my-6 dark:border-gray-700" />

              {/* GUARDAR */}
              <Button
                type="submit"
                disabled={loading}
                className="w-full h-11 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white"
              >
                {loading ? "Creando..." : "Guardar encuesta"}
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
