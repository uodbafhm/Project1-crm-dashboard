import { topClients } from "../data/mockData";
import { TrendingUp, TrendingDown, ChevronRight, Crown } from "lucide-react";

const statusConfig: Record<string, { bg: string; text: string }> = {
  Premium: { bg: "bg-violet-100", text: "text-violet-700" },
  Gold: { bg: "bg-amber-100", text: "text-amber-700" },
  Standard: { bg: "bg-slate-100", text: "text-slate-600" },
};

export default function TopClients() {
  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-100 hover:shadow-md transition-all">
      <div className="flex items-center justify-between px-6 py-5 border-b border-slate-100">
        <div>
          <h3 className="text-base font-bold text-slate-900">Top Clients</h3>
          <p className="text-sm text-slate-500 mt-0.5">Par chiffre d'affaires</p>
        </div>
        <button className="flex items-center gap-1.5 text-sm font-semibold text-violet-600 hover:text-violet-700 transition-colors">
          Voir tout <ChevronRight className="w-4 h-4" />
        </button>
      </div>

      <div className="p-4 space-y-2">
        {topClients.map((client, index) => {
          const status = statusConfig[client.status];
          return (
            <div
              key={client.id}
              className="flex items-center gap-3 p-3 rounded-xl hover:bg-slate-50 transition-all cursor-pointer group"
            >
              {/* Rank */}
              <div className={`w-5 text-center text-xs font-bold ${
                index === 0 ? "text-amber-500" : index === 1 ? "text-slate-400" : "text-slate-300"
              }`}>
                {index === 0 ? (
                  <Crown className="w-4 h-4 text-amber-500" />
                ) : (
                  `#${index + 1}`
                )}
              </div>

              {/* Avatar */}
              <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${client.avatarColor} flex items-center justify-center text-white text-xs font-bold shadow-sm group-hover:scale-105 transition-transform`}>
                {client.avatar}
              </div>

              {/* Info */}
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <p className="text-sm font-semibold text-slate-800 truncate group-hover:text-violet-700 transition-colors">
                    {client.name}
                  </p>
                  <span className={`text-xs px-2 py-0.5 rounded-md font-semibold ${status.bg} ${status.text} hidden sm:inline-flex`}>
                    {client.status}
                  </span>
                </div>
                <p className="text-xs text-slate-400">{client.industry} · {client.deals} deals</p>
              </div>

              {/* Revenue */}
              <div className="text-right">
                <p className="text-sm font-bold text-slate-800">
                  {(client.totalRevenue / 1000).toFixed(0)}k
                </p>
                <div className={`flex items-center gap-0.5 justify-end text-xs font-semibold ${
                  client.growth >= 0 ? "text-emerald-600" : "text-rose-500"
                }`}>
                  {client.growth >= 0 ? (
                    <TrendingUp className="w-3 h-3" />
                  ) : (
                    <TrendingDown className="w-3 h-3" />
                  )}
                  {Math.abs(client.growth)}%
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
