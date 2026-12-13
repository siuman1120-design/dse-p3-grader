"use client";

import { useState } from "react";
import { X, KeyRound, CheckCircle2, AlertCircle } from "lucide-react";
import {
  DEFAULT_GEMINI_MODEL,
  PRESET_GEMINI_MODELS,
  type GeminiModelId,
} from "@/types/grading";

interface SettingsModalProps {
  open: boolean;
  onClose: () => void;
  hasServerApiKey: boolean;
  apiKey: string;
  model: GeminiModelId;
  onSave: (nextApiKey: string, nextModel: GeminiModelId) => void;
}

const CUSTOM_SENTINEL = "__custom__";

export function SettingsModal({
  open,
  onClose,
  hasServerApiKey,
  apiKey,
  model,
  onSave,
}: SettingsModalProps) {
  const isPreset = PRESET_GEMINI_MODELS.some((m) => m.id === model);
  const [draftKey, setDraftKey] = useState(apiKey);
  const [selectedPreset, setSelectedPreset] = useState<string>(
    isPreset ? model : CUSTOM_SENTINEL
  );
  const [customModel, setCustomModel] = useState<string>(isPreset ? "" : model);

  if (!open) return null;

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const finalModel =
      selectedPreset === CUSTOM_SENTINEL
        ? customModel.trim() || DEFAULT_GEMINI_MODEL
        : selectedPreset;
    onSave(draftKey.trim(), finalModel);
    onClose();
  }

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="settings-modal-title"
      onClick={onClose}
    >
      <div className="modal-panel" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h3 id="settings-modal-title" style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <KeyRound size={18} color="var(--red-pen)" />
            <span>Gemini AI 批改設定</span>
          </h3>
          <button
            type="button"
            className="icon-btn"
            style={{ padding: "6px 8px" }}
            onClick={onClose}
            aria-label="關閉設定"
          >
            <X size={16} />
          </button>
        </div>

        <div className={`status-dot-banner ${hasServerApiKey ? "ok" : ""}`}>
          {hasServerApiKey ? (
            <div style={{ display: "flex", alignItems: "flex-start", gap: 8 }}>
              <CheckCircle2 size={16} style={{ flexShrink: 0, marginTop: 2 }} />
              <span>
                伺服器已配置 <code>GEMINI_API_KEY</code>，學生可以直接批改唔使入 Key！
              </span>
            </div>
          ) : (
            <div style={{ display: "flex", alignItems: "flex-start", gap: 8 }}>
              <AlertCircle size={16} style={{ flexShrink: 0, marginTop: 2 }} />
              <span>
                伺服器暫未設定環境變數 <code>GEMINI_API_KEY</code>。你可以喺下面輸入個人 Key 測試，或部署去 Vercel 時喺 Environment Variables 加入。
              </span>
            </div>
          )}
        </div>

        <form onSubmit={handleSubmit}>
          <div className="field-group">
            <label htmlFor="gemini-model-select" className="field-label">
              Gemini 免費視覺批改模型
            </label>
            <select
              id="gemini-model-select"
              className="field-input"
              value={selectedPreset}
              onChange={(e) => setSelectedPreset(e.target.value)}
            >
              {PRESET_GEMINI_MODELS.map((item) => (
                <option key={item.id} value={item.id}>
                  {item.label}
                </option>
              ))}
              <option value={CUSTOM_SENTINEL}>自訂模型 ID（輸入 Google AI Studio 最新型號）</option>
            </select>
            {selectedPreset === CUSTOM_SENTINEL && (
              <input
                type="text"
                className="field-input"
                style={{ marginTop: 8 }}
                placeholder="例如 gemini-4-hydrogen 或 gemini-3.5-flash-lite"
                value={customModel}
                onChange={(e) => setCustomModel(e.target.value)}
              />
            )}
            <p className="field-hint">
              Gemini 2.5 已下架；最新免費推薦用 <code>gemini-4-hydrogen</code>，如果多人一齊改驚爆每日免費額度，可轉 <code>gemini-3.5-flash-lite</code>。
            </p>
          </div>

          <div className="field-group">
            <label htmlFor="gemini-api-key-input" className="field-label">
              自訂 Gemini API Key（選填，僅儲存喺你部機瀏覽器）
            </label>
            <input
              id="gemini-api-key-input"
              type="password"
              className="field-input"
              placeholder={hasServerApiKey ? "留空即使用伺服器預設 Key" : "AIza..."}
              value={draftKey}
              onChange={(e) => setDraftKey(e.target.value)}
              autoComplete="off"
            />
            <p className="field-hint">
              可到{" "}
              <a
                href="https://aistudio.google.com/apikey"
                target="_blank"
                rel="noreferrer"
                style={{ color: "var(--red-pen)", textDecoration: "underline" }}
              >
                Google AI Studio
              </a>{" "}
              免費申請 API Key。如想全班學生直接開網頁用而唔使逐個入 Key，部署上 Vercel 時設定{" "}
              <code>GEMINI_API_KEY</code> 環境變數即可。
            </p>
          </div>

          <div className="modal-footer">
            <button type="button" className="icon-btn" onClick={onClose}>
              取消
            </button>
            <button
              type="submit"
              className="icon-btn icon-btn-accent"
              style={{ background: "var(--red-pen)", color: "#FFFEFA", borderColor: "var(--red-pen)" }}
            >
              儲存設定
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
