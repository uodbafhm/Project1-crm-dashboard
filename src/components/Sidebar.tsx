import {
  LayoutDashboard,
  Users,
  Briefcase,
  BarChart3,
  CheckSquare,
  Mail,
  Settings,
  Search,
  Zap,
  LogOut,
  HelpCircle,
} from "lucide-react";

interface SidebarProps {
  activePage: string;
  setActivePage: (page: string) => void;
}

const navItems = [
  { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
  { id: "clients", label: "Clients", icon: Users, badge: 5 },
  { id: "deals", label: "Deals", icon: Briefcase, badge: 12 },
  { id: "analytics", label: "Analytics", icon: BarChart3 },
  { id: "tasks", label: "Tâches", icon: CheckSquare, badge: 3 },
  { id: "emails", label: "Emails", icon: Mail },
];

export default function Sidebar({ activePage, setActivePage }: SidebarProps) {
  return (
    <aside className="fixed left-0 top-0 h-screen w-64 bg-slate-900 flex flex-col z-40 shadow-2xl">
      {/* Logo */}
      <div className="flex items-center gap-3 px-6 py-5 border-b border-slate-700/60">
        <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-violet-500 to-indigo-600 flex items-center justify-center shadow-lg shadow-violet-500/30">
          <Zap className="w-5 h-5 text-white" />
        </div>
        <div>
          <span className="text-white font-bold text-lg tracking-tight">Nex</span>
          <span className="text-violet-400 font-bold text-lg tracking-tight">CRM</span>
        </div>
      </div>

      {/* Search */}
      <div className="px-4 py-4">
        <div className="flex items-center gap-2 bg-slate-800/70 rounded-xl px-3 py-2 border border-slate-700/50 group focus-within:border-violet-500/50 transition-all">
          <Search className="w-4 h-4 text-slate-500 group-focus-within:text-violet-400 transition-colors" />
          <input
            type="text"
            placeholder="Rechercher..."
            className="bg-transparent text-slate-300 text-sm outline-none placeholder-slate-600 w-full"
          />
          <span className="text-xs text-slate-600 bg-slate-700/50 px-1.5 py-0.5 rounded font-mono">⌘K</span>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 px-3 space-y-0.5 overflow-y-auto">
        <p className="text-xs font-semibold text-slate-500 uppercase tracking-widest px-3 mb-2">Menu principal</p>
        {navItems.map(({ id, label, icon: Icon, badge }) => {
          const isActive = activePage === id;
          return (
            <button
              key={id}
              onClick={() => setActivePage(id)}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-200 group text-left ${
                isActive
                  ? "bg-gradient-to-r from-violet-600/20 to-indigo-600/10 text-violet-300 border border-violet-500/20"
                  : "text-slate-400 hover:text-slate-200 hover:bg-slate-800/60"
              }`}
            >
              <div className={`p-1.5 rounded-lg transition-all ${isActive ? "bg-violet-500/20" : "group-hover:bg-slate-700/50"}`}>
                <Icon className={`w-4 h-4 ${isActive ? "text-violet-400" : ""}`} />
              </div>
              <span className="font-medium text-sm">{label}</span>
              {badge && (
                <span className={`ml-auto text-xs px-2 py-0.5 rounded-full font-semibold ${
                  isActive ? "bg-violet-500/30 text-violet-300" : "bg-slate-700 text-slate-400"
                }`}>
                  {badge}
                </span>
              )}
              {isActive && (
                <div className="absolute right-0 w-1 h-8 bg-violet-500 rounded-l-full" />
              )}
            </button>
          );
        })}

        <div className="pt-4">
          <p className="text-xs font-semibold text-slate-500 uppercase tracking-widest px-3 mb-2">Paramètres</p>
          {[
            { id: "settings", label: "Paramètres", icon: Settings },
            { id: "help", label: "Aide & Support", icon: HelpCircle },
          ].map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              onClick={() => setActivePage(id)}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-200 group text-left ${
                activePage === id
                  ? "bg-gradient-to-r from-violet-600/20 to-indigo-600/10 text-violet-300 border border-violet-500/20"
                  : "text-slate-400 hover:text-slate-200 hover:bg-slate-800/60"
              }`}
            >
              <div className="p-1.5 rounded-lg group-hover:bg-slate-700/50 transition-all">
                <Icon className="w-4 h-4" />
              </div>
              <span className="font-medium text-sm">{label}</span>
            </button>
          ))}
        </div>
      </nav>

      {/* User Profile */}
      <div className="p-4 border-t border-slate-700/60">
        <div className="flex items-center gap-3 p-2 rounded-xl hover:bg-slate-800/60 cursor-pointer group transition-all">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-violet-500 to-indigo-600 flex items-center justify-center text-white text-sm font-bold shadow-lg">
            MA
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-white text-sm font-semibold truncate">Mohammed A.</p>
            <p className="text-slate-500 text-xs truncate">Sales Manager</p>
          </div>
          <LogOut className="w-4 h-4 text-slate-600 group-hover:text-slate-400 transition-colors" />
        </div>
      </div>
    </aside>
  );
}
