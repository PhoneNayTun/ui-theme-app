import React from "react";
import { SettingsProvider, useSettings } from "./context/SettingsContext";
import { Header } from "./components/Header";
import { SettingsPanel } from "./components/SettingsPanel";
import { PreviewCard } from "./components/PreviewCard";
import "./App.css";

const MainContent = () => {
  const { theme } = useSettings();

  return (
    <div className={`app-container ${theme}`}>
      <Header />
      <main className="content-grid">
        <SettingsPanel />
        <PreviewCard />
      </main>
    </div>
  );
};

export default function App() {
  return (
    <SettingsProvider>
      <MainContent />
    </SettingsProvider>
  );
}