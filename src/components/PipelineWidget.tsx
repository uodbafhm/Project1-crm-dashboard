import { deals } from "../data/mockData";

const stages = ["Prospect", "Qualifié", "Proposition", "Négociation", "Gagné"];

const stageColors: Record<string, { bar: string; text: string; bg: string }> = {
  Prospect: { bar: "bg-slate-400", text: "text-slate-600", bg: "bg-slate-50" },
  Qualifié: { bar: "bg-blue-500", text: "text-blue-700", bg: "bg-blue-50" },
  Proposition: { bar: "bg-violet-500", text: "text-violet-700", bg: "bg-violet-50" },
  Négociation: { bar: "bg-amber-500", text: "text-amber-700", bg: "bg-amber-50" },
  Gagné: { bar: "bg-emerald-500", text: "text-emerald-700", bg: "bg-emerald-50" },
};

export default function PipelineWidget() {
  const stageData = stages.map((stage) => {
    const stageDeals = deals.filter((d) => d.stage === stage);
    const totalValue = stageDeals.reduce((acc, d) => acc + d.value, 0);
    return { stage, count: stageDeals.length, value: totalValue };
  });

  const maxValue = Math.max(...stageData.map((s) => s.value), 1);

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-100 hover:shadow-md transition-all">
      <div className="px-6 py-5 border-b border-slate-100">
        <h3 className="text-base font-bold text-slate-900">Pipeline Commercial</h3>
        <p className="text-sm text-slate-500 mt-0.5">Répartition par étape</p>
      </div>

      <div className="p-5 space-y-3">
        {stageData.map(({ stage, count, value }) => {
          const cfg = stageColors[stage];
          const pct = maxValue > 0 ? (value / maxValue) * 100 : 0;
          return (
            <div key={stage} className={`p-3 rounded-xl ${cfg.bg} hover:brightness-95 transition-all cursor-pointer`}>
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <div className={`w-2 h-2 rounded-full ${cfg.bar}`} />
                  <span className={`text-sm font-semibold ${cfg.text}`}>{stage}</span>
                  <span className="text-xs text-slate-400 bg-white/60 px-1.5 py-0.5 rounded-md font-medium">
                    {count} deal{count > 1 ? "s" : ""}
                  </span>
                </div>
                <span className="text-sm font-bold text-slate-700">
                  {value > 0 ? `${(value / 1000).toFixed(0)}k MAD` : "—"}
                </span>
              </div>
              <div className="w-full bg-white/60 rounded-full h-1.5">
                <div
                  className={`h-1.5 rounded-full ${cfg.bar} transition-all duration-700`}
                  style={{ width: `${pct}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
