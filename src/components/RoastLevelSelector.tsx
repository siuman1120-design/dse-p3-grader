"use client";

import { Flame } from "lucide-react";
import type { AppLanguage, RoastLevel } from "@/types/grading";
import { getRoastProfile } from "@/lib/prompt";
import { getUiCopy } from "@/lib/i18n";

interface RoastLevelSelectorProps {
  language: AppLanguage;
  value: RoastLevel;
  onChange: (level: RoastLevel) => void;
}

const LEVELS: Array<{ id: RoastLevel; chilis: string }> = [
  { id: "mild", chilis: "🌶️" },
  { id: "medium", chilis: "🌶️🌶️" },
  { id: "spicy", chilis: "🌶️🌶️🌶️" },
];

export function RoastLevelSelector({ language, value, onChange }: RoastLevelSelectorProps) {
  const t = getUiCopy(language);
  const activeProfile = getRoastProfile(language, value);

  return (
    <section className="paper-card">
      <div className="card-header">
        <div className="card-title-group">
          <span className="step-badge">
            <Flame size={15} />
          </span>
          <div>
            <h3 className="card-title">{t.roastTitle}</h3>
            <p className="card-subtitle">{t.roastSub}</p>
          </div>
        </div>
        <span className="tag-pill tag-optional">{t.roastZeroSwear}</span>
      </div>

      <div className="roast-options" role="radiogroup" aria-label={t.roastTitle}>
        {LEVELS.map(({ id, chilis }) => {
          const profile = getRoastProfile(language, id);
          const isActive = value === id;
          return (
            <button
              key={id}
              type="button"
              role="radio"
              aria-checked={isActive}
              className={`roast-option ${isActive ? "roast-option-active" : ""}`}
              onClick={() => onChange(id)}
            >
              <div className="roast-option-top">
                <span className="roast-option-title">{profile.label}</span>
                <span className="roast-chilis" aria-hidden="true">
                  {chilis}
                </span>
              </div>
              <p className="roast-option-sub">{profile.subtitle}</p>
            </button>
          );
        })}
      </div>

      <div className="roast-quote-preview">
        <strong>{t.roastSamplePrefix}</strong>
        {activeProfile.sampleQuote}
      </div>
    </section>
  );
}
