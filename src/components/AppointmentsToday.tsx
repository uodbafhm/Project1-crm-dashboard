import { useState } from "react";
import { useLang } from "../context/LangContext";
import { useData } from "../context/DataContext";

const statusColorMap: Record<string, string> = {
  confirmed: "bg-blue-50 text-blue-600 border-blue-200",
  "in-progress": "bg-emerald-50 text-emerald-600 border-emerald-200",
  waiting: "bg-amber-50 text-amber-600 border-amber-200",
  cancelled: "bg-rose-50 text-rose-500 border-rose-200",
};
const statusDotMap: Record<string, string> = {
  confirmed: "bg-blue-500",
  "in-progress": "bg-emerald-500 animate-pulse",
  waiting: "bg-amber-400",
  cancelled: "bg-rose-400",
};

const avatarColors = [
  "from-cyan-400 to-blue-500", "from-violet-400 to-purple-500",
  "from-emerald-400 to-teal-500", "from-amber-400 to-orange-500",
  "from-rose-400 to-pink-500", "from-indigo-400 to-blue-500",
];

interface Props {
  onView?: (id: number) => void;
  onEdit?: (id: number) => void;
}

export default function AppointmentsToday({ onView, onEdit }: Props) {
  const { t, isRTL } = useLang();
  const { appointments } = useData();
  const [filter, setFilter] = useState("all");

  const filtered = filter === "all" ? appointments : appointments.filter(a => a.status === filter);

  const getStatusLabel = (s: string) => {
    const key = s === "in-progress" ? "inProgress" : s;
    return t.appointmentsToday.statuses[key as keyof typeof t.appointmentsToday.statuses] || s;
  };

  const filters = [
    { key: "all", label: t.appointmentsToday.filters.all },
    { key: "confirmed", label: t.appointmentsToday.filters.confirmed },
    { key: "in-progress", label: t.appointmentsToday.filters.inProgress },
    { key: "waiting", label: t.appointmentsToday.filters.waiting },
    { key: "cancelled", label: t.appointmentsToday.filters.cancelled },
  ];

  return (
    <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
      {/* Header */}
      <div className={`flex items-center justify-between px-5 py-4 border-b border-slate-100 flex-wrap gap-3 ${isRTL ? "flex-row-reverse" : ""}`}>
        <div className={isRTL ? "text-right" : ""}>
          <h2 className="text-sm font-bold text-slate-800">{t.appointmentsToday.title}</h2>
          <p className="text-xs text-slate-400">{appointments.length} RDV</p>
        </div>
        <div className={`flex items-center gap-1 bg-slate-50 rounded-xl p-1 flex-wrap ${isRTL ? "flex-row-reverse" : ""}`}>
          {filters.map(f => (
            <button key={f.key} onClick={() => setFilter(f.key)}
              className={`text-xs px-3 py-1.5 rounded-lg font-semibold transition-all ${filter === f.key ? "bg-white shadow-sm text-cyan-600" : "text-slate-500 hover:text-slate-700"}`}>
              {f.label}
            </button>
          ))}
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full" dir={isRTL ? "rtl" : "ltr"}>
          <thead>
            <tr className="bg-slate-50/50">
              {[t.appointmentsToday.table.patient, t.appointmentsToday.table.time, t.modal.duration,
                t.appointmentsToday.table.treatment, t.appointmentsToday.table.doctor,
                t.appointmentsToday.table.room, t.appointmentsToday.table.status, t.appointmentsToday.table.actions].map(col => (
                <th key={col} className={`${isRTL ? "text-right" : "text-left"} text-[11px] font-semibold text-slate-400 uppercase tracking-wider px-4 py-3 whitespace-nowrap`}>
                  {col}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50">
            {filtered.length === 0 ? (
              <tr>
                <td colSpan={8} className="text-center py-12">
                  <div className="flex flex-col items-center gap-3 text-slate-400">
                    <div className="text-4xl">📭</div>
                    <p className="text-sm">{t.appointmentsToday.noResults}</p>
                  </div>
                </td>
              </tr>
            ) : (
              filtered.map((a, i) => {
                const dotClass = statusDotMap[a.status] || statusDotMap.confirmed;
                const badgeClass = statusColorMap[a.status] || statusColorMap.confirmed;
                return (
                  <tr key={a.id} className="hover:bg-slate-50/50 transition-colors group">
                    <td className="px-4 py-3.5">
                      <div className={`flex items-center gap-3 ${isRTL ? "flex-row-reverse" : ""}`}>
                        <div className={`w-9 h-9 rounded-full bg-gradient-to-br ${avatarColors[i % avatarColors.length]} flex items-center justify-center text-white text-xs font-bold flex-shrink-0`}>
                          {a.avatar}
                        </div>
                        <div className={isRTL ? "text-right" : ""}>
                          <p className="text-sm font-semibold text-slate-800 whitespace-nowrap">{a.patient}</p>
                          <p className="text-xs text-slate-400">{a.phone}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3.5 text-sm font-bold text-slate-700">{a.time}</td>
                    <td className="px-4 py-3.5 text-sm text-slate-500">{a.duration} min</td>
                    <td className="px-4 py-3.5">
                      <span className="text-xs font-semibold px-2 py-1 rounded-lg bg-cyan-50 text-cyan-700 whitespace-nowrap">
                        {t.treatmentNames[a.treatmentKey as keyof typeof t.treatmentNames] || a.treatmentKey}
                      </span>
                    </td>
                    <td className="px-4 py-3.5 text-sm text-slate-600 font-medium whitespace-nowrap">{a.doctor}</td>
                    <td className="px-4 py-3.5 text-sm text-slate-500">
                      {isRTL ? `${a.room} قاعة` : `Salle ${a.room}`}
                    </td>
                    <td className="px-4 py-3.5">
                      <div className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[11px] font-semibold border ${badgeClass}`}>
                        <div className={`w-1.5 h-1.5 rounded-full ${dotClass}`} />
                        {getStatusLabel(a.status)}
                      </div>
                    </td>
                    <td className="px-4 py-3.5">
                      <div className={`flex items-center gap-1.5 ${isRTL ? "flex-row-reverse" : ""}`}>
                        <button onClick={() => onView?.(a.id)}
                          className="w-7 h-7 rounded-lg bg-slate-50 text-slate-500 hover:bg-cyan-50 hover:text-cyan-600 flex items-center justify-center transition-colors" title={t.view}>
                          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                          </svg>
                        </button>
                        <button onClick={() => onEdit?.(a.id)}
                          className="w-7 h-7 rounded-lg bg-slate-50 text-slate-500 hover:bg-violet-50 hover:text-violet-600 flex items-center justify-center transition-colors" title={t.edit}>
                          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                          </svg>
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>

      {/* Footer */}
      <div className={`px-5 py-3 border-t border-slate-100 flex items-center justify-between ${isRTL ? "flex-row-reverse" : ""}`}>
        <p className="text-xs text-slate-400">{filtered.length} / {appointments.length} RDV</p>
        <div className={`flex items-center gap-3 ${isRTL ? "flex-row-reverse" : ""}`}>
          {[
            { color: "bg-blue-400", label: t.appointmentsToday.statuses.confirmed },
            { color: "bg-emerald-400", label: t.appointmentsToday.statuses.inProgress },
            { color: "bg-amber-400", label: t.appointmentsToday.statuses.waiting },
            { color: "bg-rose-400", label: t.appointmentsToday.statuses.cancelled },
          ].map(item => (
            <div key={item.label} className={`flex items-center gap-1 ${isRTL ? "flex-row-reverse" : ""}`}>
              <div className={`w-2 h-2 rounded-full ${item.color}`} />
              <span className="text-[10px] text-slate-400">{item.label}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
