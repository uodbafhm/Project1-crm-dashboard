import { useState } from "react";
import { useLang } from "../context/LangContext";
import { Lang } from "../i18n/translations";

const languages: { code: Lang; label: string; flag: string; nativeName: string }[] = [
  { code: "fr", label: "Français", flag: "🇫🇷", nativeName: "FR" },
  { code: "en", label: "English", flag: "🇬🇧", nativeName: "EN" },
  { code: "ar", label: "العربية", flag: "🇲🇦", nativeName: "AR" },
];

interface Props {
  compact?: boolean;
}

export default function LanguageSwitcher({ compact = false }: Props) {
  const { lang, setLang, isRTL } = useLang();
  const [open, setOpen] = useState(false);
  const current = languages.find((l) => l.code === lang)!;

  if (compact) {
    return (
      <div className="flex flex-col gap-1 w-full items-center">
        {languages.map((l) => (
          <button
            key={l.code}
            onClick={() => setLang(l.code)}
            title={l.label}
            className={`w-10 h-8 rounded-lg text-xs font-bold transition-all duration-200 ${
              lang === l.code
                ? "bg-gradient-to-br from-cyan-500 to-blue-600 text-white shadow-md"
                : "text-slate-400 hover:bg-white/10 hover:text-white"
            }`}
          >
            {l.nativeName}
          </button>
        ))}
      </div>
    );
  }

  return (
    <div className="relative">
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-50 border border-slate-200 hover:bg-slate-100 transition-all duration-200 text-sm font-semibold text-slate-700 shadow-sm"
      >
        <span className="text-base leading-none">{current.flag}</span>
        <span className="text-xs font-bold tracking-wide">{current.nativeName}</span>
        <svg
          className={`w-3.5 h-3.5 text-slate-400 transition-transform duration-200 ${open ? "rotate-180" : ""}`}
          fill="none" stroke="currentColor" viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      {open && (
        <>
          <div className="fixed inset-0 z-40" onClick={() => setOpen(false)} />
          <div className={`absolute top-full mt-2 ${isRTL ? "left-0" : "right-0"} z-50 bg-white border border-slate-200 rounded-2xl shadow-xl py-1.5 min-w-[150px] overflow-hidden`}>
            <div className="px-3 py-1.5 mb-1">
              <p className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider">Langue / Language / اللغة</p>
            </div>
            {languages.map((language) => (
              <button
                key={language.code}
                onClick={() => { setLang(language.code); setOpen(false); }}
                className={`w-full flex items-center gap-3 px-3 py-2.5 hover:bg-slate-50 transition-colors duration-150 ${lang === language.code ? "bg-cyan-50" : ""}`}
              >
                <span className="text-xl leading-none">{language.flag}</span>
                <div className="flex-1 text-left">
                  <p className={`text-sm font-semibold ${lang === language.code ? "text-cyan-600" : "text-slate-700"}`}>
                    {language.nativeName}
                  </p>
                  <p className="text-[10px] text-slate-400">{language.label}</p>
                </div>
                {lang === language.code && (
                  <svg className="w-3.5 h-3.5 text-cyan-500" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                )}
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
