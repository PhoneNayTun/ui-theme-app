import React from "react";
import { useSettings } from "../context/SettingsContext";
import { translations } from "../translations";

export const Header = () => {
  const { language } = useSettings();
  const t = translations[language];

  return (
    <header className="app-header">
      <h1>{t.title}</h1>
    </header>
  );
};