import { useLang } from "../context/LangContext";
import LanguageSwitcher from "./LanguageSwitcher";

interface Props {
  activePage: string;
  onNewAppointment: () => void;
}

export default function DentalHeader({ activePage, onNewAppointment }: Props) {
  const { t, lang } = useLang();
  const page = t.pageTitles[activePage as keyof typeof t.pageTitles] || t.pageTitles.dashboard;

  const today = new Date().toLocaleDateString(
    lang === "ar" ? "ar-MA" : lang === "en" ? "en-US" : "fr-FR",
    { weekday: "long", year: "numeric", month: "long", day: "numeric" }
  );

  return (
    <header className="sticky top-0 z-30 bg-white/90 backdrop-blur-md border-b border-slate-100 px-6 py-4 flex items-center justify-between gap-4">
      <div>
        <h1 className="text-xl font-bold text-slate-800">{page.title}</h1>
        <p className="text-sm text-slate-500 capitalize">{today}</p>
      </div>

      <div className="flex items-center gap-3">
        {/* Clinic open badge */}
        <div className="hidden sm:flex items-center gap-2 bg-emerald-50 border border-emerald-200 rounded-xl px-3 py-1.5">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
          <span className="text-xs font-semibold text-emerald-700">{t.clinicOpen}</span>
        </div>

        {/* Notifications */}
        <button className="relative w-9 h-9 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-center text-slate-500 hover:bg-slate-100 transition-colors">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
              d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
          </svg>
          <span className="absolute -top-1 -right-1 w-4 h-4 bg-rose-500 text-white text-[9px] font-bold rounded-full flex items-center justify-center">3</span>
        </button>

        {/* Language Switcher */}
        <LanguageSwitcher />

        {/* New appointment button */}
        <button
          onClick={onNewAppointment}
          className="flex items-center gap-2 bg-gradient-to-r from-cyan-500 to-blue-600 text-white px-4 py-2 rounded-xl text-sm font-semibold shadow-md shadow-cyan-200 hover:shadow-lg hover:shadow-cyan-300 transition-all duration-200 active:scale-95"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          {t.newAppointment}
        </button>
      </div>
    </header>
  );
}
