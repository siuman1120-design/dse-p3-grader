export type RoastLevel = "mild" | "medium" | "spicy";

export type GeminiModelId = string;

export const DEFAULT_GEMINI_MODEL = "gemini-4-hydrogen";

export const PRESET_GEMINI_MODELS: Array<{
  id: string;
  label: string;
}> = [
  {
    id: "gemini-4-hydrogen",
    label: "Gemini 4 Hydrogen（最新免費推薦：識手寫同批改最強）",
  },
  {
    id: "gemini-3.5-flash-lite",
    label: "Gemini 3.5 Flash-Lite（免費額度最高、最快，啱全班密密改）",
  },
  {
    id: "gemini-3.8-flash",
    label: "Gemini 3.8 Flash（免費高階推理，備用之選）",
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
  isDemo?: boolean;
}

export interface GradeApiRequest {
  roastLevel: RoastLevel;
  model?: GeminiModelId;
  taskNote?: string;
  studentImages: Array<{ base64: string; mimeType: string }>;
  markingSchemeImages: Array<{ base64: string; mimeType: string }>;
  dataFileImages: Array<{ base64: string; mimeType: string }>;
}
