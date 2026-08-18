import React from "react";
import { useSettings } from "../context/SettingsContext";
import { translations } from "../translations";

export const SettingsPanel = () => {
  const { theme, language, setTheme, setLanguage, resetSettings } = useSettings();
  const t = translations[language];

  return (
    <div className="card settings-panel">
      <div className="setting-group">
        <label>{t.themeLabel}:</label>
        <button
          className={theme === "light" ? "active" : ""}
          onClick={() => setTheme("light")}
        >
          {t.light}
        </button>
        <button
          className={theme === "dark" ? "active" : ""}
          onClick={() => setTheme("dark")}
        >
          {t.dark}
        </button>
      </div>

      <div className="setting-group">
        <label>{t.langLabel}:</label>
        <button
          className={language === "en" ? "active" : ""}
          onClick={() => setLanguage("en")}
        >
          EN
        </button>
        <button
          className={language === "th" ? "active" : ""}
          onClick={() => setLanguage("th")}
        >
          TH
        </button>
      </div>

      <button className="reset-btn" onClick={resetSettings}>
        {t.resetBtn}
      </button>
    </div>
  );
};