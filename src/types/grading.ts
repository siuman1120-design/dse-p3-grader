export type RoastLevel = "mild" | "medium" | "spicy";

export type AppLanguage = "zh" | "en";

export type GeminiModelId = string;

export const DEFAULT_GEMINI_MODEL = "gemini-4-hydrogen";

export const PRESET_GEMINI_MODELS: Array<{
  id: string;
  labelZh: string;
  labelEn: string;
}> = [
  {
    id: "gemini-4-hydrogen",
    labelZh: "Gemini 4 Hydrogen（最新免費推薦：識手寫同批改最強）",
    labelEn: "Gemini 4 Hydrogen (Latest Free Pick: Best handwriting & grading)",
  },
  {
    id: "gemini-3.5-flash-lite",
    labelZh: "Gemini 3.5 Flash-Lite（免費額度最高、最快，啱全班密密改）",
    labelEn: "Gemini 3.5 Flash-Lite (Highest free quota & fastest for classes)",
  },
  {
    id: "gemini-3.8-flash",
    labelZh: "Gemini 3.8 Flash（免費高階推理，備用之選）",
    labelEn: "Gemini 3.8 Flash (Free-tier reasoning backup)",
  },
];

export type UploadBucket = "student" | "markingScheme" | "dataFile";

export interface UploadedImage {
  id: string;
  name: string;
  dataUrl: string; // data:image/jpeg;base64,...
  mimeType: string;
  sizeKb: number;
}

export type PointStatus = "hit" | "partial" | "missed" | "wrong";

export interface ContentPointResult {
  point: string;
  status: PointStatus;
  dataFileRef: string;
  comment: string;
  howToFix: string;
}

export interface LanguageCorrection {
  original: string;
  revised: string;
  category: string;
  roastExplanation: string;
}

export interface FormatCheckItem {
  item: string;
  passed: boolean;
  note: string;
}

export interface GradingReport {
  meta: {
    taskTitle: string;
    partTrack: string; // e.g., "Part B2" | "Part B1" | "Integrated Task"
    detectedTextType: string;
    targetAudience: string;
    estimatedDseLevel: string; // e.g., "5**", "5*", "5", "4", "3", "2", "1"
    wordCountEstimate: number;
    handwritingRoast: string;
  };
  roastLevel: RoastLevel;
  roastHeadline: string;
  overallVerdict: string;
  topPriorityFix: string;
  totalScore: number;
  totalMax: number;
  scores: {
    taskCompletion: {
      score: number;
      max: number;
      summaryRoast: string;
      points: ContentPointResult[];
    };
    language: {
      score: number;
      max: number;
      summaryRoast: string;
      liftingAlert: string;
      corrections: LanguageCorrection[];
    };
    coherence: {
      score: number;
      max: number;
      summaryRoast: string;
      tips: string[];
    };
    appropriacy: {
      score: number;
      max: number;
      detectedFormat: string;
      expectedFormat: string;
      toneCheck: string;
      summaryRoast: string;
      formatChecklist: FormatCheckItem[];
    };
  };
  upgradedSample: {
    weakOriginal: string;
    bandFiveDoubleStarRewrite: string;
    whyItWorks: string;
  };
  language?: AppLanguage;
  isDemo?: boolean;
}

export interface GradeApiRequest {
  roastLevel: RoastLevel;
  language?: AppLanguage;
  model?: GeminiModelId;
  taskNote?: string;
  taskLabel?: string;
  studentImages: Array<{ base64: string; mimeType: string; name?: string }>;
  markingSchemeImages: Array<{ base64: string; mimeType: string; name?: string }>;
  dataFileImages: Array<{ base64: string; mimeType: string; name?: string }>;
}

export interface TaskSubmission {
  id: string;
  label: string;
  taskNote: string;
  files: UploadedImage[];
}

export type TaskGradeStatus = "idle" | "grading" | "done" | "error";

export interface GradedTaskEntry {
  taskId: string;
  taskLabel: string;
  status: TaskGradeStatus;
  report?: GradingReport;
  error?: string;
}
