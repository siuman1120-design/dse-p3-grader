import { NextRequest, NextResponse } from "next/server";
import { GoogleGenAI, type Part } from "@google/genai";
import { buildGradingSystemPrompt, GRADING_RESPONSE_SCHEMA } from "@/lib/prompt";
import type { GeminiModelId, GradeApiRequest, GradingReport, RoastLevel } from "@/types/grading";

export const maxDuration = 60;

const ALLOWED_MODELS: GeminiModelId[] = ["gemini-2.5-flash", "gemini-2.5-pro"];
const ALLOWED_ROASTS: RoastLevel[] = ["mild", "medium", "spicy"];

export async function GET() {
  const defaultModelEnv = process.env.GEMINI_MODEL as GeminiModelId | undefined;
  const defaultModel: GeminiModelId =
    defaultModelEnv && ALLOWED_MODELS.includes(defaultModelEnv)
      ? defaultModelEnv
      : "gemini-2.5-flash";

  return NextResponse.json({
    hasServerApiKey: Boolean(process.env.GEMINI_API_KEY?.trim()),
    defaultModel,
  });
}

export async function POST(req: NextRequest) {
  try {
    const headerApiKey = req.headers.get("x-gemini-api-key")?.trim();
    const apiKey = headerApiKey || process.env.GEMINI_API_KEY?.trim();

    if (!apiKey) {
      return NextResponse.json(
        {
          error:
            "未設定 Gemini API Key！請按右上角「設定」輸入你嘅 Gemini API Key，或者喺伺服器 .env 加入 GEMINI_API_KEY。未有 Key 都可以先撳「試玩真實 DSE 範例」體驗效果！",
        },
        { status: 400 }
      );
    }

    const body = (await req.json()) as GradeApiRequest;

    if (!Array.isArray(body.studentImages) || body.studentImages.length === 0) {
      return NextResponse.json(
        { error: "請至少上載或影一張【學生作答】嘅相片，阿Sir先有卷改㗎！" },
        { status: 400 }
      );
    }

    const totalImages =
      body.studentImages.length +
      (body.markingSchemeImages?.length ?? 0) +
      (body.dataFileImages?.length ?? 0);

    if (totalImages > 20) {
      return NextResponse.json(
        { error: "一次最多上載 20 張相，請精選最關鍵嘅頁面再試！" },
        { status: 400 }
      );
    }

    const roastLevel: RoastLevel = ALLOWED_ROASTS.includes(body.roastLevel)
      ? body.roastLevel
      : "medium";

    const model: GeminiModelId =
      body.model && ALLOWED_MODELS.includes(body.model)
        ? body.model
        : ((process.env.GEMINI_MODEL as GeminiModelId) || "gemini-2.5-flash");

    const parts: Part[] = [];

    parts.push({
      text: [
        "以下係學生提交嘅 HKDSE English Paper 3 Integrated Skills 圖片資料，請仔細辨識所有手寫英文同印刷文字，嚴格按指示批改並以指定 JSON 格式回傳。",
        body.taskNote?.trim()
          ? `【額外備註／題目提示】：${body.taskNote.trim()}`
          : "【額外備註】：無（請直接從圖片中判斷題目要求與文體格式）",
        `圖片統計：學生作答 ${body.studentImages.length} 頁、Marking Scheme ${body.markingSchemeImages?.length ?? 0} 頁、Data File ${body.dataFileImages?.length ?? 0} 頁。`,
      ].join("\n"),
    });

    body.studentImages.forEach((img, idx) => {
      parts.push({ text: `--- 【學生作答 Student Writing Task - 第 ${idx + 1} 頁】 ---` });
      parts.push({
        inlineData: {
          data: img.base64,
          mimeType: img.mimeType || "image/jpeg",
        },
      });
    });

    (body.markingSchemeImages ?? []).forEach((img, idx) => {
      parts.push({ text: `--- 【評分準則 Marking Scheme - 第 ${idx + 1} 頁】 ---` });
      parts.push({
        inlineData: {
          data: img.base64,
          mimeType: img.mimeType || "image/jpeg",
        },
      });
    });

    (body.dataFileImages ?? []).forEach((img, idx) => {
      parts.push({ text: `--- 【資料檔案 Data File - 第 ${idx + 1} 頁】 ---` });
      parts.push({
        inlineData: {
          data: img.base64,
          mimeType: img.mimeType || "image/jpeg",
        },
      });
    });

    const ai = new GoogleGenAI({ apiKey });

    const response = await ai.models.generateContent({
      model,
      contents: [{ role: "user", parts }],
      config: {
        systemInstruction: buildGradingSystemPrompt(roastLevel),
        responseMimeType: "application/json",
        responseSchema: GRADING_RESPONSE_SCHEMA,
        temperature: roastLevel === "spicy" ? 0.85 : roastLevel === "medium" ? 0.72 : 0.6,
      },
    });

    const rawText = response.text;
    if (!rawText) {
      return NextResponse.json(
        { error: "Gemini 冇回傳批改內容，可能圖片太模糊或者觸發安全過濾，請影清少少再試。" },
        { status: 502 }
      );
    }

    const parsed = JSON.parse(rawText) as Omit<GradingReport, "roastLevel">;
    const report: GradingReport = {
      ...parsed,
      roastLevel,
      isDemo: false,
    };

    return NextResponse.json({ report });
  } catch (err: unknown) {
    console.error("Grading API error:", err);
    const message = err instanceof Error ? err.message : "批改過程發生未知錯誤";

    if (message.includes("API_KEY_INVALID") || message.includes("401") || message.includes("403")) {
      return NextResponse.json(
        { error: "Gemini API Key 無效或未啟用，請檢查設定入面嘅 API Key 係咪複製齊全。" },
        { status: 401 }
      );
    }

    if (message.includes("429") || message.includes("RESOURCE_EXHAUSTED")) {
      return NextResponse.json(
        { error: "Gemini API 暫時超過免費額度上限，等一分鐘再試，或者喺設定切換用 gemini-2.5-flash。" },
        { status: 429 }
      );
    }

    return NextResponse.json(
      { error: `批改失敗：${message}` },
      { status: 500 }
    );
  }
}
