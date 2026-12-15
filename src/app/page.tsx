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
  type GradedTaskEntry,
  type GradingReport,
  type RoastLevel,
  type TaskSubmission,
  type UploadedImage,
} from "@/types/grading";
import {
  formatFileSize,
  MAX_TOTAL_RAW_KB,
  stripDataUrlPrefix,
} from "@/lib/imageUtils";
import { getMultiTaskDemoReports } from "@/lib/demoData";
import { getUiCopy } from "@/lib/i18n";
import { ImageUploadTray } from "@/components/ImageUploadTray";
import { TaskSubmissionsSection } from "@/components/TaskSubmissionsSection";
import { RoastLevelSelector } from "@/components/RoastLevelSelector";
import { MultiTaskReportHeader } from "@/components/MultiTaskReportHeader";
import { GradingReportView } from "@/components/GradingReportView";
import { SettingsModal } from "@/components/SettingsModal";

const STORAGE_API_KEY = "red_pen_sir_gemini_key";
const STORAGE_MODEL = "red_pen_sir_gemini_model";
const STORAGE_LANG = "red_pen_sir_lang";
const DEPRECATED_MODELS = new Set(["gemini-2.5-flash", "gemini-2.5-pro", "gemini-3.5-flash"]);

function createInitialTask(index: number): TaskSubmission {
  return {
    id: `task-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    label: `Task ${index}`,
    taskNote: "",
    files: [],
  };
}

export default function HomePage() {
  const reportAnchorRef = useRef<HTMLDivElement>(null);
  const [language, setLanguage] = useState<AppLanguage>("zh");
  const [tasks, setTasks] = useState<TaskSubmission[]>(() => [
    { id: "task-1", label: "Task 1", taskNote: "", files: [] },
  ]);
  const [markingSchemeImages, setMarkingSchemeImages] = useState<UploadedImage[]>([]);
  const [dataFileImages, setDataFileImages] = useState<UploadedImage[]>([]);
  const [globalNote, setGlobalNote] = useState("");
  const [roastLevel, setRoastLevel] = useState<RoastLevel>("medium");

  const [gradedEntries, setGradedEntries] = useState<GradedTaskEntry[]>([]);
  const [activeTaskId, setActiveTaskId] = useState<string>("");
  const [isDemoMode, setIsDemoMode] = useState(false);
  const [isGrading, setIsGrading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const [settingsOpen, setSettingsOpen] = useState(false);
  const [hasServerApiKey, setHasServerApiKey] = useState(false);
  const [apiKey, setApiKey] = useState("");
  const [model, setModel] = useState<GeminiModelId>(DEFAULT_GEMINI_MODEL);

  const t = getUiCopy(language);

  const sharedRawKb =
    markingSchemeImages.reduce((acc, f) => acc + f.sizeKb, 0) +
    dataFileImages.reduce((acc, f) => acc + f.sizeKb, 0);

  const tasksWithFiles = tasks.filter((item) => item.files.length > 0);
  const maxRequestRawKb =
    tasksWithFiles.length > 0
      ? Math.max(
          ...tasksWithFiles.map(
            (item) =>
              item.files.reduce((sum, f) => sum + f.sizeKb, 0) + sharedRawKb
          )
        )
      : sharedRawKb;

  const totalFileCount =
    tasks.reduce((sum, item) => sum + item.files.length, 0) +
    markingSchemeImages.length +
    dataFileImages.length;

  const gradedMap: Record<string, GradedTaskEntry | undefined> = {};
  gradedEntries.forEach((entry) => {
    gradedMap[entry.taskId] = entry;
  });

  const activeEntry =
    gradedEntries.find((e) => e.taskId === activeTaskId) ?? gradedEntries[0];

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

  function buildDemoEntries(lang: AppLanguage, level: RoastLevel): GradedTaskEntry[] {
    return getMultiTaskDemoReports(lang, level).map((item) => ({
      taskId: item.taskId,
      taskLabel: item.taskLabel,
      status: "done",
      report: item.report,
    }));
  }

  function handleLanguageSwitch(nextLang: AppLanguage) {
    setLanguage(nextLang);
    try {
      window.localStorage.setItem(STORAGE_LANG, nextLang);
    } catch {
      // Ignore storage errors
    }
    if (isDemoMode) {
      setGradedEntries(buildDemoEntries(nextLang, roastLevel));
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
    setIsDemoMode(true);
    const entries = buildDemoEntries(language, level);
    setGradedEntries(entries);
    setActiveTaskId(entries[0]?.taskId ?? "");
    scrollToReportOnMobile();
  }

  function handleRoastChange(nextLevel: RoastLevel) {
    setRoastLevel(nextLevel);
    if (isDemoMode) {
      setGradedEntries(buildDemoEntries(language, nextLevel));
    }
  }

  function handleAddTask() {
    setTasks((prev) => [...prev, createInitialTask(prev.length + 1)]);
  }

  function handleRemoveTask(taskId: string) {
    setTasks((prev) => (prev.length > 1 ? prev.filter((item) => item.id !== taskId) : prev));
  }

  function handleResetAll() {
    setTasks([{ id: "task-1", label: "Task 1", taskNote: "", files: [] }]);
    setMarkingSchemeImages([]);
    setDataFileImages([]);
    setGlobalNote("");
    setGradedEntries([]);
    setActiveTaskId("");
    setIsDemoMode(false);
    setErrorMessage(null);
  }

  async function gradeSingleTask(task: TaskSubmission): Promise<GradingReport> {
    const taskRawKb = task.files.reduce((sum, f) => sum + f.sizeKb, 0) + sharedRawKb;
    if (taskRawKb > MAX_TOTAL_RAW_KB) {
      throw new Error(t.taskPayloadTooLargeErr(task.label || "Task", formatFileSize(taskRawKb)));
    }

    const headers: Record<string, string> = {
      "Content-Type": "application/json",
    };
    if (apiKey.trim()) {
      headers["x-gemini-api-key"] = apiKey.trim();
    }

    const combinedNote = [globalNote.trim(), task.taskNote.trim()]
      .filter(Boolean)
      .join("\n");

    const res = await fetch("/api/grade", {
      method: "POST",
      headers,
      body: JSON.stringify({
        roastLevel,
        language,
        model,
        taskLabel: task.label.trim() || undefined,
        taskNote: combinedNote || undefined,
        studentImages: task.files.map((img) => ({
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
      throw new Error(t.taskPayloadTooLargeErr(task.label || "Task", formatFileSize(taskRawKb)));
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

    return data.report as GradingReport;
  }

  async function handleStartGrading() {
    if (tasksWithFiles.length === 0) {
      setErrorMessage(t.missingStudentErr);
      return;
    }

    const oversized = tasksWithFiles.find(
      (item) => item.files.reduce((sum, f) => sum + f.sizeKb, 0) + sharedRawKb > MAX_TOTAL_RAW_KB
    );
    if (oversized) {
      const used = oversized.files.reduce((sum, f) => sum + f.sizeKb, 0) + sharedRawKb;
      setErrorMessage(t.taskPayloadTooLargeErr(oversized.label || "Task", formatFileSize(used)));
      return;
    }

    setErrorMessage(null);
    setIsDemoMode(false);
    setIsGrading(true);

    const initialEntries: GradedTaskEntry[] = tasksWithFiles.map((task, idx) => ({
      taskId: task.id,
      taskLabel: task.label.trim() || t.taskDefaultName(idx + 1),
      status: idx === 0 ? "grading" : "idle",
    }));

    setGradedEntries(initialEntries);
    setActiveTaskId(initialEntries[0].taskId);
    scrollToReportOnMobile();

    for (let i = 0; i < tasksWithFiles.length; i++) {
      const task = tasksWithFiles[i];
      setGradedEntries((prev) =>
        prev.map((entry) =>
          entry.taskId === task.id ? { ...entry, status: "grading", error: undefined } : entry
        )
      );

      try {
        const report = await gradeSingleTask(task);
        setGradedEntries((prev) =>
          prev.map((entry) =>
            entry.taskId === task.id ? { ...entry, status: "done", report } : entry
          )
        );
      } catch (err) {
        const msg =
          err instanceof Error
            ? err.message
            : language === "en"
              ? "Grading failed — check your connection or API Key settings."
              : "批改失敗，請檢查網絡或 API Key 設定。";
        setGradedEntries((prev) =>
          prev.map((entry) =>
            entry.taskId === task.id ? { ...entry, status: "error", error: msg } : entry
          )
        );
      }
    }

    setIsGrading(false);
  }

  async function handleRetryTask(taskId: string) {
    const task = tasks.find((item) => item.id === taskId);
    if (!task || task.files.length === 0) return;

    setIsGrading(true);
    setGradedEntries((prev) =>
      prev.map((entry) =>
        entry.taskId === taskId ? { ...entry, status: "grading", error: undefined } : entry
      )
    );

    try {
      const report = await gradeSingleTask(task);
      setGradedEntries((prev) =>
        prev.map((entry) =>
          entry.taskId === taskId ? { ...entry, status: "done", report } : entry
        )
      );
    } catch (err) {
      const msg =
        err instanceof Error
          ? err.message
          : language === "en"
            ? "Retry failed — please check your connection or API Key."
            : "重試失敗，請檢查網絡或 API Key。";
      setGradedEntries((prev) =>
        prev.map((entry) =>
          entry.taskId === taskId ? { ...entry, status: "error", error: msg } : entry
        )
      );
    } finally {
      setIsGrading(false);
    }
  }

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
            {(totalFileCount > 0 || tasks.length > 1 || gradedEntries.length > 0) && (
              <button type="button" className="icon-btn" onClick={handleResetAll}>
                <Trash2 size={14} />
                <span>{t.resetBtn}</span>
              </button>
            )}
          </div>
        </section>

        <div className="workspace-grid">
          {/* Left Column: Multi-Task Student Uploads + Shared Resources & Roast Controls */}
          <div className="left-column">
            <TaskSubmissionsSection
              language={language}
              tasks={tasks}
              gradedMap={gradedMap}
              onAddTask={handleAddTask}
              onRemoveTask={handleRemoveTask}
              onUpdateTaskLabel={(taskId, label) =>
                setTasks((prev) =>
                  prev.map((item) => (item.id === taskId ? { ...item, label } : item))
                )
              }
              onUpdateTaskNote={(taskId, taskNote) =>
                setTasks((prev) =>
                  prev.map((item) => (item.id === taskId ? { ...item, taskNote } : item))
                )
              }
              onAddFiles={(taskId, files) =>
                setTasks((prev) =>
                  prev.map((item) =>
                    item.id === taskId ? { ...item, files: [...item.files, ...files] } : item
                  )
                )
              }
              onRemoveFile={(taskId, fileId) =>
                setTasks((prev) =>
                  prev.map((item) =>
                    item.id === taskId
                      ? { ...item, files: item.files.filter((f) => f.id !== fileId) }
                      : item
                  )
                )
              }
            />

            <ImageUploadTray
              language={language}
              stepNumber="2"
              title={t.step2Title}
              subtitle={tasks.length > 1 ? t.step2SharedSub : t.step2Sub}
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
              subtitle={tasks.length > 1 ? t.step3SharedSub : t.step3Sub}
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
                value={globalNote}
                onChange={(e) => setGlobalNote(e.target.value)}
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

            {totalFileCount > 0 && (
              <div
                className={`size-meter ${maxRequestRawKb > MAX_TOTAL_RAW_KB ? "size-meter-over" : ""}`}
              >
                {tasksWithFiles.length > 1
                  ? t.sizeSummaryMulti(formatFileSize(maxRequestRawKb))
                  : t.sizeSummary(formatFileSize(maxRequestRawKb))}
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
                  <span>
                    {t.gradeMultiBtnIdle(Math.max(1, tasksWithFiles.length), totalFileCount)}
                  </span>
                </>
              )}
            </button>
          </div>

          {/* Right Column: Multi-Task Scoreboard + Active Grading Report */}
          <div ref={reportAnchorRef} className="right-column" style={{ scrollMarginTop: 84 }}>
            {gradedEntries.length > 0 ? (
              <div style={{ display: "flex", flexDirection: "column", gap: 14, minWidth: 0 }}>
                {gradedEntries.length > 1 && (
                  <MultiTaskReportHeader
                    language={language}
                    entries={gradedEntries}
                    activeTaskId={activeEntry?.taskId ?? ""}
                    onSelectTask={setActiveTaskId}
                    onRetryTask={isDemoMode ? undefined : handleRetryTask}
                  />
                )}

                {activeEntry?.status === "done" && activeEntry.report ? (
                  <GradingReportView
                    key={activeEntry.taskId}
                    language={language}
                    report={activeEntry.report}
                    onDemoSwitchRoast={isDemoMode ? handleRoastChange : undefined}
                  />
                ) : activeEntry?.status === "error" && gradedEntries.length === 1 ? (
                  <section className="empty-report-card">
                    <div className="empty-stamp">
                      <AlertCircle size={32} />
                    </div>
                    <h3>{language === "en" ? "Grading Interrupted" : "批改中斷咗"}</h3>
                    <p>{activeEntry.error}</p>
                    <button
                      type="button"
                      className="icon-btn icon-btn-accent"
                      style={{ padding: "10px 16px", fontWeight: 700 }}
                      onClick={() => handleRetryTask(activeEntry.taskId)}
                    >
                      <span>{t.retryTaskBtn}</span>
                    </button>
                  </section>
                ) : activeEntry?.status === "error" ? null : (
                  <section className="empty-report-card">
                    <div className="empty-stamp">
                      <Loader2 size={32} className="loading-spinner" />
                    </div>
                    <h3>
                      {activeEntry?.status === "grading"
                        ? `${activeEntry.taskLabel} · ${t.taskGradingText}`
                        : `${activeEntry?.taskLabel ?? ""} · ${t.taskPendingText}`}
                    </h3>
                    <p>{t.loadingDesc}</p>
                  </section>
                )}
              </div>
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
