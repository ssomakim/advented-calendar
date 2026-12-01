"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";

type Language = "ko" | "en";

type LanguageContextType = {
  language: Language;
  toggleLanguage: () => void;
  setLanguage: (lang: Language) => void;
};

const LanguageContext = createContext<LanguageContextType | null>(null);

export function LanguageProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [language, setLanguage] = useState<Language>("ko");
  const [isInitialized, setIsInitialized] = useState(false);
  useEffect(() => {
    const saved = window.localStorage.getItem("language");

    if (saved === "ko" || saved === "en") {
      setLanguage(saved);
    } else {
      const browserLanguage = navigator.language.toLowerCase();
      setLanguage(browserLanguage.startsWith("ko") ? "ko" : "en");
    }

    setIsInitialized(true);
  }, []);

  useEffect(() => {
    if (!isInitialized) return;

    window.localStorage.setItem("language", language);
  }, [language, isInitialized]);

  const value = useMemo(
    () => ({
      language,
      setLanguage,
      toggleLanguage: () => {
        setLanguage((prev) => (prev === "ko" ? "en" : "ko"));
      },
    }),
    [language]
  );

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within LanguageProvider");
  }
  return context;
}