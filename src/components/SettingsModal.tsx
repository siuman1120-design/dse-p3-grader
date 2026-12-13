"use client";

import { useState } from "react";
import { X, KeyRound, CheckCircle2, AlertCircle } from "lucide-react";
import {
  DEFAULT_GEMINI_MODEL,
  PRESET_GEMINI_MODELS,
  type AppLanguage,
  type GeminiModelId,
} from "@/types/grading";
import { getUiCopy } from "@/lib/i18n";

interface SettingsModalProps {
  language: AppLanguage;
  open: boolean;
  onClose: () => void;
  hasServerApiKey: boolean;
  apiKey: string;
  model: GeminiModelId;
  onSave: (nextApiKey: string, nextModel: GeminiModelId) => void;
}

const CUSTOM_SENTINEL = "__custom__";

export function SettingsModal({
  language,
  open,
  onClose,
  hasServerApiKey,
  apiKey,
  model,
  onSave,
}: SettingsModalProps) {
  const t = getUiCopy(language);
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
            <span>{t.settingsTitle}</span>
          </h3>
          <button
            type="button"
            className="icon-btn"
            style={{ padding: "6px 8px" }}
            onClick={onClose}
            aria-label={t.cancelBtn}
          >
            <X size={16} />
          </button>
        </div>

        <div className={`status-dot-banner ${hasServerApiKey ? "ok" : ""}`}>
          {hasServerApiKey ? (
            <div style={{ display: "flex", alignItems: "flex-start", gap: 8 }}>
              <CheckCircle2 size={16} style={{ flexShrink: 0, marginTop: 2 }} />
              <span>
                {t.serverKeyOkPre} <code>GEMINI_API_KEY</code> {t.serverKeyOkPost}
              </span>
            </div>
          ) : (
            <div style={{ display: "flex", alignItems: "flex-start", gap: 8 }}>
              <AlertCircle size={16} style={{ flexShrink: 0, marginTop: 2 }} />
              <span>
                {t.serverKeyMissingPre} <code>GEMINI_API_KEY</code> {t.serverKeyMissingPost}
              </span>
            </div>
          )}
        </div>

        <form onSubmit={handleSubmit}>
          <div className="field-group">
            <label htmlFor="gemini-model-select" className="field-label">
              {t.modelLabel}
            </label>
            <select
              id="gemini-model-select"
              className="field-input"
              value={selectedPreset}
              onChange={(e) => setSelectedPreset(e.target.value)}
            >
              {PRESET_GEMINI_MODELS.map((item) => (
                <option key={item.id} value={item.id}>
                  {language === "en" ? item.labelEn : item.labelZh}
                </option>
              ))}
              <option value={CUSTOM_SENTINEL}>{t.customModelOption}</option>
            </select>
            {selectedPreset === CUSTOM_SENTINEL && (
              <input
                type="text"
                className="field-input"
                style={{ marginTop: 8 }}
                placeholder={t.customModelPlaceholder}
                value={customModel}
                onChange={(e) => setCustomModel(e.target.value)}
              />
            )}
            <p className="field-hint">
              {t.modelHintPre} <code>gemini-4-hydrogen</code>
              {t.modelHintMid} <code>gemini-3.5-flash-lite</code>.
            </p>
          </div>

          <div className="field-group">
            <label htmlFor="gemini-api-key-input" className="field-label">
              {t.apiKeyLabel}
            </label>
            <input
              id="gemini-api-key-input"
              type="password"
              className="field-input"
              placeholder={hasServerApiKey ? t.apiKeyPlaceholderServer : "AIza..."}
              value={draftKey}
              onChange={(e) => setDraftKey(e.target.value)}
              autoComplete="off"
            />
            <p className="field-hint">
              {t.apiKeyHintPre}{" "}
              <a
                href="https://aistudio.google.com/apikey"
                target="_blank"
                rel="noreferrer"
                style={{ color: "var(--red-pen)", textDecoration: "underline" }}
              >
                Google AI Studio
              </a>{" "}
              {t.apiKeyHintMid} <code>GEMINI_API_KEY</code> {t.apiKeyHintPost}
            </p>
          </div>

          <div className="modal-footer">
            <button type="button" className="icon-btn" onClick={onClose}>
              {t.cancelBtn}
            </button>
            <button
              type="submit"
              className="icon-btn icon-btn-accent"
              style={{ background: "var(--red-pen)", color: "#FFFEFA", borderColor: "var(--red-pen)" }}
            >
              {t.saveBtn}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
