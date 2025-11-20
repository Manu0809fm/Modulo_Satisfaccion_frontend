import axios from "axios";
import { EvaluationConfig } from "@/config/evaluation-config";

export const api = axios.create({
  baseURL: EvaluationConfig.apiUrl, // ← Solo la URL base
  headers: {
    "Content-Type": "application/json",
  },
});

/**
 * Reemplaza los parámetros tipo :id con valores reales
 */
export const buildUrl = (endpoint: string, params: Record<string, any> = {}) => {
  let url = endpoint;

  Object.keys(params).forEach((key) => {
    url = url.replace(`:${key}`, params[key]);
  });

  return url;
};
