/**
 * @file evaluation-config.ts
 * @description Configuración del módulo Evaluación - Satisfacción.
 * Centraliza todos los endpoints del backend para el frontend.
 */

export const EvaluationConfig = {
  //apiUrl: "https://instituto.cetivirgendelapuerta.com/academico/backend/public",
   apiUrl: "http://127.0.0.1:8000",

  environment: "development",

  endpoints: {
    test: "/api/test",

    surveys: {
      list: "/api/surveys",
      create: "/api/surveys",
      getById: "/api/surveys/:id",
      update: "/api/surveys/:id",
      delete: "/api/surveys/:id",

      /** Encuestas activas para estudiantes */
      studentActive: "/api/student/surveys",

      /** Encuesta + preguntas (vista pública del estudiante) */
      surveyWithQuestions: "/api/surveys/:id/questions",

      /** Enviar respuestas */
      sendResponses: "/api/surveys/:survey_id/responses",

      /** Análisis / estadísticas */
      analysis: "/api/surveys/:id/analysis",
    },

    responses: {
      /** Todas las respuestas (opcional) */
      list: "/api/responses",

      /** Contador general para dashboard */
      count: "/api/responses/count",
    },

    questions: {
      /** Obtener preguntas */
      listBySurvey: "/api/surveys/:surveyId/questions",

      /** Crear preguntas */
      create: "/api/surveys/:surveyId/questions",

      /** Eliminar pregunta */
      delete: "/api/questions/:id",
    },

    reports: {
      list: "/api/reports",
      generateSurvey: "/api/reports/survey/:id",
      pdf: "/api/reports/survey/:id/pdf",
      excel: "/api/reports/survey/:id/excel",
    },
  },
};
