import { NextRequest, NextResponse } from "next/server";
import { GoogleGenAI, type Part } from "@google/genai";
import { buildGradingSystemPrompt, GRADING_RESPONSE_SCHEMA } from "@/lib/prompt";
import {
  DEFAULT_GEMINI_MODEL,
  type AppLanguage,
  type GradeApiRequest,
  type GradingReport,
  type RoastLevel,
} from "@/types/grading";

export const maxDuration = 60;

const ALLOWED_ROASTS: RoastLevel[] = ["mild", "medium", "spicy"];
const MODEL_ID_PATTERN = /^[a-zA-Z0-9._-]{3,80}$/;

function resolveModelId(candidate?: string | null): string {
  const trimmed = candidate?.trim();
  if (trimmed && MODEL_ID_PATTERN.test(trimmed)) {
    return trimmed;
  }
  const envModel = process.env.GEMINI_MODEL?.trim();
  if (envModel && MODEL_ID_PATTERN.test(envModel)) {
    return envModel;
  }
  return DEFAULT_GEMINI_MODEL;
}

export async function GET() {
  return NextResponse.json({
    hasServerApiKey: Boolean(process.env.GEMINI_API_KEY?.trim()),
    defaultModel: resolveModelId(),
  });
}

export async function POST(req: NextRequest) {
  let language: AppLanguage = "zh";

  try {
    const headerApiKey = req.headers.get("x-gemini-api-key")?.trim();
    const apiKey = headerApiKey || process.env.GEMINI_API_KEY?.trim();

    const body = (await req.json()) as GradeApiRequest;
    language = body.language === "en" ? "en" : "zh";
    const isEn = language === "en";

    if (!apiKey) {
      return NextResponse.json(
        {
          error: isEn
            ? "No Gemini API Key configured yet! Click 'Set API Key' in the top-right corner, or add GEMINI_API_KEY in Vercel Environment Variables. You can also click 'Try Demo' first!"
            : "未設定 Gemini API Key！請按右上角「設定」輸入你嘅 Gemini API Key，或者喺 Vercel Environment Variables 加入 GEMINI_API_KEY。未有 Key 都可以先撳「試玩範例」體驗效果！",
        },
        { status: 400 }
      );
    }

    if (!Array.isArray(body.studentImages) || body.studentImages.length === 0) {
      return NextResponse.json(
        {
          error: isEn
            ? "Please upload or snap at least 1 photo of the Student Writing Task so I have something to grade!"
            : "請至少上載或影一張【學生作答】嘅相片，阿Sir先有卷改㗎！",
        },
        { status: 400 }
      );
    }

    const totalImages =
      body.studentImages.length +
      (body.markingSchemeImages?.length ?? 0) +
      (body.dataFileImages?.length ?? 0);

    if (totalImages > 20) {
      return NextResponse.json(
        {
          error: isEn
            ? "Maximum 20 photos per grading run — please select the most essential pages."
            : "一次最多上載 20 張相，請精選最關鍵嘅頁面再試！",
        },
        { status: 400 }
      );
    }

    const roastLevel: RoastLevel = ALLOWED_ROASTS.includes(body.roastLevel)
      ? body.roastLevel
      : "medium";

    const model = resolveModelId(body.model);

    const parts: Part[] = [];

    parts.push({
      text: isEn
        ? [
            "Below are the student's uploaded HKDSE English Paper 3 Integrated Skills files (photos and/or multi-page PDF documents). Carefully read all handwritten and printed text across every page, grade strictly per the rubric, and return the structured JSON report in witty, savage, zero-profanity English.",
            body.taskLabel?.trim()
              ? `[Target Task Being Graded]: ${body.taskLabel.trim()} (If the shared Marking Scheme/Data File covers multiple tasks, grade ONLY the student's uploaded script for this task!)`
              : "[Target Task Being Graded]: Infer from the student's uploaded script",
            body.taskNote?.trim()
              ? `[Extra Task Notes]: ${body.taskNote.trim()}`
              : "[Extra Task Notes]: None",
            `File counts: Student Script ${body.studentImages.length} file(s), Marking Scheme ${body.markingSchemeImages?.length ?? 0} file(s), Data File ${body.dataFileImages?.length ?? 0} file(s).`,
          ].join("\n")
        : [
            "以下係學生提交嘅 HKDSE English Paper 3 Integrated Skills 資料（包括相片及／或多頁 PDF 文件），請仔細辨識每一頁嘅手寫英文同印刷文字，嚴格按指示批改並以指定 JSON 格式回傳。",
            body.taskLabel?.trim()
              ? `【今次要批改嘅目標題目】：${body.taskLabel.trim()}（如共用嘅 Marking Scheme 或 Data File 包含多條題目，請只針對學生今次上載嘅呢一份作答進行批改與計分！）`
              : "【今次要批改嘅目標題目】：請根據學生作答內容自動判斷",
            body.taskNote?.trim()
              ? `【額外備註／題目提示】：${body.taskNote.trim()}`
              : "【額外備註】：無",
            `檔案統計：學生作答 ${body.studentImages.length} 個、Marking Scheme ${body.markingSchemeImages?.length ?? 0} 個、Data File ${body.dataFileImages?.length ?? 0} 個。`,
          ].join("\n"),
    });

    const formatLabel = (section: string, idx: number, mimeType?: string, name?: string) => {
      const isPdf = mimeType === "application/pdf";
      if (isPdf) {
        return `--- [${section} PDF #${idx + 1}${name ? `: ${name}` : ""} — inspect all pages] ---`;
      }
      return `--- [${section} - Page ${idx + 1}] ---`;
    };

    body.studentImages.forEach((img, idx) => {
      parts.push({ text: formatLabel("Student Writing Task", idx, img.mimeType, img.name) });
      parts.push({
        inlineData: {
          data: img.base64,
          mimeType: img.mimeType || "image/jpeg",
        },
      });
    });

    (body.markingSchemeImages ?? []).forEach((img, idx) => {
      parts.push({ text: formatLabel("Marking Scheme", idx, img.mimeType, img.name) });
      parts.push({
        inlineData: {
          data: img.base64,
          mimeType: img.mimeType || "image/jpeg",
        },
      });
    });

    (body.dataFileImages ?? []).forEach((img, idx) => {
      parts.push({ text: formatLabel("Data File", idx, img.mimeType, img.name) });
      parts.push({
        inlineData: {
          data: img.base64,
          mimeType: img.mimeType || "image/jpeg",
        },
      });
    });

    const ai = new GoogleGenAI({ apiKey });

    // Note: Gemini 3.5+ and Gemini 4 models deprecated sampling params (temperature/top_p/top_k)
    const response = await ai.models.generateContent({
      model,
      contents: [{ role: "user", parts }],
      config: {
        systemInstruction: buildGradingSystemPrompt(roastLevel, language),
        responseMimeType: "application/json",
        responseSchema: GRADING_RESPONSE_SCHEMA,
      },
    });

    const rawText = response.text;
    if (!rawText) {
      return NextResponse.json(
        {
          error: isEn
            ? "Gemini returned an empty response — the photo may be too blurry. Please snap a clearer photo and try again."
            : "Gemini 冇回傳批改內容，可能圖片太模糊或者觸發安全過濾，請影清少少再試。",
        },
        { status: 502 }
      );
    }

    const parsed = JSON.parse(rawText) as Omit<GradingReport, "roastLevel" | "language">;
    const report: GradingReport = {
      ...parsed,
      roastLevel,
      language,
      isDemo: false,
    };

    return NextResponse.json({ report, modelUsed: model });
  } catch (err: unknown) {
    console.error("Grading API error:", err);
    const isEn = language === "en";
    const message = err instanceof Error ? err.message : isEn ? "Unknown grading error" : "批改過程發生未知錯誤";

    if (message.includes("API_KEY_INVALID") || message.includes("401") || message.includes("403")) {
      return NextResponse.json(
        {
          error: isEn
            ? "Invalid or unauthorized Gemini API Key — please double-check your key in Settings."
            : "Gemini API Key 無效或未啟用，請檢查設定入面嘅 API Key 係咪複製齊全。",
        },
        { status: 401 }
      );
    }

    if (message.includes("429") || message.includes("RESOURCE_EXHAUSTED")) {
      return NextResponse.json(
        {
          error: isEn
            ? "This model hit the free rate limit. Switch to gemini-3.5-flash-lite (highest free quota) in AI Settings, or retry in a minute."
            : "呢個模型暫時超過免費額度上限，建議喺右上角「設定」轉用免費額度最高嘅 gemini-3.5-flash-lite，或者等一分鐘再試。",
        },
        { status: 429 }
      );
    }

    if (message.includes("404") || message.toLowerCase().includes("not found") || message.toLowerCase().includes("deprecated")) {
      return NextResponse.json(
        {
          error: isEn
            ? "Selected model is unavailable or deprecated. Please pick gemini-4-hydrogen or gemini-3.5-flash-lite in AI Settings."
            : "所選模型已下架或唔存在，請喺右上角「設定」改選最新免費模型 gemini-4-hydrogen 或 gemini-3.5-flash-lite。",
        },
        { status: 400 }
      );
    }

    return NextResponse.json(
      { error: isEn ? `Grading failed: ${message}` : `批改失敗：${message}` },
      { status: 500 }
    );
  }
}
