import { useLang } from "../context/LangContext";
import { treatmentsData } from "../data/dentalData";

const treatmentIcons: Record<string, string> = {
  detartrage: "🦷",
  blanchiment: "✨",
  implants: "🔩",
  orthodontie: "😁",
  extraction: "💉",
  devitalisation: "🩺",
};

const durations: Record<string, number> = {
  detartrage: 45,
  blanchiment: 60,
  implants: 120,
  orthodontie: 60,
  extraction: 30,
  devitalisation: 90,
};

const prices: Record<string, string> = {
  detartrage: "300 - 600 MAD",
  blanchiment: "1 500 - 3 000 MAD",
  implants: "8 000 - 15 000 MAD",
  orthodontie: "5 000 - 12 000 MAD",
  extraction: "300 - 800 MAD",
  devitalisation: "800 - 2 000 MAD",
};

export default function TreatmentsPage() {
  const { t, isRTL } = useLang();

  const total = treatmentsData.reduce((s, d) => s + d.value, 0);

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {treatmentsData.map((treatment) => {
          const name = t.treatmentNames[treatment.nameKey as keyof typeof t.treatmentNames] || treatment.nameKey;
          const icon = treatmentIcons[treatment.nameKey] || "🦷";
          const duration = durations[treatment.nameKey] || 30;
          const price = prices[treatment.nameKey] || "";
          const pct = Math.round((treatment.value / total) * 100);

          return (
            <div key={treatment.nameKey} className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5 hover:shadow-md transition-shadow">
              <div className={`flex items-start gap-4 mb-4 ${isRTL ? "flex-row-reverse" : ""}`}>
                <div
                  className="w-12 h-12 rounded-2xl flex items-center justify-center text-2xl flex-shrink-0"
                  style={{ backgroundColor: `${treatment.color}20` }}
                >
                  {icon}
                </div>
                <div className={`flex-1 ${isRTL ? "text-right" : ""}`}>
                  <h3 className="text-sm font-bold text-slate-800">{name}</h3>
                  <p className="text-xs text-slate-400 mt-0.5">{duration} min</p>
                </div>
                <div className="flex-shrink-0 text-right">
                  <span
                    className="text-lg font-bold"
                    style={{ color: treatment.color }}
                  >
                    {pct}%
                  </span>
                </div>
              </div>

              {/* Progress bar */}
              <div className="h-1.5 bg-slate-100 rounded-full overflow-hidden mb-3">
                <div
                  className="h-full rounded-full transition-all duration-700"
                  style={{ width: `${pct}%`, backgroundColor: treatment.color }}
                />
              </div>

              <div className={`flex items-center justify-between text-xs ${isRTL ? "flex-row-reverse" : ""}`}>
                <span className="text-slate-500 font-medium">{treatment.value} {t.treatmentsChart.treatments}</span>
                <span className="font-semibold text-slate-700">{price}</span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Summary table */}
      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
        <div className={`px-6 py-4 border-b border-slate-100 ${isRTL ? "text-right" : ""}`}>
          <h2 className="text-base font-bold text-slate-800">{t.treatmentsChart.title}</h2>
          <p className="text-xs text-slate-400 mt-0.5">{t.treatmentsChart.subtitle} · {total} {t.treatmentsChart.total}</p>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full" dir={isRTL ? "rtl" : "ltr"}>
            <thead>
              <tr className="bg-slate-50 border-b border-slate-100">
                {[t.treatmentsChart.title, t.treatmentsChart.total, "%", "min", "MAD"].map((col) => (
                  <th key={col} className={`${isRTL ? "text-right" : "text-left"} text-[11px] font-semibold text-slate-400 uppercase tracking-wider px-5 py-3`}>{col}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {treatmentsData.map((tr) => {
                const name = t.treatmentNames[tr.nameKey as keyof typeof t.treatmentNames] || tr.nameKey;
                const pct = Math.round((tr.value / total) * 100);
                return (
                  <tr key={tr.nameKey} className="hover:bg-slate-50/50 transition-colors">
                    <td className="px-5 py-3.5">
                      <div className={`flex items-center gap-3 ${isRTL ? "flex-row-reverse" : ""}`}>
                        <span className="w-3 h-3 rounded-full flex-shrink-0" style={{ backgroundColor: tr.color }} />
                        <span className="text-sm font-semibold text-slate-700">{name}</span>
                      </div>
                    </td>
                    <td className="px-5 py-3.5 text-sm font-bold text-slate-800">{tr.value}</td>
                    <td className="px-5 py-3.5">
                      <div className={`flex items-center gap-2 ${isRTL ? "flex-row-reverse" : ""}`}>
                        <div className="flex-1 h-1.5 bg-slate-100 rounded-full overflow-hidden" style={{ maxWidth: "80px" }}>
                          <div className="h-full rounded-full" style={{ width: `${pct}%`, backgroundColor: tr.color }} />
                        </div>
                        <span className="text-xs font-bold text-slate-600">{pct}%</span>
                      </div>
                    </td>
                    <td className="px-5 py-3.5 text-sm text-slate-500">{durations[tr.nameKey]} min</td>
                    <td className="px-5 py-3.5 text-sm font-medium text-slate-700">{prices[tr.nameKey]}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
