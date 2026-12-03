import React, { useCallback, useEffect, useMemo, useState } from "react";
import { LanguageContext } from "./LanguageContext";
import { TR, LANGS } from "./translations";

const STORAGE_KEY = "ia_lang";

const initialLang = () => {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (LANGS.includes(saved)) return saved;
  } catch {
    /* localStorage mavjud emas */
  }
  return "uz";
};

// Tilni saqlaydi va butun saytga t("kalit") funksiyasini beradi
const LangProvider = ({ children }) => {
  const [lang, setLangState] = useState(initialLang);
  const idx = LANGS.indexOf(lang);

  const t = useCallback((key) => (TR[key] ? TR[key][idx] : key), [idx]);

  const setLang = useCallback((l) => {
    if (LANGS.includes(l)) setLangState(l);
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = TR["page.title"][idx];
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      /* ignore */
    }
  }, [lang, idx]);

  const value = useMemo(() => ({ lang, setLang, t }), [lang, setLang, t]);
  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
};

export default LangProvider;
