"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";
import {
    defaultLanguage,
    getContent,
    isLanguageCode,
    LanguageCode,
    SiteContent,
    supportedLanguages,
} from "@/content/i18n";

type LanguageContextValue = {
    language: LanguageCode;
    setLanguage: (language: LanguageCode) => void;
    content: SiteContent;
};

const STORAGE_KEY = "zdmf-language";

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
    const [language, setLanguageState] = useState<LanguageCode>(defaultLanguage);
    const [isHydrated, setIsHydrated] = useState(false);
    const [shouldPrompt, setShouldPrompt] = useState(false);

    useEffect(() => {
        const saved = localStorage.getItem(STORAGE_KEY);

        if (saved && isLanguageCode(saved)) {
            setLanguageState(saved);
            setShouldPrompt(false);
        } else {
            setShouldPrompt(true);
        }

        setIsHydrated(true);
    }, []);

    const setLanguage = (nextLanguage: LanguageCode) => {
        setLanguageState(nextLanguage);
        localStorage.setItem(STORAGE_KEY, nextLanguage);
        setShouldPrompt(false);
    };

    const content = useMemo(() => getContent(language), [language]);

    return (
        <LanguageContext.Provider value={{ language, setLanguage, content }}>
            {children}
            {isHydrated && shouldPrompt && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 p-4">
                    <div className="w-full max-w-md rounded-xl border bg-background p-6 shadow-lg">
                        <h2 className="text-xl font-semibold">{content.languagePrompt.title}</h2>
                        <p className="mt-2 text-sm text-muted-foreground">{content.languagePrompt.description}</p>
                        <p className="mt-4 text-sm font-medium">{content.languagePrompt.choose}</p>

                        <div className="mt-3 grid grid-cols-2 gap-3">
                            {supportedLanguages.map((code) => (
                                <button
                                    key={code}
                                    type="button"
                                    onClick={() => setLanguage(code)}
                                    className="rounded-md border px-4 py-2 text-sm hover:bg-muted"
                                >
                                    {content.languagePrompt.languageNames[code]}
                                </button>
                            ))}
                        </div>
                    </div>
                </div>
            )}
        </LanguageContext.Provider>
    );
}

export function useLanguage() {
    const context = useContext(LanguageContext);
    if (!context) {
        throw new Error("useLanguage must be used inside LanguageProvider");
    }
    return context;
}
