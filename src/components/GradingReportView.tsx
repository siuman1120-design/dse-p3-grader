"use client";

import { useState } from "react";
import {
  CheckCircle2,
  XCircle,
  AlertTriangle,
  Copy,
  Check,
  Printer,
  Sparkles,
  PenTool,
  Flame,
} from "lucide-react";
import type { AppLanguage, GradingReport, PointStatus, RoastLevel } from "@/types/grading";
import { getRoastProfile } from "@/lib/prompt";
import { getUiCopy } from "@/lib/i18n";

interface GradingReportViewProps {
  language: AppLanguage;
  report: GradingReport;
  onDemoSwitchRoast?: (level: RoastLevel) => void;
}

type ReportTab = "all" | "tc" | "lang" | "coh" | "app" | "upgrade";

const STATUS_CLASS: Record<PointStatus, string> = {
  hit: "status-hit",
  partial: "status-partial",
  missed: "status-missed",
  wrong: "status-wrong",
};

function pct(score: number, max: number): number {
  if (!max || max <= 0) return 0;
  return Math.max(0, Math.min(100, Math.round((score / max) * 100)));
}

export function GradingReportView({
  language,
  report,
  onDemoSwitchRoast,
}: GradingReportViewProps) {
  const [activeTab, setActiveTab] = useState<ReportTab>("all");
  const [copied, setCopied] = useState(false);

  const reportLang: AppLanguage = report.language ?? language;
  const t = getUiCopy(reportLang);
  const { scores, meta } = report;
  const roastProfile = getRoastProfile(reportLang, report.roastLevel);

  async function handleCopySummary() {
    const text =
      reportLang === "en"
        ? [
            `[Red-Pen Sir · HKDSE Paper 3 Report] (${roastProfile.label})`,
            `Task: ${meta.taskTitle}`,
            `Total: ${report.totalScore} / ${report.totalMax} (Est. ${meta.estimatedDseLevel})`,
            `Breakdown: TC ${scores.taskCompletion.score}/${scores.taskCompletion.max} | Lang ${scores.language.score}/${scores.language.max} | Coh ${scores.coherence.score}/${scores.coherence.max} | App ${scores.appropriacy.score}/${scores.appropriacy.max}`,
            ``,
            `🔥 Headline Roast: ${report.roastHeadline}`,
            `📝 Verdict: ${report.overallVerdict}`,
            `🎯 #1 Priority Fix: ${report.topPriorityFix}`,
            ``,
            `✨ Band 5** Glow-Up:`,
            report.upgradedSample.bandFiveDoubleStarRewrite,
          ].join("\n")
        : [
            `【紅筆阿Sir · DSE Paper 3 批改報告】（${roastProfile.label}）`,
            `題目：${meta.taskTitle}`,
            `總分：${report.totalScore} / ${report.totalMax}（預計 ${meta.estimatedDseLevel}）`,
            `分項：TC ${scores.taskCompletion.score}/${scores.taskCompletion.max}｜Lang ${scores.language.score}/${scores.language.max}｜Coh ${scores.coherence.score}/${scores.coherence.max}｜App ${scores.appropriacy.score}/${scores.appropriacy.max}`,
            ``,
            `🔥 阿Sir金句：${report.roastHeadline}`,
            `📝 總評：${report.overallVerdict}`,
            `🎯 下次頭號急救：${report.topPriorityFix}`,
            ``,
            `✨ 5** 升級示範：`,
            report.upgradedSample.bandFiveDoubleStarRewrite,
          ].join("\n");

    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard fallback ignored if restricted
    }
  }

  return (
    <article className="report-sheet" aria-live="polite">
      {/* Top Hero & Red-Pen Stamp */}
      <header className="report-hero">
        {report.isDemo && (
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 8,
              marginBottom: 12,
            }}
          >
            <span className="report-demo-ribbon" style={{ marginBottom: 0 }}>
              <Sparkles size={13} />
              <span>{t.demoBanner}</span>
            </span>
            {onDemoSwitchRoast && (
              <div style={{ display: "flex", gap: 6 }}>
                {(["mild", "medium", "spicy"] as RoastLevel[]).map((lvl) => (
                  <button
                    key={lvl}
                    type="button"
                    className={`icon-btn ${report.roastLevel === lvl ? "icon-btn-accent" : ""}`}
                    style={{ padding: "4px 9px", fontSize: "0.75rem" }}
                    onClick={() => onDemoSwitchRoast(lvl)}
                  >
                    {t.quickRoast[lvl]}
                  </button>
                ))}
              </div>
            )}
          </div>
        )}

        <div className="report-hero-top">
          <div className="report-meta-block">
            <div className="report-task-track">
              {meta.partTrack} · {roastProfile.badge}
            </div>
            <h2 className="report-headline">
              {reportLang === "en" ? `"${report.roastHeadline}"` : `「${report.roastHeadline}」`}
            </h2>
            <div className="report-meta-pills">
              <span className="meta-chip">{meta.taskTitle}</span>
              <span className="meta-chip">
                {t.textTypePrefix}
                {meta.detectedTextType}
              </span>
              <span className="meta-chip">{t.wordCount(meta.wordCountEstimate)}</span>
            </div>
          </div>

          <div
            className="grade-stamp"
            aria-label={`${report.totalScore} / ${report.totalMax}`}
          >
            <div className="grade-stamp-score">
              {report.totalScore} / {report.totalMax}
            </div>
            <div className="grade-stamp-level">{t.predictedLevel(meta.estimatedDseLevel)}</div>
          </div>
        </div>

        <div className="verdict-box">{report.overallVerdict}</div>

        <div className="handwriting-note">
          <PenTool size={15} style={{ flexShrink: 0, marginTop: 3, color: "var(--red-pen)" }} />
          <span>
            <strong>{t.handwritingPrefix}</strong>
            {meta.handwritingRoast}
          </span>
        </div>

        <div className="priority-fix-box">
          <strong>{t.priorityFixTitle}</strong>
          {report.topPriorityFix}
        </div>
      </header>

      {/* Four Criteria Interactive Score Strip */}
      <div className="score-strip">
        <button
          type="button"
          className={`score-tile ${activeTab === "tc" ? "score-tile-active" : ""}`}
          onClick={() => setActiveTab("tc")}
        >
          <span className="score-tile-label">{t.tileTc}</span>
          <span className="score-tile-num">
            {scores.taskCompletion.score} / {scores.taskCompletion.max}
          </span>
          <div className="score-bar-track">
            <div
              className="score-bar-fill"
              style={{ width: `${pct(scores.taskCompletion.score, scores.taskCompletion.max)}%` }}
            />
          </div>
        </button>

        <button
          type="button"
          className={`score-tile ${activeTab === "lang" ? "score-tile-active" : ""}`}
          onClick={() => setActiveTab("lang")}
        >
          <span className="score-tile-label">{t.tileLang}</span>
          <span className="score-tile-num">
            {scores.language.score} / {scores.language.max}
          </span>
          <div className="score-bar-track">
            <div
              className="score-bar-fill"
              style={{ width: `${pct(scores.language.score, scores.language.max)}%` }}
            />
          </div>
        </button>

        <button
          type="button"
          className={`score-tile ${activeTab === "coh" ? "score-tile-active" : ""}`}
          onClick={() => setActiveTab("coh")}
        >
          <span className="score-tile-label">{t.tileCoh}</span>
          <span className="score-tile-num">
            {scores.coherence.score} / {scores.coherence.max}
          </span>
          <div className="score-bar-track">
            <div
              className="score-bar-fill"
              style={{ width: `${pct(scores.coherence.score, scores.coherence.max)}%` }}
            />
          </div>
        </button>

        <button
          type="button"
          className={`score-tile ${activeTab === "app" ? "score-tile-active" : ""}`}
          onClick={() => setActiveTab("app")}
        >
          <span className="score-tile-label">{t.tileApp}</span>
          <span className="score-tile-num">
            {scores.appropriacy.score} / {scores.appropriacy.max}
          </span>
          <div className="score-bar-track">
            <div
              className="score-bar-fill"
              style={{ width: `${pct(scores.appropriacy.score, scores.appropriacy.max)}%` }}
            />
          </div>
        </button>
      </div>

      {/* Filter Tabs + Copy/Print Actions */}
      <div className="report-toolbar">
        <div className="tab-strip" role="tablist">
          {(
            [
              { id: "all", label: t.tabs.all },
              { id: "tc", label: t.tabs.tc },
              { id: "lang", label: t.tabs.lang },
              { id: "app", label: t.tabs.app },
              { id: "coh", label: t.tabs.coh },
              { id: "upgrade", label: t.tabs.upgrade },
            ] as Array<{ id: ReportTab; label: string }>
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={activeTab === tab.id}
              className={`tab-btn ${activeTab === tab.id ? "tab-btn-active" : ""}`}
              onClick={() => setActiveTab(tab.id)}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div style={{ display: "flex", gap: 6 }}>
          <button type="button" className="icon-btn" onClick={handleCopySummary}>
            {copied ? <Check size={14} color="var(--pass-green)" /> : <Copy size={14} />}
            <span>{copied ? t.copiedBtn : t.copyBtn}</span>
          </button>
          <button type="button" className="icon-btn" onClick={() => window.print()}>
            <Printer size={14} />
            <span>{t.printBtn}</span>
          </button>
        </div>
      </div>

      {/* Detailed Sections */}
      <div className="report-body">
        {/* 1. Task Completion */}
        {(activeTab === "all" || activeTab === "tc") && (
          <section style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            <h3 style={{ fontFamily: "var(--font-serif)", fontSize: "1.1rem" }}>
              {t.sec1Title(scores.taskCompletion.score, scores.taskCompletion.max)}
            </h3>
            <div className="section-roast-banner">
              <strong>{t.sirVerdictPrefix}</strong>
              {scores.taskCompletion.summaryRoast}
            </div>
            <div className="point-list">
              {scores.taskCompletion.points.map((pt, idx) => (
                <div key={idx} className="point-row">
                  <div className="point-row-top">
                    <span className="point-title">
                      {idx + 1}. {pt.point}
                    </span>
                    <span className={`status-badge ${STATUS_CLASS[pt.status] || "status-partial"}`}>
                      {t.statusLabels[pt.status] || t.statusLabels.partial}
                    </span>
                  </div>
                  <div className="point-ref">
                    {t.refPrefix}
                    {pt.dataFileRef}
                  </div>
                  <p className="point-comment">{pt.comment}</p>
                  <div className="point-fix">
                    <strong>{t.howToFixPrefix}</strong>
                    {pt.howToFix}
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* 2. Language */}
        {(activeTab === "all" || activeTab === "lang") && (
          <section style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            <h3 style={{ fontFamily: "var(--font-serif)", fontSize: "1.1rem" }}>
              {t.sec2Title(scores.language.score, scores.language.max)}
            </h3>
            <div className="section-roast-banner">
              <strong>{t.sirVerdictPrefix}</strong>
              {scores.language.summaryRoast}
            </div>
            <div className="lifting-box">
              <strong style={{ display: "inline-flex", alignItems: "center", gap: 5, marginRight: 6 }}>
                <AlertTriangle size={15} />
                {t.liftingPrefix}
              </strong>
              {scores.language.liftingAlert}
            </div>
            <div className="point-list">
              {scores.language.corrections.map((item, idx) => (
                <div key={idx} className="correction-card">
                  <span className="correction-cat">{item.category}</span>
                  <div className="sentence-wrong">
                    {t.origPrefix}
                    {item.original}
                  </div>
                  <div className="sentence-right">
                    {t.revPrefix}
                    {item.revised}
                  </div>
                  <p className="correction-explain">{item.roastExplanation}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* 3. Appropriacy (Format & Tone) */}
        {(activeTab === "all" || activeTab === "app") && (
          <section style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            <h3 style={{ fontFamily: "var(--font-serif)", fontSize: "1.1rem" }}>
              {t.sec3Title(scores.appropriacy.score, scores.appropriacy.max)}
            </h3>
            <div className="section-roast-banner">
              <strong>{t.sirVerdictPrefix}</strong>
              {scores.appropriacy.summaryRoast}
            </div>
            <div className="format-summary-grid">
              <div className="format-meta-box">
                <span>{t.detectedFormatLabel}</span>
                <strong>{scores.appropriacy.detectedFormat}</strong>
              </div>
              <div className="format-meta-box">
                <span>{t.expectedFormatLabel}</span>
                <strong>{scores.appropriacy.expectedFormat}</strong>
              </div>
              <div className="format-meta-box">
                <span>{t.toneCheckLabel}</span>
                <strong>{scores.appropriacy.toneCheck}</strong>
              </div>
            </div>
            <div className="point-list">
              {scores.appropriacy.formatChecklist.map((chk, idx) => (
                <div key={idx} className="check-row">
                  {chk.passed ? (
                    <CheckCircle2
                      size={18}
                      style={{ flexShrink: 0, marginTop: 2, color: "var(--pass-green)" }}
                    />
                  ) : (
                    <XCircle
                      size={18}
                      style={{ flexShrink: 0, marginTop: 2, color: "var(--red-pen)" }}
                    />
                  )}
                  <div>
                    <div className="check-row-title">{chk.item}</div>
                    <p className="check-row-note">{chk.note}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* 4. Coherence */}
        {(activeTab === "all" || activeTab === "coh") && (
          <section style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            <h3 style={{ fontFamily: "var(--font-serif)", fontSize: "1.1rem" }}>
              {t.sec4Title(scores.coherence.score, scores.coherence.max)}
            </h3>
            <div className="section-roast-banner">
              <strong>{t.sirVerdictPrefix}</strong>
              {scores.coherence.summaryRoast}
            </div>
            <div className="point-list">
              {scores.coherence.tips.map((tip, idx) => (
                <div key={idx} className="check-row">
                  <Flame
                    size={16}
                    style={{ flexShrink: 0, marginTop: 3, color: "var(--red-pen)" }}
                  />
                  <p style={{ fontSize: "0.88rem", color: "var(--ink-primary)" }}>{tip}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* 5. Band 5** Upgraded Sample */}
        {(activeTab === "all" || activeTab === "upgrade") && (
          <section className="upgrade-card">
            <h4>{t.sec5Title}</h4>
            <div>
              <span className="upgrade-label" style={{ color: "var(--red-pen)" }}>
                {t.weakOrigLabel}
              </span>
              <div className="sentence-wrong" style={{ textDecoration: "none" }}>
                {report.upgradedSample.weakOriginal}
              </div>
            </div>
            <div>
              <span className="upgrade-label" style={{ color: "var(--pass-green)" }}>
                {t.rewriteLabel}
              </span>
              <div className="sentence-right">{report.upgradedSample.bandFiveDoubleStarRewrite}</div>
            </div>
            <p className="upgrade-why">
              <strong>{t.whyWorksPrefix}</strong>
              {report.upgradedSample.whyItWorks}
            </p>
          </section>
        )}
      </div>
    </article>
  );
}
