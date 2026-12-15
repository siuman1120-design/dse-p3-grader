"use client";

import { useState } from "react";
import { Check, Copy, Loader2, AlertCircle, RotateCcw } from "lucide-react";
import type { AppLanguage, GradedTaskEntry } from "@/types/grading";
import { getUiCopy } from "@/lib/i18n";

interface MultiTaskReportHeaderProps {
  language: AppLanguage;
  entries: GradedTaskEntry[];
  activeTaskId: string;
  onSelectTask: (taskId: string) => void;
  onRetryTask?: (taskId: string) => void;
}

function estimateCombinedBand(percentage: number, lang: AppLanguage): string {
  if (percentage >= 88) return lang === "en" ? "Level 5**" : "預計 5**";
  if (percentage >= 78) return lang === "en" ? "Level 5*" : "預計 5*";
  if (percentage >= 68) return lang === "en" ? "Level 5" : "預計 Level 5";
  if (percentage >= 56) return lang === "en" ? "Level 4" : "預計 Level 4";
  if (percentage >= 44) return lang === "en" ? "Level 3" : "預計 Level 3";
  if (percentage >= 30) return lang === "en" ? "Level 2" : "預計 Level 2";
  return lang === "en" ? "Level 1" : "預計 Level 1";
}

export function MultiTaskReportHeader({
  language,
  entries,
  activeTaskId,
  onSelectTask,
  onRetryTask,
}: MultiTaskReportHeaderProps) {
  const t = getUiCopy(language);
  const [copiedAll, setCopiedAll] = useState(false);

  const completed = entries.filter((e) => e.status === "done" && e.report);
  const gradingEntry = entries.find((e) => e.status === "grading");
  const totalScore = completed.reduce((acc, e) => acc + (e.report?.totalScore ?? 0), 0);
  const totalMax = completed.reduce((acc, e) => acc + (e.report?.totalMax ?? 0), 0);
  const percent = totalMax > 0 ? Math.round((totalScore / totalMax) * 100) : 0;

  async function handleCopyAll() {
    if (completed.length === 0) return;

    const lines =
      language === "en"
        ? [
            `[Red-Pen Sir · HKDSE Paper 3 Multi-Task Report]`,
            `Combined Score: ${totalScore} / ${totalMax} (${percent}% · ${estimateCombinedBand(percent, "en")})`,
            ``,
            ...completed.flatMap((entry) => {
              const r = entry.report!;
              return [
                `=== ${entry.taskLabel}: ${r.totalScore}/${r.totalMax} (${r.meta.estimatedDseLevel}) ===`,
                `🔥 ${r.roastHeadline}`,
                `🎯 Top Fix: ${r.topPriorityFix}`,
                ``,
              ];
            }),
          ]
        : [
            `【紅筆阿Sir · DSE Paper 3 全卷多題批改報告】`,
            `全卷總分：${totalScore} / ${totalMax}（${percent}% · ${estimateCombinedBand(percent, "zh")}）`,
            ``,
            ...completed.flatMap((entry) => {
              const r = entry.report!;
              return [
                `=== ${entry.taskLabel}：${r.totalScore}/${r.totalMax}（${r.meta.estimatedDseLevel}）===`,
                `🔥 ${r.roastHeadline}`,
                `🎯 頭號急救：${r.topPriorityFix}`,
                ``,
              ];
            }),
          ];

    try {
      await navigator.clipboard.writeText(lines.join("\n"));
      setCopiedAll(true);
      setTimeout(() => setCopiedAll(false), 2000);
    } catch {
      // Ignore clipboard failure
    }
  }

  return (
    <section className="multi-scoreboard" aria-label={t.multiScoreboardTitle}>
      <div className="multi-scoreboard-top">
        <div style={{ minWidth: 0 }}>
          <div className="multi-scoreboard-kicker">
            {t.multiScoreboardTitle} · {t.multiScoreboardCount(completed.length, entries.length)}
          </div>
          {completed.length > 0 && (
            <div className="multi-scoreboard-scoreline">
              <span className="multi-scoreboard-total">
                {totalScore} / {totalMax}
              </span>
              <span className="multi-scoreboard-pct">
                {percent}% · {estimateCombinedBand(percent, language)}
              </span>
            </div>
          )}
        </div>

        {completed.length > 0 && (
          <button type="button" className="icon-btn" onClick={handleCopyAll}>
            {copiedAll ? <Check size={14} color="var(--pass-green)" /> : <Copy size={14} />}
            <span>{copiedAll ? t.copiedAllTasksBtn : t.copyAllTasksBtn}</span>
          </button>
        )}
      </div>

      {gradingEntry && (
        <div className="multi-progress-banner">
          <Loader2 size={14} className="loading-spinner" style={{ flexShrink: 0 }} />
          <span>{t.gradingProgressBanner(completed.length, entries.length, gradingEntry.taskLabel)}</span>
        </div>
      )}

      <div className="task-switcher-strip" role="tablist">
        {entries.map((entry) => {
          const isActive = entry.taskId === activeTaskId;
          return (
            <button
              key={entry.taskId}
              type="button"
              role="tab"
              aria-selected={isActive}
              className={`task-pill-btn ${isActive ? "task-pill-btn-active" : ""}`}
              onClick={() => onSelectTask(entry.taskId)}
            >
              <span className="task-pill-label">{entry.taskLabel}</span>
              {entry.status === "grading" && <Loader2 size={13} className="loading-spinner" />}
              {entry.status === "done" && entry.report && (
                <span className="task-pill-score">
                  {entry.report.totalScore}/{entry.report.totalMax}
                </span>
              )}
              {entry.status === "error" && (
                <AlertCircle size={13} color={isActive ? "#FFFEFA" : "var(--red-pen)"} />
              )}
            </button>
          );
        })}
      </div>

      {entries.map((entry) => {
        if (entry.taskId !== activeTaskId || entry.status !== "error") return null;
        return (
          <div key={entry.taskId} className="error-banner" style={{ marginTop: 10 }}>
            <AlertCircle size={16} style={{ flexShrink: 0, marginTop: 2 }} />
            <div style={{ flex: 1, minWidth: 0 }}>
              <p style={{ marginBottom: onRetryTask ? 8 : 0 }}>{entry.error}</p>
              {onRetryTask && (
                <button
                  type="button"
                  className="icon-btn icon-btn-accent"
                  onClick={() => onRetryTask(entry.taskId)}
                >
                  <RotateCcw size={13} />
                  <span>{t.retryTaskBtn}</span>
                </button>
              )}
            </div>
          </div>
        );
      })}
    </section>
  );
}
