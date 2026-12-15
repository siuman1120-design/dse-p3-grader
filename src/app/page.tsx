"use client";

import { useEffect, useRef, useState } from "react";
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
  type AppLanguage,
  type GeminiModelId,
  type GradingReport,
  type RoastLevel,
  type UploadedImage,
} from "@/types/grading";
import {
  formatFileSize,
  MAX_TOTAL_RAW_KB,
  stripDataUrlPrefix,
} from "@/lib/imageUtils";
import { getDemoReport } from "@/lib/demoData";
import { getUiCopy } from "@/lib/i18n";
import { ImageUploadTray } from "@/components/ImageUploadTray";
import { RoastLevelSelector } from "@/components/RoastLevelSelector";
import { GradingReportView } from "@/components/GradingReportView";
import { SettingsModal } from "@/components/SettingsModal";

const STORAGE_API_KEY = "red_pen_sir_gemini_key";
const STORAGE_MODEL = "red_pen_sir_gemini_model";
const STORAGE_LANG = "red_pen_sir_lang";
const DEPRECATED_MODELS = new Set(["gemini-2.5-flash", "gemini-2.5-pro", "gemini-3.5-flash"]);

export default function HomePage() {
  const reportAnchorRef = useRef<HTMLDivElement>(null);
  const [language, setLanguage] = useState<AppLanguage>("zh");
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

  const t = getUiCopy(language);

  const totalRawKb =
    studentImages.reduce((acc, f) => acc + f.sizeKb, 0) +
    markingSchemeImages.reduce((acc, f) => acc + f.sizeKb, 0) +
    dataFileImages.reduce((acc, f) => acc + f.sizeKb, 0);

  function scrollToReportOnMobile() {
    if (typeof window !== "undefined" && window.innerWidth < 980) {
      requestAnimationFrame(() => {
        reportAnchorRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    }
  }

  useEffect(() => {
    let cancelled = false;

    async function hydrateConfig() {
      let savedKey = "";
      let savedModel: GeminiModelId = "";
      let savedLang: AppLanguage = "zh";
      try {
        savedKey = window.localStorage.getItem(STORAGE_API_KEY) || "";
        const storedLang = window.localStorage.getItem(STORAGE_LANG);
        if (storedLang === "en" || storedLang === "zh") {
          savedLang = storedLang;
        }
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
        setLanguage(savedLang);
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

  function handleLanguageSwitch(nextLang: AppLanguage) {
    setLanguage(nextLang);
    try {
      window.localStorage.setItem(STORAGE_LANG, nextLang);
    } catch {
      // Ignore storage errors
    }
    if (report?.isDemo) {
      setReport(getDemoReport(nextLang, roastLevel));
    }
  }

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
    setReport(getDemoReport(language, level));
    scrollToReportOnMobile();
  }

  function handleRoastChange(nextLevel: RoastLevel) {
    setRoastLevel(nextLevel);
    if (report?.isDemo) {
      setReport(getDemoReport(language, nextLevel));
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
      setErrorMessage(t.missingStudentErr);
      return;
    }

    if (totalRawKb > MAX_TOTAL_RAW_KB) {
      setErrorMessage(t.payloadTooLargeErr(formatFileSize(totalRawKb)));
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
          language,
          model,
          taskNote,
          studentImages: studentImages.map((img) => ({
            base64: stripDataUrlPrefix(img.dataUrl),
            mimeType: img.mimeType,
            name: img.name,
          })),
          markingSchemeImages: markingSchemeImages.map((img) => ({
            base64: stripDataUrlPrefix(img.dataUrl),
            mimeType: img.mimeType,
            name: img.name,
          })),
          dataFileImages: dataFileImages.map((img) => ({
            base64: stripDataUrlPrefix(img.dataUrl),
            mimeType: img.mimeType,
            name: img.name,
          })),
        }),
      });

      if (res.status === 413) {
        throw new Error(t.payloadTooLargeErr(formatFileSize(totalRawKb)));
      }

      const data = await res.json();
      if (!res.ok) {
        throw new Error(
          data.error ||
            (language === "en"
              ? "Grading request failed. Please try again."
              : "批改請求失敗，請稍後再試。")
        );
      }

      setReport(data.report as GradingReport);
      scrollToReportOnMobile();
    } catch (err) {
      setErrorMessage(
        err instanceof Error
          ? err.message
          : language === "en"
            ? "Grading failed — check your connection or API Key settings."
            : "批改失敗，請檢查網絡或 API Key 設定。"
      );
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
            <img src="/icon-192.png" alt={t.brandTitle} className="brand-icon" />
            <div className="brand-text">
              <h1>{t.brandTitle}</h1>
              <p>{t.brandSubtitle}</p>
            </div>
          </div>

          <div className="top-actions">
            {/* 1-Click Cantonese / English Toggle */}
            <div className="lang-toggle" role="group" aria-label="Language / 語言切換">
              <button
                type="button"
                className={`lang-toggle-btn ${language === "zh" ? "lang-toggle-btn-active" : ""}`}
                aria-pressed={language === "zh"}
                onClick={() => handleLanguageSwitch("zh")}
              >
                廣東話
              </button>
              <button
                type="button"
                className={`lang-toggle-btn ${language === "en" ? "lang-toggle-btn-active" : ""}`}
                aria-pressed={language === "en"}
                onClick={() => handleLanguageSwitch("en")}
              >
                EN
              </button>
            </div>

            <button
              type="button"
              className="icon-btn icon-btn-accent"
              onClick={() => handleLoadDemo(roastLevel)}
            >
              <Sparkles size={15} />
              <span>{t.demoBtn}</span>
            </button>
            <button
              type="button"
              className="icon-btn"
              onClick={() => setSettingsOpen(true)}
              aria-label={t.settingsTitle}
            >
              <Settings size={15} />
              <span>{hasServerApiKey || apiKey ? t.settingsConfigured : t.settingsUnconfigured}</span>
            </button>
          </div>
        </div>
      </header>

      <main className="page-shell">
        <section className="intro-strip">
          <div className="intro-copy">
            <h2>{t.introTitle}</h2>
            <p>{t.introDesc}</p>
          </div>
          <div className="intro-demo-group">
            {totalPhotoCount > 0 && (
              <button type="button" className="icon-btn" onClick={handleResetAll}>
                <Trash2 size={14} />
                <span>{t.resetBtn}</span>
              </button>
            )}
          </div>
        </section>

        <div className="workspace-grid">
          {/* Left Column: Photo Uploads & Roast Controls */}
          <div className="left-column">
            <ImageUploadTray
              language={language}
              stepNumber="1"
              title={t.step1Title}
              subtitle={t.step1Sub}
              required
              images={studentImages}
              onAddImages={(imgs) => setStudentImages((prev) => [...prev, ...imgs])}
              onRemoveImage={(id) =>
                setStudentImages((prev) => prev.filter((img) => img.id !== id))
              }
            />

            <ImageUploadTray
              language={language}
              stepNumber="2"
              title={t.step2Title}
              subtitle={t.step2Sub}
              images={markingSchemeImages}
              onAddImages={(imgs) => setMarkingSchemeImages((prev) => [...prev, ...imgs])}
              onRemoveImage={(id) =>
                setMarkingSchemeImages((prev) => prev.filter((img) => img.id !== id))
              }
            />

            <ImageUploadTray
              language={language}
              stepNumber="3"
              title={t.step3Title}
              subtitle={t.step3Sub}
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
                    <h3 className="card-title">{t.step4Title}</h3>
                    <p className="card-subtitle">{t.step4Sub}</p>
                  </div>
                </div>
              </div>
              <textarea
                id="task-note-input"
                className="note-input"
                placeholder={t.step4Placeholder}
                value={taskNote}
                onChange={(e) => setTaskNote(e.target.value)}
              />
            </section>

            <RoastLevelSelector
              language={language}
              value={roastLevel}
              onChange={handleRoastChange}
            />

            {errorMessage && (
              <div className="error-banner" role="alert">
                <AlertCircle size={17} style={{ flexShrink: 0, marginTop: 2 }} />
                <span>{errorMessage}</span>
              </div>
            )}

            {totalPhotoCount > 0 && (
              <div
                className={`size-meter ${totalRawKb > MAX_TOTAL_RAW_KB ? "size-meter-over" : ""}`}
              >
                {t.sizeSummary(formatFileSize(totalRawKb))}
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
                  <span>{t.gradeBtnLoading}</span>
                </>
              ) : (
                <>
                  <PenLine size={19} />
                  <span>{t.gradeBtnIdle(totalPhotoCount)}</span>
                </>
              )}
            </button>
          </div>

          {/* Right Column: Grading Report or Ready State */}
          <div ref={reportAnchorRef} className="right-column" style={{ scrollMarginTop: 84 }}>
            {isGrading ? (
              <section className="empty-report-card">
                <div className="empty-stamp">
                  <Loader2 size={32} className="loading-spinner" />
                </div>
                <h3>{t.loadingTitle}</h3>
                <p>{t.loadingDesc}</p>
              </section>
            ) : report ? (
              <GradingReportView
                language={language}
                report={report}
                onDemoSwitchRoast={handleRoastChange}
              />
            ) : (
              <section className="empty-report-card">
                <div className="empty-stamp">
                  <Stamp size={32} />
                </div>
                <h3>{t.emptyTitle}</h3>
                <p>{t.emptyDesc}</p>

                <div className="checklist-mini">
                  <div className="checklist-mini-item">
                    <FileCheck2 size={17} color="var(--red-pen)" />
                    <span>
                      <strong>{t.emptyCheck1Lead}</strong>
                      {t.emptyCheck1Body}
                    </span>
                  </div>
                  <div className="checklist-mini-item">
                    <Languages size={17} color="var(--red-pen)" />
                    <span>
                      <strong>{t.emptyCheck2Lead}</strong>
                      {t.emptyCheck2Body}
                    </span>
                  </div>
                  <div className="checklist-mini-item">
                    <BookOpenCheck size={17} color="var(--red-pen)" />
                    <span>
                      <strong>{t.emptyCheck3Lead}</strong>
                      {t.emptyCheck3Body}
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
                  <span>{t.emptyDemoCta}</span>
                </button>
              </section>
            )}
          </div>
        </div>
      </main>

      {settingsOpen && (
        <SettingsModal
          language={language}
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
