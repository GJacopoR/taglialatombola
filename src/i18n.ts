import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import { getStoredValue, setStoredValue, STORAGE_KEYS } from "src/assets/storage-helpers";
import { enLanguage } from "src/locales/en-US/enLanguage";
import { esLanguage } from "src/locales/es-ES/esLanguage";
import { itLanguage } from "src/locales/it-IT/itLanguage";
import { jaLanguage } from "src/locales/ja-JP/jaLanguage";

// the translations
// (tip move them in a JSON file and import them,
// or even better, manage them separated from your code: https://react.i18next.com/guides/multiple-translation-files)
export const languageResources = {
  en: {
    // emoji: '',
    ISOcode: "en-US",
    label: "en-US: English (USA)",
    translation: enLanguage,
  },
  es: {
    ISOcode: "es-ES",
    label: "es-ES: Español",
    translation: esLanguage,
  },
  it: {
    ISOcode: "it-IT",
    label: "it-IT: Italiano",
    translation: itLanguage,
  },
  ja: {
    ISOcode: "ja-JP",
    label: "ja-JP: 日本語",
    translation: jaLanguage,
  },
};

export type Languages = keyof typeof languageResources;

export type AvailableLanguage = typeof languageResources.it;

const DEFAULT_LANGUAGE: Languages = "it";

const isLanguage = (language: unknown): language is Languages =>
  typeof language === "string" && language in languageResources;

const savedLanguage: unknown = getStoredValue(STORAGE_KEYS.language);

// screen readers and browsers need to know the language of the page
i18n.on("languageChanged", (language) => {
  if (!isLanguage(language)) return;

  document.documentElement.lang = languageResources[language].ISOcode;
  setStoredValue(STORAGE_KEYS.language, language);
});

i18n
  .use(initReactI18next) // passes i18n down to react-i18next
  .init({
    resources: languageResources,
    lng: isLanguage(savedLanguage) ? savedLanguage : DEFAULT_LANGUAGE, // language to use, more information here: https://www.i18next.com/overview/configuration-options#languages-namespaces-public
    // you can use the i18n.changeLanguage function to change the language manually: https://www.i18next.com/overview/api#changelanguage
    // if you're using a language detector, do not define the lng option
    fallbackLng: DEFAULT_LANGUAGE,

    interpolation: {
      escapeValue: false, // react already safes from xss
    },
  });

export default i18n;
