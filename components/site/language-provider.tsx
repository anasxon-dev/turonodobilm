"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { languageCodes, type Language } from "@/lib/site-data";
import { siteCopy, type SiteCopy } from "@/lib/site-translations";

type SiteContext = { lang: Language; setLang: (next: Language) => void; t: SiteCopy };

const Context = createContext<SiteContext | null>(null);
const COOKIE = "school-lang";

function applyLang(lang: Language) {
  document.documentElement.lang = lang;
}

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Language>("uz");

  useEffect(() => {
    const saved = document.cookie.match(/(?:^|;\s*)school-lang=(uz|ru|en)/)?.[1] as Language | undefined;
    if (saved && languageCodes.includes(saved)) {
      setLangState(saved);
      applyLang(saved);
    }
  }, []);

  const setLang = useCallback((next: Language) => {
    setLangState(next);
    applyLang(next);
    document.cookie = `${COOKIE}=${next}; path=/; max-age=31536000; samesite=lax`;
  }, []);

  const value = useMemo(() => ({ lang, setLang, t: siteCopy[lang] }), [lang, setLang]);
  return <Context.Provider value={value}>{children}</Context.Provider>;
}

export function useSite() {
  const ctx = useContext(Context);
  if (!ctx) throw new Error("useSite must be used inside <LanguageProvider>");
  return ctx;
}
