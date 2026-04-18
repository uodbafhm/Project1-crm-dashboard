import { Bell, Plus, ChevronDown, TrendingUp } from "lucide-react";

interface HeaderProps {
  activePage: string;
}

const pageTitles: Record<string, { title: string; subtitle: string }> = {
  dashboard: { title: "Dashboard", subtitle: "Vue d'ensemble de votre activité commerciale" },
  clients: { title: "Clients", subtitle: "Gérez vos relations clients" },
  deals: { title: "Deals", subtitle: "Suivez vos opportunités commerciales" },
  analytics: { title: "Analytics", subtitle: "Analysez vos performances" },
  tasks: { title: "Tâches", subtitle: "Gérez vos tâches et rappels" },
  emails: { title: "Emails", subtitle: "Gérez vos communications" },
  settings: { title: "Paramètres", subtitle: "Configurez votre espace de travail" },
  help: { title: "Aide & Support", subtitle: "Trouvez de l'aide et des ressources" },
};

export default function Header({ activePage }: HeaderProps) {
  const { title, subtitle } = pageTitles[activePage] || pageTitles.dashboard;

  return (
    <header className="sticky top-0 z-30 bg-slate-50/80 backdrop-blur-xl border-b border-slate-200/80 px-8 py-4">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-slate-900">{title}</h1>
          <p className="text-sm text-slate-500 mt-0.5">{subtitle}</p>
        </div>

        <div className="flex items-center gap-3">
          {/* Date Badge */}
          <div className="hidden md:flex items-center gap-2 bg-white border border-slate-200 rounded-xl px-3 py-2 shadow-sm">
            <TrendingUp className="w-4 h-4 text-emerald-500" />
            <span className="text-sm font-medium text-slate-700">Jan 2025</span>
            <ChevronDown className="w-4 h-4 text-slate-400" />
          </div>

          {/* Notifications */}
          <button className="relative w-10 h-10 rounded-xl bg-white border border-slate-200 flex items-center justify-center hover:bg-slate-50 transition-colors shadow-sm group">
            <Bell className="w-4 h-4 text-slate-600 group-hover:text-slate-900" />
            <span className="absolute -top-1 -right-1 w-5 h-5 bg-rose-500 rounded-full text-white text-xs flex items-center justify-center font-bold shadow-lg">
              4
            </span>
          </button>

          {/* CTA Button */}
          <button className="flex items-center gap-2 bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-700 hover:to-indigo-700 text-white px-4 py-2.5 rounded-xl font-semibold text-sm transition-all shadow-lg shadow-violet-200 hover:shadow-violet-300 hover:scale-[1.02] active:scale-100">
            <Plus className="w-4 h-4" />
            <span>Nouveau Deal</span>
          </button>
        </div>
      </div>
    </header>
  );
}
