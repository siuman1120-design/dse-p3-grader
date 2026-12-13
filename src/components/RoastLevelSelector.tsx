"use client";

import { Flame } from "lucide-react";
import type { RoastLevel } from "@/types/grading";
import { ROAST_PROFILES } from "@/lib/prompt";

interface RoastLevelSelectorProps {
  value: RoastLevel;
  onChange: (level: RoastLevel) => void;
}

const LEVELS: Array<{ id: RoastLevel; chilis: string }> = [
  { id: "mild", chilis: "🌶️" },
  { id: "medium", chilis: "🌶️🌶️" },
  { id: "spicy", chilis: "🌶️🌶️🌶️" },
];

export function RoastLevelSelector({ value, onChange }: RoastLevelSelectorProps) {
  const activeProfile = ROAST_PROFILES[value];

  return (
    <section className="paper-card">
      <div className="card-header">
        <div className="card-title-group">
          <span className="step-badge">
            <Flame size={15} />
          </span>
          <div>
            <h3 className="card-title">阿Sir 毒舌辣度調節</h3>
            <p className="card-subtitle">地道廣東話串爆錯處，嚴格保證全程零粗口</p>
          </div>
        </div>
        <span className="tag-pill tag-optional">零粗口保證</span>
      </div>

      <div className="roast-options" role="radiogroup" aria-label="毒舌辣度">
        {LEVELS.map(({ id, chilis }) => {
          const profile = ROAST_PROFILES[id];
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
        <strong>語氣示範：</strong>
        {activeProfile.sampleQuote}
      </div>
    </section>
  );
}
