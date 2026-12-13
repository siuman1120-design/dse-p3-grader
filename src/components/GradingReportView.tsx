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
import type { GradingReport, PointStatus, RoastLevel } from "@/types/grading";
import { ROAST_PROFILES } from "@/lib/prompt";

interface GradingReportViewProps {
  report: GradingReport;
  onDemoSwitchRoast?: (level: RoastLevel) => void;
}

type ReportTab = "all" | "tc" | "lang" | "coh" | "app" | "upgrade";

const STATUS_META: Record<PointStatus, { label: string; className: string }> = {
  hit: { label: "穩袋滿分 ✓", className: "status-hit" },
  partial: { label: "寫漏一半", className: "status-partial" },
  missed: { label: "完全失蹤 ✗", className: "status-missed" },
  wrong: { label: "睇錯炒車 ✗", className: "status-wrong" },
};

function pct(score: number, max: number): number {
  if (!max || max <= 0) return 0;
  return Math.max(0, Math.min(100, Math.round((score / max) * 100)));
}

export function GradingReportView({ report, onDemoSwitchRoast }: GradingReportViewProps) {
  const [activeTab, setActiveTab] = useState<ReportTab>("all");
  const [copied, setCopied] = useState(false);

  const { scores, meta } = report;
  const roastProfile = ROAST_PROFILES[report.roastLevel];

  async function handleCopySummary() {
    const text = [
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
          <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: 8, marginBottom: 12 }}>
            <span className="report-demo-ribbon" style={{ marginBottom: 0 }}>
              <Sparkles size={13} />
              <span>模擬試題示範報告（可即時切換辣度試睇語氣分別）</span>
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
                    {lvl === "mild" ? "🌶️ 微辣" : lvl === "medium" ? "🌶️🌶️ 中辣" : "🌶️🌶️🌶️ 特辣"}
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
            <h2 className="report-headline">「{report.roastHeadline}」</h2>
            <div className="report-meta-pills">
              <span className="meta-chip">{meta.taskTitle}</span>
              <span className="meta-chip">文體：{meta.detectedTextType}</span>
              <span className="meta-chip">約 {meta.wordCountEstimate} 字</span>
            </div>
          </div>

          <div className="grade-stamp" aria-label={`總分 ${report.totalScore} 滿分 ${report.totalMax}`}>
            <div className="grade-stamp-score">
              {report.totalScore} / {report.totalMax}
            </div>
            <div className="grade-stamp-level">預計 {meta.estimatedDseLevel}</div>
          </div>
        </div>

        <div className="verdict-box">{report.overallVerdict}</div>

        <div className="handwriting-note">
          <PenTool size={15} style={{ flexShrink: 0, marginTop: 3, color: "var(--red-pen)" }} />
          <span>
            <strong>卷面與字體短評：</strong>
            {meta.handwritingRoast}
          </span>
        </div>

        <div className="priority-fix-box">
          <strong>下次落場頭號急救任務：</strong>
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
          <span className="score-tile-label">Task Completion 內容</span>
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
          <span className="score-tile-label">Language 語言</span>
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
          <span className="score-tile-label">Coherence 結構</span>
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
          <span className="score-tile-label">Appropriacy 格式語氣</span>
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
        <div className="tab-strip" role="tablist" aria-label="批改分項">
          {[
            { id: "all", label: "全部報告" },
            { id: "tc", label: "內容核對 (TC)" },
            { id: "lang", label: "英文改錯 (L)" },
            { id: "app", label: "Format & 語氣 (A)" },
            { id: "coh", label: "結構連貫 (C)" },
            { id: "upgrade", label: "5** 升級示範" },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={activeTab === tab.id}
              className={`tab-btn ${activeTab === tab.id ? "tab-btn-active" : ""}`}
              onClick={() => setActiveTab(tab.id as ReportTab)}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div style={{ display: "flex", gap: 6 }}>
          <button type="button" className="icon-btn" onClick={handleCopySummary}>
            {copied ? <Check size={14} color="var(--pass-green)" /> : <Copy size={14} />}
            <span>{copied ? "已複製評語" : "複製 WhatsApp 評語"}</span>
          </button>
          <button type="button" className="icon-btn" onClick={() => window.print()}>
            <Printer size={14} />
            <span>列印 / PDF</span>
          </button>
        </div>
      </div>

      {/* Detailed Sections */}
      <div className="report-body">
        {/* 1. Task Completion */}
        {(activeTab === "all" || activeTab === "tc") && (
          <section style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            <h3 style={{ fontFamily: "var(--font-serif)", fontSize: "1.1rem" }}>
              一、Task Completion 內容點逐項盤點（{scores.taskCompletion.score} / {scores.taskCompletion.max}）
            </h3>
            <div className="section-roast-banner">
              <strong>阿Sir點評：</strong>
              {scores.taskCompletion.summaryRoast}
            </div>
            <div className="point-list">
              {scores.taskCompletion.points.map((pt, idx) => {
                const badge = STATUS_META[pt.status] || STATUS_META.partial;
                return (
                  <div key={idx} className="point-row">
                    <div className="point-row-top">
                      <span className="point-title">
                        {idx + 1}. {pt.point}
                      </span>
                      <span className={`status-badge ${badge.className}`}>{badge.label}</span>
                    </div>
                    <div className="point-ref">參考來源：{pt.dataFileRef}</div>
                    <p className="point-comment">{pt.comment}</p>
                    <div className="point-fix">
                      <strong>點執返呢分：</strong>
                      {pt.howToFix}
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        )}

        {/* 2. Language */}
        {(activeTab === "all" || activeTab === "lang") && (
          <section style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            <h3 style={{ fontFamily: "var(--font-serif)", fontSize: "1.1rem" }}>
              二、Language 英文文法與用字處決區（{scores.language.score} / {scores.language.max}）
            </h3>
            <div className="section-roast-banner">
              <strong>阿Sir點評：</strong>
              {scores.language.summaryRoast}
            </div>
            <div className="lifting-box">
              <strong style={{ display: "inline-flex", alignItems: "center", gap: 5, marginRight: 6 }}>
                <AlertTriangle size={15} />
                照抄 Data File (Lifting) 偵測：
              </strong>
              {scores.language.liftingAlert}
            </div>
            <div className="point-list">
              {scores.language.corrections.map((item, idx) => (
                <div key={idx} className="correction-card">
                  <span className="correction-cat">{item.category}</span>
                  <div className="sentence-wrong">原文：{item.original}</div>
                  <div className="sentence-right">改靚：{item.revised}</div>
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
              三、Appropriacy 格式 (Format) 與語氣檢查（{scores.appropriacy.score} / {scores.appropriacy.max}）
            </h3>
            <div className="section-roast-banner">
              <strong>阿Sir點評：</strong>
              {scores.appropriacy.summaryRoast}
            </div>
            <div className="format-summary-grid">
              <div className="format-meta-box">
                <span>你寫出嚟嘅格式</span>
                <strong>{scores.appropriacy.detectedFormat}</strong>
              </div>
              <div className="format-meta-box">
                <span>題目應有格式</span>
                <strong>{scores.appropriacy.expectedFormat}</strong>
              </div>
              <div className="format-meta-box">
                <span>語氣 Register 診斷</span>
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
              四、Coherence & Organization 結構與連貫性（{scores.coherence.score} / {scores.coherence.max}）
            </h3>
            <div className="section-roast-banner">
              <strong>阿Sir點評：</strong>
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
            <h4>五、阿Sir親自落場改寫：點樣由普通文升上 5** 示範</h4>
            <div>
              <span className="upgrade-label" style={{ color: "var(--red-pen)" }}>
                學生原段（有待搶救）
              </span>
              <div className="sentence-wrong" style={{ textDecoration: "none" }}>
                {report.upgradedSample.weakOriginal}
              </div>
            </div>
            <div>
              <span className="upgrade-label" style={{ color: "var(--pass-green)" }}>
                Level 5** 示範升級版
              </span>
              <div className="sentence-right">{report.upgradedSample.bandFiveDoubleStarRewrite}</div>
            </div>
            <p className="upgrade-why">
              <strong>點解咁寫即刻高兩班：</strong>
              {report.upgradedSample.whyItWorks}
            </p>
          </section>
        )}
      </div>
    </article>
  );
}
