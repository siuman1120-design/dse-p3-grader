"use client";

import { useEffect, useState } from "react";
import {
  Settings,
  Sparkles,
  PenLine,
  Loader2,
  AlertCircle,
  Trash2,
  FileCheck2,
  BookOpenCheck,
  Languages,
  Stamp,
} from "lucide-react";
import {
  DEFAULT_GEMINI_MODEL,
  type GeminiModelId,
  type GradingReport,
  type RoastLevel,
  type UploadedImage,
} from "@/types/grading";
import { stripDataUrlPrefix } from "@/lib/imageUtils";
import { DEMO_REPORTS } from "@/lib/demoData";
import { ImageUploadTray } from "@/components/ImageUploadTray";
import { RoastLevelSelector } from "@/components/RoastLevelSelector";
import { GradingReportView } from "@/components/GradingReportView";
import { SettingsModal } from "@/components/SettingsModal";

const STORAGE_API_KEY = "red_pen_sir_gemini_key";
const STORAGE_MODEL = "red_pen_sir_gemini_model";
const DEPRECATED_MODELS = new Set(["gemini-2.5-flash", "gemini-2.5-pro", "gemini-3.5-flash"]);

export default function HomePage() {
  const [studentImages, setStudentImages] = useState<UploadedImage[]>([]);
  const [markingSchemeImages, setMarkingSchemeImages] = useState<UploadedImage[]>([]);
  const [dataFileImages, setDataFileImages] = useState<UploadedImage[]>([]);
  const [taskNote, setTaskNote] = useState("");
  const [roastLevel, setRoastLevel] = useState<RoastLevel>("medium");

  const [report, setReport] = useState<GradingReport | null>(null);
  const [isGrading, setIsGrading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const [settingsOpen, setSettingsOpen] = useState(false);
  const [hasServerApiKey, setHasServerApiKey] = useState(false);
  const [apiKey, setApiKey] = useState("");
  const [model, setModel] = useState<GeminiModelId>(DEFAULT_GEMINI_MODEL);

  useEffect(() => {
    let cancelled = false;

    async function hydrateConfig() {
      let savedKey = "";
      let savedModel: GeminiModelId = "";
      try {
        savedKey = window.localStorage.getItem(STORAGE_API_KEY) || "";
        const storedModel = window.localStorage.getItem(STORAGE_MODEL)?.trim() || "";
        if (storedModel && !DEPRECATED_MODELS.has(storedModel)) {
          savedModel = storedModel;
        } else if (storedModel && DEPRECATED_MODELS.has(storedModel)) {
          window.localStorage.removeItem(STORAGE_MODEL);
        }
      } catch {
        // Ignore storage access errors
      }

      let serverHasKey = false;
      let serverDefaultModel = DEFAULT_GEMINI_MODEL;
      try {
        const res = await fetch("/api/grade");
        if (res.ok) {
          const data = await res.json();
          if (typeof data?.hasServerApiKey === "boolean") {
            serverHasKey = data.hasServerApiKey;
          }
          if (typeof data?.defaultModel === "string" && data.defaultModel.trim()) {
            serverDefaultModel = data.defaultModel.trim();
          }
        }
      } catch {
        // Ignore config check errors
      }

      if (!cancelled) {
        setApiKey(savedKey);
        setModel(savedModel || serverDefaultModel);
        setHasServerApiKey(serverHasKey);
      }
    }

    void hydrateConfig();
    return () => {
      cancelled = true;
    };
  }, []);

  function handleSaveSettings(nextKey: string, nextModel: GeminiModelId) {
    setApiKey(nextKey);
    setModel(nextModel);
    try {
      if (nextKey) {
        window.localStorage.setItem(STORAGE_API_KEY, nextKey);
      } else {
        window.localStorage.removeItem(STORAGE_API_KEY);
      }
      window.localStorage.setItem(STORAGE_MODEL, nextModel);
    } catch {
      // Ignore storage access errors
    }
  }

  function handleLoadDemo(level: RoastLevel = roastLevel) {
    setErrorMessage(null);
    setRoastLevel(level);
    setReport(DEMO_REPORTS[level]);
  }

  function handleRoastChange(nextLevel: RoastLevel) {
    setRoastLevel(nextLevel);
    if (report?.isDemo) {
      setReport(DEMO_REPORTS[nextLevel]);
    }
  }

  function handleResetAll() {
    setStudentImages([]);
    setMarkingSchemeImages([]);
    setDataFileImages([]);
    setTaskNote("");
    setReport(null);
    setErrorMessage(null);
  }

  async function handleStartGrading() {
    if (studentImages.length === 0) {
      setErrorMessage("請先影低或上載最少 1 張【學生作答】相片，阿Sir先可以開紅筆改卷㗎！");
      return;
    }

    setErrorMessage(null);
    setIsGrading(true);

    try {
      const headers: Record<string, string> = {
        "Content-Type": "application/json",
      };
      if (apiKey.trim()) {
        headers["x-gemini-api-key"] = apiKey.trim();
      }

      const res = await fetch("/api/grade", {
        method: "POST",
        headers,
        body: JSON.stringify({
          roastLevel,
          model,
          taskNote,
          studentImages: studentImages.map((img) => ({
            base64: stripDataUrlPrefix(img.dataUrl),
            mimeType: img.mimeType,
          })),
          markingSchemeImages: markingSchemeImages.map((img) => ({
            base64: stripDataUrlPrefix(img.dataUrl),
            mimeType: img.mimeType,
          })),
          dataFileImages: dataFileImages.map((img) => ({
            base64: stripDataUrlPrefix(img.dataUrl),
            mimeType: img.mimeType,
          })),
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "批改請求失敗，請稍後再試。");
      }

      setReport(data.report as GradingReport);
    } catch (err) {
      setErrorMessage(err instanceof Error ? err.message : "批改失敗，請檢查網絡或 API Key 設定。");
    } finally {
      setIsGrading(false);
    }
  }

  const totalPhotoCount =
    studentImages.length + markingSchemeImages.length + dataFileImages.length;

  return (
    <>
      <header className="top-bar">
        <div className="top-bar-inner">
          <div className="brand">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/icon-192.png" alt="紅筆阿Sir 標誌" className="brand-icon" />
            <div className="brand-text">
              <h1>紅筆阿Sir</h1>
              <p>HKDSE Paper 3 Integrated Skills 毒舌批改助手</p>
            </div>
          </div>

          <div className="top-actions">
            <button
              type="button"
              className="icon-btn icon-btn-accent"
              onClick={() => handleLoadDemo(roastLevel)}
            >
              <Sparkles size={15} />
              <span>試玩範例</span>
            </button>
            <button
              type="button"
              className="icon-btn"
              onClick={() => setSettingsOpen(true)}
              aria-label="開啟 Gemini 設定"
            >
              <Settings size={15} />
              <span>{hasServerApiKey || apiKey ? "AI 設定" : "設定 Key"}</span>
            </button>
          </div>
        </div>
      </header>

      <main className="page-shell">
        <section className="intro-strip">
          <div className="intro-copy">
            <h2>影低份卷、Marking Scheme 同 Data File，30 秒紅筆串醒你</h2>
            <p>
              專攻 HKDSE 英文 Paper 3 Part B：逐點核對 Content Points、執走中式英文與照抄 (Lifting)、檢查 Format 同語氣，用地道廣東話風趣幽默串到你記得點改——全程零粗口。
            </p>
          </div>
          <div className="intro-demo-group">
            {totalPhotoCount > 0 && (
              <button type="button" className="icon-btn" onClick={handleResetAll}>
                <Trash2 size={14} />
                <span>清空重來</span>
              </button>
            )}
          </div>
        </section>

        <div className="workspace-grid">
          {/* Left Column: Photo Uploads & Roast Controls */}
          <div className="left-column">
            <ImageUploadTray
              stepNumber="1"
              title="學生作答 (Writing Task)"
              subtitle="影低你寫嘅手寫或打字文章（可影多頁，自動壓縮）"
              required
              images={studentImages}
              onAddImages={(imgs) => setStudentImages((prev) => [...prev, ...imgs])}
              onRemoveImage={(id) =>
                setStudentImages((prev) => prev.filter((img) => img.id !== id))
              }
            />

            <ImageUploadTray
              stepNumber="2"
              title="評分準則 (Marking Scheme)"
              subtitle="影低官方或老師派嘅 Content Points / 評分表，核分最準"
              images={markingSchemeImages}
              onAddImages={(imgs) => setMarkingSchemeImages((prev) => [...prev, ...imgs])}
              onRemoveImage={(id) =>
                setMarkingSchemeImages((prev) => prev.filter((img) => img.id !== id))
              }
            />

            <ImageUploadTray
              stepNumber="3"
              title="資料檔案 (Data File)"
              subtitle="影低電郵、備忘錄、表格或錄音筆記，捉實漏點同照抄"
              images={dataFileImages}
              onAddImages={(imgs) => setDataFileImages((prev) => [...prev, ...imgs])}
              onRemoveImage={(id) =>
                setDataFileImages((prev) => prev.filter((img) => img.id !== id))
              }
            />

            <section className="paper-card">
              <div className="card-header" style={{ marginBottom: 8 }}>
                <div className="card-title-group">
                  <span className="step-badge">4</span>
                  <div>
                    <h3 className="card-title">題目補充備註（選填）</h3>
                    <p className="card-subtitle">例如：Part B2 Task 9 寫 Formal Email 俾校長，限 200 字</p>
                  </div>
                </div>
              </div>
              <textarea
                id="task-note-input"
                className="note-input"
                placeholder="可留空。如有特別要求（例如文體、指定對象或特別改動），寫喺度阿Sir會跟足改..."
                value={taskNote}
                onChange={(e) => setTaskNote(e.target.value)}
              />
            </section>

            <RoastLevelSelector value={roastLevel} onChange={handleRoastChange} />

            {errorMessage && (
              <div className="error-banner" role="alert">
                <AlertCircle size={17} style={{ flexShrink: 0, marginTop: 2 }} />
                <span>{errorMessage}</span>
              </div>
            )}

            <button
              id="start-grade-btn"
              type="button"
              className="grade-btn"
              disabled={isGrading}
              onClick={handleStartGrading}
            >
              {isGrading ? (
                <>
                  <Loader2 size={19} className="loading-spinner" />
                  <span>阿Sir 拎緊紅筆逐隻字核對中...</span>
                </>
              ) : (
                <>
                  <PenLine size={19} />
                  <span>
                    開始毒舌紅筆批改
                    {totalPhotoCount > 0 ? `（共 ${totalPhotoCount} 頁相）` : ""}
                  </span>
                </>
              )}
            </button>
          </div>

          {/* Right Column: Grading Report or Ready State */}
          <div>
            {isGrading ? (
              <section className="empty-report-card">
                <div className="empty-stamp">
                  <Loader2 size={32} className="loading-spinner" />
                </div>
                <h3>阿Sir 飲緊齋啡改緊你份卷...</h3>
                <p>
                  正在用 Gemini 視覺模型讀取你嘅手寫英文、核對 Marking Scheme 重點同 Data File 陷阱，通常需要 10–25 秒，唔好閂網頁呀！
                </p>
              </section>
            ) : report ? (
              <GradingReportView report={report} onDemoSwitchRoast={handleRoastChange} />
            ) : (
              <section className="empty-report-card">
                <div className="empty-stamp">
                  <Stamp size={32} />
                </div>
                <h3>交卷上嚟，等阿Sir幫你開紅筆！</h3>
                <p>
                  左邊影低你嘅 Paper 3 作文、Marking Scheme 同 Data File，揀好辣度就即刻出完整批改報告。未影相都可以先撳下面試睇真實 DSE 範例。
                </p>

                <div className="checklist-mini">
                  <div className="checklist-mini-item">
                    <FileCheck2 size={17} color="var(--red-pen)" />
                    <span>
                      <strong>Task Completion：</strong>逐點核對 Marking Scheme，捉實漏寫同計錯數陷阱
                    </span>
                  </div>
                  <div className="checklist-mini-item">
                    <Languages size={17} color="var(--red-pen)" />
                    <span>
                      <strong>Language：</strong>原文畫紅線改中式英文，捉出 wholesale lifting 照抄
                    </span>
                  </div>
                  <div className="checklist-mini-item">
                    <BookOpenCheck size={17} color="var(--red-pen)" />
                    <span>
                      <strong>Appropriacy & Coherence：</strong>核對 Proposal / Email / Letter 格式同語氣
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  className="icon-btn icon-btn-accent"
                  style={{ padding: "11px 18px", fontSize: "0.92rem", fontWeight: 700 }}
                  onClick={() => handleLoadDemo(roastLevel)}
                >
                  <Sparkles size={16} />
                  <span>即刻試玩真實 DSE Paper 3 批改範例</span>
                </button>
              </section>
            )}
          </div>
        </div>
      </main>

      {settingsOpen && (
        <SettingsModal
          open={settingsOpen}
          onClose={() => setSettingsOpen(false)}
          hasServerApiKey={hasServerApiKey}
          apiKey={apiKey}
          model={model}
          onSave={handleSaveSettings}
        />
      )}
    </>
  );
}
