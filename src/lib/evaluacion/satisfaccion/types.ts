export interface Survey {
  id: number;
  title: string;
  description?: string;
  questions?: Question[];
}

export interface Question {
  id: number;
  question_text: string;
  type: string;
  options?: Option[];
}

export interface Option {
  id: number;
  option_text: string;
}

export interface SurveyResponse {
  id: number;
  survey_id: number;
  user_id: number;
  date: string;
}
