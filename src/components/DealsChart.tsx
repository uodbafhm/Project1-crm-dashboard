import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { dealsData } from "../data/mockData";

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-slate-900 rounded-xl px-4 py-3 shadow-2xl border border-slate-700">
        <p className="text-slate-400 text-xs font-medium mb-2">{label}</p>
        {payload.map((p: any) => (
          <div key={p.dataKey} className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full" style={{ backgroundColor: p.fill }} />
            <span className="text-white text-sm font-semibold">
              {p.name}: {p.value}
            </span>
          </div>
        ))}
      </div>
    );
  }
  return null;
};

export default function DealsChart() {
  const totalClosed = dealsData.reduce((a, d) => a + d.closed, 0);
  const totalLost = dealsData.reduce((a, d) => a + d.lost, 0);
  const rate = ((totalClosed / (totalClosed + totalLost)) * 100).toFixed(0);

  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 hover:shadow-md transition-all">
      <div className="flex items-start justify-between mb-6">
        <div>
          <h3 className="text-base font-bold text-slate-900">Performance Deals</h3>
          <p className="text-slate-500 text-sm mt-0.5">Deals gagnés vs perdus</p>
        </div>
        <div className="text-right">
          <p className="text-2xl font-bold text-slate-900">{rate}%</p>
          <p className="text-xs text-slate-400">taux de succès</p>
        </div>
      </div>

      <div className="flex items-center gap-4 mb-4">
        <div className="flex items-center gap-1.5">
          <div className="w-3 h-3 rounded-full bg-emerald-500" />
          <span className="text-xs text-slate-500 font-medium">Gagnés</span>
        </div>
        <div className="flex items-center gap-1.5">
          <div className="w-3 h-3 rounded-full bg-rose-400" />
          <span className="text-xs text-slate-500 font-medium">Perdus</span>
        </div>
      </div>

      <ResponsiveContainer width="100%" height={240}>
        <BarChart data={dealsData} margin={{ top: 5, right: 5, left: -20, bottom: 0 }} barGap={3}>
          <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
          <XAxis
            dataKey="month"
            tick={{ fill: "#94a3b8", fontSize: 11 }}
            axisLine={false}
            tickLine={false}
          />
          <YAxis
            tick={{ fill: "#94a3b8", fontSize: 11 }}
            axisLine={false}
            tickLine={false}
          />
          <Tooltip content={<CustomTooltip />} cursor={{ fill: "#f8fafc" }} />
          <Bar dataKey="closed" name="Gagnés" fill="#10b981" radius={[5, 5, 0, 0]} maxBarSize={22} />
          <Bar dataKey="lost" name="Perdus" fill="#fb7185" radius={[5, 5, 0, 0]} maxBarSize={22} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
