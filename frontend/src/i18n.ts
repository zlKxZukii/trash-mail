import de from "./locales/de.json"
import en from "./locales/en.json"

export const dictionaries = { de, en }
export type Lang = keyof typeof dictionaries;
export type Dictionary = (typeof dictionaries)[Lang];

export function detectLang(): Lang {
    const saved = localStorage.getItem("lang");
    if (saved === "de" || saved === "en") {
        document.documentElement.lang = saved;
        return saved
    };

    const browserLang = navigator.language.toLowerCase().slice(0, 2) || "en"
    setLang(browserLang === "de" || browserLang === "en" ? browserLang : "en")
    return browserLang === "de" || browserLang === "en" ? browserLang : "en";
}

export function setLang(lang: Lang) {
    console.log(lang)
    localStorage.setItem("lang", lang);
    document.documentElement.lang = lang;
}

export function getDictionary(lang: Lang): Dictionary {
    return dictionaries[lang]
}

// eigentlich haben alle 3 oben einen export