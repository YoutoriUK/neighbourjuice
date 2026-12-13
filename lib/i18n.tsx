"use client";

import { createContext, useContext, useEffect, useState, useCallback } from "react";

export type Lang = "ja" | "en";

type LangContextValue = {
  lang: Lang;
  setLang: (l: Lang) => void;
  toggle: () => void;
};

const LangContext = createContext<LangContextValue>({
  lang: "ja",
  setLang: () => {},
  toggle: () => {},
});

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLang] = useState<Lang>("ja");

  // Restore saved preference after mount (avoids hydration mismatch)
  useEffect(() => {
    const saved = localStorage.getItem("nj-lang");
    if (saved === "ja" || saved === "en") setLang(saved);
  }, []);

  useEffect(() => {
    localStorage.setItem("nj-lang", lang);
    document.documentElement.lang = lang;
  }, [lang]);

  const toggle = useCallback(() => setLang((l) => (l === "ja" ? "en" : "ja")), []);

  return (
    <LangContext.Provider value={{ lang, setLang, toggle }}>
      {children}
    </LangContext.Provider>
  );
}

export const useLang = () => useContext(LangContext);
