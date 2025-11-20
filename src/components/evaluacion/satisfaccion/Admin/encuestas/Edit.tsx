import React, { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/evaluacion/satisfaccion/ui/card";
import { Button } from "@/components/evaluacion/satisfaccion/ui/button";
import { Input } from "@/components/evaluacion/satisfaccion/ui/input";
import { Textarea } from "@/components/evaluacion/satisfaccion/ui/textarea";
import { Separator } from "@/components/evaluacion/satisfaccion/ui/separator";
import { Trash2, AlertCircle } from "lucide-react";
import { api } from "@/lib/evaluacion/satisfaccion/api";
import { EvaluationConfig } from "@/config/evaluation-config";

interface Question { id: number; question: string; }
interface Survey { id: number; title: string; description?: string; questions?: Question[]; }
interface Props { surveyId?: string; }

export default function Edit({ surveyId }: Props) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [questions, setQuestions] = useState<Question[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // ------------------------------
  // 🔥 ENDPOINTS CORREGIDOS
  // ------------------------------
  const getSurveyEndpoint = EvaluationConfig.endpoints.surveys.getById.replace(":id", surveyId || "");
  const updateSurveyEndpoint = EvaluationConfig.endpoints.surveys.update.replace(":id", surveyId || "");

  useEffect(() => {
    if (!surveyId) return;

    api.get(getSurveyEndpoint)
      .then(res => {
        const survey: Survey = res.data.data;
        setTitle(survey.title || "");
        setDescription(survey.description || "");
        setQuestions(survey.questions || []);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setError("Error al cargar la encuesta");
        setLoading(false);
      });
  }, [surveyId]);

  const handleAddQuestion = () =>
    setQuestions([...questions, { id: 0, question: "" }]);

  const handleRemoveQuestion = (index: number) =>
    setQuestions(questions.filter((_, i) => i !== index));

  const handleQuestionChange = (index: number, value: string) => {
    const updated = [...questions];
    updated[index].question = value;
    setQuestions(updated);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!title.trim()) return alert("Completa el título");
    if (questions.some(q => !q.question.trim())) return alert("Completa todas las preguntas");

    const payload = {
      title,
      description,
      questions: questions.map(q => q.question),
    };

    try {
      setSaving(true);

      const res = await api.put(updateSurveyEndpoint, payload);

      if (res.data.success) {
        alert("✅ Encuesta actualizada correctamente");
        window.location.href = "/evaluacion/satisfaccion/admin/encuestas";
      } else {
        alert("❌ Error: " + res.data.message);
      }
    } catch (err: any) {
      console.error(err);
      alert("❌ Error: " + (err.response?.data?.error || err.message));
    } finally {
      setSaving(false);
    }
  };

  // ------------------------------
  // UI - NO CAMBIÉ NADA
  // ------------------------------

  if (loading)
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-950 p-6 flex items-center justify-center">
        <Card className="p-12 text-center shadow-md dark:bg-gray-800 dark:text-gray-200">
          <div className="flex flex-col items-center gap-3">
            <div className="w-12 h-12 border-4 border-purple-200 border-t-purple-600 rounded-full animate-spin"></div>
            <p className="text-gray-600 dark:text-gray-300">Cargando encuesta…</p>
          </div>
        </Card>
      </div>
    );

  if (error)
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-950 p-6 flex items-center justify-center">
        <Card className="p-8 text-center border-l-4 border-l-red-500 shadow-md max-w-md dark:bg-gray-800 dark:text-gray-100">
          <div className="flex flex-col items-center gap-3">
            <div className="w-12 h-12 rounded-full bg-red-100 dark:bg-red-900 flex items-center justify-center">
              <AlertCircle className="w-6 h-6 text-red-600 dark:text-red-400" />
            </div>
            <p className="text-red-600 dark:text-red-400 font-medium">{error}</p>
          </div>
        </Card>
      </div>
    );

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-950 p-6">
      <div className="max-w-4xl mx-auto">
        <div className="mb-8">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
            Editar Encuesta
          </h1>
          <p className="text-gray-600 dark:text-gray-300 mt-2">Modifica los detalles de tu encuesta</p>
        </div>

        <Card className="shadow-lg border-t-4 border-t-purple-500 dark:bg-gray-800 dark:border-gray-700">
          <CardHeader className="bg-gradient-to-r from-purple-50 to-pink-50 dark:from-gray-800 dark:to-gray-700">
            <CardTitle className="text-2xl text-gray-900 dark:text-gray-100">Información de la Encuesta</CardTitle>
          </CardHeader>

          <CardContent className="p-6">
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* TÍTULO */}
              <div className="space-y-2">
                <label className="text-sm font-semibold dark:text-gray-200">Título</label>
                <Input
                  value={title}
                  onChange={e => setTitle(e.target.value)}
                  placeholder="Título de la encuesta"
                  required
                  className="dark:bg-gray-900 dark:text-gray-100"
                />
              </div>

              {/* DESCRIPCIÓN */}
              <div className="space-y-2">
                <label className="text-sm font-semibold dark:text-gray-200">Descripción</label>
                <Textarea
                  value={description}
                  onChange={e => setDescription(e.target.value)}
                  rows={3}
                  className="dark:bg-gray-900 dark:text-gray-100 resize-none"
                />
              </div>

              <Separator className="my-6 dark:bg-gray-700" />

              {/* PREGUNTAS */}
              <div className="space-y-4">
                <h3 className="text-lg font-semibold dark:text-gray-100">Preguntas</h3>

                <div className="space-y-3">
                  {questions.map((q, i) => (
                    <div key={i} className="flex items-start gap-3 p-4 border rounded-lg dark:border-gray-700 dark:bg-gray-900">
                      <Input
                        value={q.question}
                        onChange={e => handleQuestionChange(i, e.target.value)}
                        required
                        className="flex-1 dark:bg-gray-800 dark:text-gray-100"
                      />
                      {questions.length > 1 && (
                        <Button
                          type="button"
                          variant="outline"
                          size="icon"
                          onClick={() => handleRemoveQuestion(i)}
                          className="border-red-400 text-red-600"
                        >
                          <Trash2 />
                        </Button>
                      )}
                    </div>
                  ))}
                </div>

                <Button
                  type="button"
                  variant="outline"
                  onClick={handleAddQuestion}
                  className="w-full dark:border-purple-600 dark:text-purple-300"
                >
                  + Agregar pregunta
                </Button>
              </div>

              <Separator className="my-6 dark:bg-gray-700" />

              {/* BOTONES */}
              <div className="flex gap-3">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => (window.location.href = "/evaluacion/satisfaccion/admin/encuestas")}
                >
                  Cancelar
                </Button>

                <Button type="submit" disabled={saving} className="bg-gradient-to-r from-purple-600 to-pink-600 text-white">
                  {saving ? "Actualizando…" : "Guardar cambios"}
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
