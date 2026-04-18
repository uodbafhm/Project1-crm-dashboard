import { useLang } from "../context/LangContext";
import { useData } from "../context/DataContext";

const avatarColors = [
  "from-amber-400 to-orange-500",
  "from-cyan-400 to-blue-500",
  "from-violet-400 to-purple-500",
  "from-emerald-400 to-teal-500",
  "from-rose-400 to-pink-500",
];

const statusBadge: Record<string, string> = {
  VIP: "bg-amber-50 text-amber-600 border border-amber-200",
  Regular: "bg-blue-50 text-blue-600 border border-blue-200",
  New: "bg-emerald-50 text-emerald-600 border border-emerald-200",
};

export default function TopPatients() {
  const { isRTL, lang } = useLang();
  const { patients } = useData();

  const title = lang === "ar" ? "أفضل المرضى" : lang === "en" ? "Top Patients" : "Top Patients";

  const sorted = [...patients]
    .sort((a, b) => b.totalSpent - a.totalSpent)
    .slice(0, 5);

  return (
    <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5">
      <div className={`flex items-center justify-between mb-4 ${isRTL ? "flex-row-reverse" : ""}`}>
        <h2 className="text-sm font-bold text-slate-800">{title}</h2>
        <span className="text-[10px] font-semibold text-slate-400 uppercase tracking-wide">
          {lang === "ar" ? "حسب الإنفاق" : lang === "en" ? "By spending" : "Par dépenses"}
        </span>
      </div>
      <div className="space-y-2.5">
        {sorted.map((p, i) => (
          <div key={p.id} className={`flex items-center gap-3 ${isRTL ? "flex-row-reverse" : ""}`}>
            <div className="relative flex-shrink-0">
              <div className={`w-9 h-9 rounded-full bg-gradient-to-br ${avatarColors[i % avatarColors.length]} flex items-center justify-center text-white text-xs font-bold`}>
                {p.avatar}
              </div>
              {i === 0 && (
                <span className="absolute -top-1 -right-1 text-[10px]">👑</span>
              )}
            </div>
            <div className={`flex-1 min-w-0 ${isRTL ? "text-right" : ""}`}>
              <p className="text-xs font-semibold text-slate-800 truncate">{p.name}</p>
              <p className="text-[10px] text-slate-400">{p.visits} {lang === "ar" ? "زيارة" : lang === "en" ? "visits" : "visites"}</p>
            </div>
            <div className={`flex flex-col items-end gap-1 flex-shrink-0 ${isRTL ? "items-start" : ""}`}>
              <span className="text-xs font-bold text-slate-800">{p.totalSpent.toLocaleString("fr-MA")}</span>
              <span className={`text-[9px] font-bold px-1.5 py-0.5 rounded-md ${statusBadge[p.status]}`}>{p.status}</span>
            </div>
          </div>
        ))}
        {sorted.length === 0 && (
          <p className="text-center text-sm text-slate-400 py-4">
            {lang === "ar" ? "لا يوجد مرضى" : lang === "en" ? "No patients" : "Aucun patient"}
          </p>
        )}
      </div>
    </div>
  );
}
