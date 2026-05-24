import { createContext, useContext, useEffect, useState, ReactNode } from "react";
import { Language, useListLanguages } from "@workspace/api-client-react";

interface LanguageContextValue {
  selectedLanguage: Language | null;
  setSelectedLanguage: (lang: Language | null) => void;
}

const LanguageContext = createContext<LanguageContextValue | undefined>(undefined);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [selectedLanguage, setSelectedLanguageState] = useState<Language | null>(null);
  const { data: languages } = useListLanguages();

  useEffect(() => {
    const savedId = localStorage.getItem("vocablab-language-id");
    if (savedId && languages) {
      const lang = languages.find(l => l.id === savedId);
      if (lang) {
        setSelectedLanguageState(lang);
      }
    }
  }, [languages]);

  const setSelectedLanguage = (lang: Language | null) => {
    setSelectedLanguageState(lang);
    if (lang) {
      localStorage.setItem("vocablab-language-id", lang.id);
    } else {
      localStorage.removeItem("vocablab-language-id");
    }
  };

  return (
    <LanguageContext.Provider value={{ selectedLanguage, setSelectedLanguage }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
}