import i18next from "i18next";
import LanguageDetector from "i18next-browser-languagedetector";
import { initReactI18next } from "react-i18next";
import en from "./locales/en.json";
import ja from "./locales/ja.json";

// Languages offered in the switcher, keyed by ISO 639-1 code.
export const LANGUAGES = {
  en: { nativeName: "English" },
  ja: { nativeName: "日本語" },
};

// Registered before init so the first detected language also sets <html lang>.
i18next.on("languageChanged", (language) => {
  document.documentElement.lang = language;
});

i18next
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources: { en: { translation: en }, ja: { translation: ja } },
    supportedLngs: Object.keys(LANGUAGES),
    fallbackLng: "en",
    load: "languageOnly", // "ja-JP" resolves to "ja"
    detection: {
      // Japanese used to be stored under the invalid code "jp"; keep returning visitors' choice.
      convertDetectedLanguage: (language) => (language === "jp" ? "ja" : language),
    },
    interpolation: { escapeValue: false }, // React already escapes rendered text
  });

export default i18next;
