import { useLang } from "../context/LangContext";
import { useData } from "../context/DataContext";
import LanguageSwitcher from "./LanguageSwitcher";

interface Props {
  activePage: string;
  setActivePage: (p: string) => void;
}

const navItems = [
  {
    id: "dashboard",
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
          d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
      </svg>
    ),
  },
  {
    id: "waiting",
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
          d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  },
  {
    id: "appointments",
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
          d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
      </svg>
    ),
  },
  {
    id: "patients",
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
          d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
  },
  {
    id: "treatments",
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
          d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
      </svg>
    ),
  },
  {
    id: "billing",
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
          d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z" />
      </svg>
    ),
  },
  {
    id: "doctors",
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
          d="M5.121 17.804A13.937 13.937 0 0112 16c2.5 0 4.847.655 6.879 1.804M15 10a3 3 0 11-6 0 3 3 0 016 0zm6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  },
  {
    id: "reports",
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
          d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
      </svg>
    ),
  },
  {
    id: "settings",
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
          d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
  },
];

export default function DentalSidebar({ activePage, setActivePage }: Props) {
  const { t, isRTL } = useLang();
  const { appointments } = useData();
  const todayWaiting = appointments.filter(a => a.status === "waiting").length;
  const todayConfirmed = appointments.filter(a => a.status === "confirmed").length;

  const navLabel: Record<string, string> = {
    dashboard: t.nav.dashboard,
    waiting: t.nav.waiting || "غرفة الانتظار",
    appointments: t.nav.appointments,
    patients: t.nav.patients,
    treatments: t.nav.treatments,
    billing: t.nav.billing,
    doctors: t.nav.doctors,
    reports: t.nav.reports,
    settings: t.nav.settings,
  };

  const getBadge = (id: string) => {
    if (id === "waiting" && todayWaiting > 0) return todayWaiting;
    if (id === "appointments" && todayConfirmed > 0) return todayConfirmed;
    return null;
  };

  return (
    <aside
      className={`fixed top-0 h-screen w-[72px] bg-[#0f172a] flex flex-col z-40 transition-all duration-300 ${
        isRTL ? "right-0" : "left-0"
      }`}
    >
      {/* Logo */}
      <div className="flex items-center justify-center h-16 border-b border-white/10 flex-shrink-0">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center shadow-lg shadow-cyan-500/30">
          <svg className="w-6 h-6 text-white" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 2C9.5 2 7.5 3.5 6.5 5.5C5.5 4 4 3 2.5 3.5C1 4 0.5 6 1 7.5C1.5 9 2.5 10 3 11.5C3.5 13 3.5 15 4.5 16.5C5.5 18 7 19 8 20.5C9 22 9.5 22 10 21.5C10.5 21 11 19.5 12 19.5C13 19.5 13.5 21 14 21.5C14.5 22 15 22 16 20.5C17 19 18.5 18 19.5 16.5C20.5 15 20.5 13 21 11.5C21.5 10 22.5 9 23 7.5C23.5 6 23 4 21.5 3.5C20 3 18.5 4 17.5 5.5C16.5 3.5 14.5 2 12 2Z" />
          </svg>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 py-4 overflow-y-auto overflow-x-hidden flex flex-col items-center gap-1 px-2">
        {navItems.map((item) => {
          const isActive = activePage === item.id;
          const badge = getBadge(item.id);
          return (
            <button
              key={item.id}
              onClick={() => setActivePage(item.id)}
              title={navLabel[item.id]}
              className={`relative w-12 h-12 rounded-xl flex flex-col items-center justify-center gap-1 transition-all duration-200 group ${
                isActive
                  ? "bg-gradient-to-br from-cyan-500 to-blue-600 text-white shadow-lg shadow-cyan-500/30"
                  : "text-slate-400 hover:bg-white/10 hover:text-white"
              }`}
            >
              {item.icon}
              <span className={`text-[8px] font-semibold leading-none truncate max-w-[52px] text-center ${isActive ? "text-white" : "text-slate-500"}`}>
                {navLabel[item.id]?.split(" ")[0]}
              </span>
              {badge !== null && (
                <span className="absolute -top-1 -right-1 w-4 h-4 bg-rose-500 text-white text-[9px] font-bold rounded-full flex items-center justify-center">
                  {badge}
                </span>
              )}
              {/* Tooltip */}
              <div className={`absolute ${isRTL ? "right-full mr-2" : "left-full ml-2"} top-1/2 -translate-y-1/2 bg-slate-800 text-white text-xs font-medium px-2.5 py-1.5 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap z-50 shadow-lg`}>
                {navLabel[item.id]}
                <div className={`absolute top-1/2 -translate-y-1/2 w-1.5 h-1.5 bg-slate-800 rotate-45 ${isRTL ? "right-[-3px]" : "left-[-3px]"}`} />
              </div>
            </button>
          );
        })}
      </nav>

      {/* Language Switcher */}
      <div className="pb-4 flex flex-col items-center gap-1 px-2 border-t border-white/10 pt-3">
        <LanguageSwitcher compact />
      </div>
    </aside>
  );
}
