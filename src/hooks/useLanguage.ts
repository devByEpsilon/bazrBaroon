import { useState, useEffect, useMemo, useCallback } from "react";
import { Language, Translations } from "../types";
import { translations } from "../constants/translations";

const LANGUAGE_STORAGE_KEY = "preferredLanguage";

export const useLanguage = () => {
  const [language, setLanguage] = useState<Language>(() => {
    try {
      const saved = localStorage.getItem(
        LANGUAGE_STORAGE_KEY
      ) as Language | null;
      return (saved as Language) || "en";
    } catch (e) {
      return "en";
    }
  });

  const currentTranslations = useMemo<Translations>(
    () => translations[language],
    [language]
  );

  const toggleLanguage = useCallback(() => {
    setLanguage((prev) => {
      const newLang: Language = prev === "en" ? "fa" : "en";
      try {
        localStorage.setItem(LANGUAGE_STORAGE_KEY, newLang);
      } catch (e) {
        /* ignore */
      }
      // notify other hooks/components in same window
      try {
        window.dispatchEvent(
          new CustomEvent("languageChange", { detail: newLang })
        );
      } catch (e) {
        /* ignore */
      }
      return newLang;
    });
  }, []);

  // Keep hooks in different components in sync: listen for our custom
  // `languageChange` event (same window) and the `storage` event (other tabs).
  useEffect(() => {
    const onLangChange = (e: Event) => {
      const detail = (e as CustomEvent).detail as Language | undefined;
      if (detail) setLanguage(detail);
    };

    const onStorage = (e: StorageEvent) => {
      if (e.key === LANGUAGE_STORAGE_KEY && e.newValue) {
        setLanguage(e.newValue as Language);
      }
    };

    window.addEventListener("languageChange", onLangChange as EventListener);
    window.addEventListener("storage", onStorage);

    return () => {
      window.removeEventListener(
        "languageChange",
        onLangChange as EventListener
      );
      window.removeEventListener("storage", onStorage);
    };
  }, []);

  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = language === "fa" ? "rtl" : "ltr";
    document.title = currentTranslations.title;
  }, [language, currentTranslations.title]);

  return {
    language,
    translations: currentTranslations,
    toggleLanguage,
  };
};
