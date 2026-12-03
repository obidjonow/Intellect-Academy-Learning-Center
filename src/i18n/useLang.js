import { useContext } from "react";
import { LanguageContext } from "./LanguageContext";

// const { t, lang, setLang } = useLang();
export const useLang = () => useContext(LanguageContext);
