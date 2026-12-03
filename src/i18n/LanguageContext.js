import { createContext } from "react";

export const LanguageContext = createContext({ lang: "uz", setLang: () => {}, t: (k) => k });
