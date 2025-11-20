"use client";

import React, { useEffect, useState } from "react";
import { api } from "@/lib/evaluacion/satisfaccion/api";
import { Button } from "@/components/evaluacion/satisfaccion/ui/button";
import { Card, CardContent } from "@/components/evaluacion/satisfaccion/ui/card";

interface Question {
  id: number;
  question: string;
}

interface Survey {
  id: number;
  title: string;
  description?: string;
  questions?: Question[];
}

const likertOptions = [
  { label: "Totalmente en Desacuerdo", value: 1 },
  { label: "En Desacuerdo", value: 2 },
  { label: "Neutral", value: 3 },
  { label: "De Acuerdo", value: 4 },
  { label: "Totalmente de Acuerdo", value: 5 },
];

export default function SurveyAnswer({ surveyId }: { surveyId: string }) {
  const [survey, setSurvey] = useState<Survey | null>(null);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    setLoading(true);
    api
      .get(`/surveys/${surveyId}/questions`) // ← CORREGIDO
      .then((res) => {
        const data = res.data?.data ?? res.data;
        setSurvey(data);
      })
      .catch((err) => {
        console.error("Error al cargar encuesta:", err);
        setMessage("Error al cargar la encuesta");
      })
      .finally(() => setLoading(false));
  }, [surveyId]);

  const handleSelect = (qid: number, val: number) => {
    setAnswers((prev) => ({ ...prev, [qid]: val }));
  };

  const handleSubmit = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!survey) return;

    const missing = (survey.questions || []).some((q) => !answers[q.id]);
    if (missing) {
      setMessage("Responde todas las preguntas antes de enviar");
      return;
    }

    const payload = {
      user_id: 1, // temporal
      answers: (survey.questions || []).map((q) => ({
        question_id: q.id,
        score: Number(answers[q.id]),
      })),
    };

    try {
      setSubmitting(true);
      const res = await api.post(`/surveys/${survey.id}/responses`, payload); // correcto ya
      setMessage(res.data?.message || "✅ Respuestas enviadas correctamente");
    } catch (err: any) {
      console.error("Error backend:", err.response?.data || err);
      const msg = err.response?.data
        ? `${err.response.data.message || ""} - ${err.response.data.error || ""}`
        : "Error al enviar las respuestas";
      setMessage(msg);
    } finally {
      setSubmitting(false);
    }
  };

  if (loading)
    return (
      <div className="flex justify-center items-center h-40">
        <div className="w-12 h-12 border-4 border-purple-300 border-t-purple-700 rounded-full animate-spin" />
      </div>
    );

  if (!survey)
    return (
      <p className="text-center text-red-500 dark:text-red-400">
        {message || "Encuesta no encontrada"}
      </p>
    );

  return (
    <div className="max-w-3xl mx-auto p-6">
      <h2 className="text-2xl font-semibold text-gray-900 dark:text-gray-100 mb-2">
        {survey.title}
      </h2>

      {survey.description && (
        <p className="text-gray-600 dark:text-gray-300 mb-6">
          {survey.description}
        </p>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        {(survey.questions || []).map((q) => (
          <Card
            key={q.id}
            className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700"
          >
            <CardContent className="p-4 space-y-4">
              <p className="font-semibold text-gray-900 dark:text-gray-100">
                {q.question}
              </p>

              <div className="flex flex-col gap-2">
                {likertOptions.map((opt) => {
                  const selected = answers[q.id] === opt.value;
                  return (
                    <label
                      key={opt.value}
                      className={`flex items-center gap-3 cursor-pointer p-3 rounded-lg border transition
                        ${
                          selected
                            ? "border-purple-600 bg-purple-50 dark:bg-purple-900"
                            : "border-gray-300 dark:border-gray-700 bg-gray-100 dark:bg-gray-800"
                        }
                      `}
                    >
                      <input
                        type="radio"
                        name={`q-${q.id}`}
                        className="hidden"
                        checked={selected}
                        onChange={() => handleSelect(q.id, opt.value)}
                      />
                      <span className="text-gray-800 dark:text-gray-200 text-sm">
                        {opt.label}
                      </span>
                    </label>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        ))}

        <Button
          type="submit"
          disabled={submitting}
          className="bg-purple-600 hover:bg-purple-700 dark:bg-purple-700 dark:hover:bg-purple-800 text-white font-semibold px-6 py-3"
        >
          {submitting ? "Enviando..." : "Enviar respuestas"}
        </Button>

        {message && (
          <p
            className={`mt-2 font-medium ${
              message.startsWith("✅")
                ? "text-green-600 dark:text-green-400"
                : "text-red-600 dark:text-red-400"
            }`}
          >
            {message}
          </p>
        )}
      </form>
    </div>
  );
}
