import { deals } from "../data/mockData";
import { MoreHorizontal, ChevronRight, ArrowUpDown } from "lucide-react";

const stageConfig: Record<string, { bg: string; text: string; dot: string }> = {
  Prospect: { bg: "bg-slate-100", text: "text-slate-600", dot: "bg-slate-400" },
  Qualifié: { bg: "bg-emerald-50", text: "text-emerald-700", dot: "bg-emerald-500" },
  Proposition: { bg: "bg-blue-50", text: "text-blue-700", dot: "bg-blue-500" },
  Négociation: { bg: "bg-amber-50", text: "text-amber-700", dot: "bg-amber-500" },
  Gagné: { bg: "bg-emerald-100", text: "text-emerald-800", dot: "bg-emerald-600" },
  Perdu: { bg: "bg-rose-50", text: "text-rose-700", dot: "bg-rose-500" },
};

export default function DealsTable() {
  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-100 hover:shadow-md transition-all overflow-hidden">
      <div className="flex items-center justify-between px-6 py-5 border-b border-slate-100">
        <div>
          <h3 className="text-base font-bold text-slate-900">Deals Récents</h3>
          <p className="text-sm text-slate-500 mt-0.5">{deals.length} opportunités actives</p>
        </div>
        <button className="flex items-center gap-1.5 text-sm font-semibold text-violet-600 hover:text-violet-700 transition-colors">
          Voir tout <ChevronRight className="w-4 h-4" />
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="bg-slate-50/70">
              {["Entreprise", "Valeur", "Étape", "Probabilité", "Clôture", ""].map((h) => (
                <th key={h} className="px-5 py-3 text-left text-xs font-semibold text-slate-400 uppercase tracking-wider">
                  <div className="flex items-center gap-1">
                    {h}
                    {h && h !== "" && <ArrowUpDown className="w-3 h-3 opacity-50" />}
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50">
            {deals.map((deal) => {
              const stage = stageConfig[deal.stage] || stageConfig.Prospect;
              return (
                <tr key={deal.id} className="hover:bg-slate-50/50 transition-colors group cursor-pointer">
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-3">
                      <div className={`w-9 h-9 rounded-xl bg-gradient-to-br ${deal.avatarColor} flex items-center justify-center text-white text-xs font-bold shadow-sm`}>
                        {deal.avatar}
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-slate-800 group-hover:text-violet-700 transition-colors">{deal.company}</p>
                        <p className="text-xs text-slate-400">{deal.contact}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-5 py-4">
                    <span className="text-sm font-bold text-slate-800">
                      {deal.value.toLocaleString()} MAD
                    </span>
                  </td>
                  <td className="px-5 py-4">
                    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-semibold ${stage.bg} ${stage.text}`}>
                      <span className={`w-1.5 h-1.5 rounded-full ${stage.dot}`} />
                      {deal.stage}
                    </span>
                  </td>
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-2">
                      <div className="flex-1 max-w-20 bg-slate-100 rounded-full h-1.5">
                        <div
                          className={`h-1.5 rounded-full transition-all ${
                            deal.probability >= 75
                              ? "bg-emerald-500"
                              : deal.probability >= 50
                              ? "bg-amber-500"
                              : "bg-rose-400"
                          }`}
                          style={{ width: `${deal.probability}%` }}
                        />
                      </div>
                      <span className="text-xs font-semibold text-slate-600">{deal.probability}%</span>
                    </div>
                  </td>
                  <td className="px-5 py-4">
                    <span className="text-sm text-slate-500">{deal.closeDate}</span>
                  </td>
                  <td className="px-5 py-4">
                    <button className="w-8 h-8 rounded-lg flex items-center justify-center text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-all opacity-0 group-hover:opacity-100">
                      <MoreHorizontal className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
