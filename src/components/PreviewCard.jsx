import React from "react";
import { useSettings } from "../context/SettingsContext";
import { translations } from "../translations";

export const PreviewCard = () => {
  const { theme, language } = useSettings();
  const t = translations[language];

  return (
    <div className="card preview-card">
      <h2>{t.previewTitle}</h2>
      <p>
        <strong>{t.currentTheme}:</strong> {theme === "light" ? t.light : t.dark}
      </p>
      <p>
        <strong>{t.currentLang}:</strong> {language.toUpperCase()}
      </p>
      <hr />
      <p className="sample-text">{t.sampleMessage}</p>
    </div>
  );
};