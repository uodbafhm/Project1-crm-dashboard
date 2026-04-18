import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";
import { useLang } from "../context/LangContext";

const revenueRaw = [42000, 38500, 51000, 47200, 53800, 49600, 44300, 39800, 57200, 61400, 58900, 63100];
const targetRaw = [40000, 40000, 45000, 45000, 48000, 48000, 48000, 48000, 52000, 52000, 55000, 55000];

const CustomTooltip = ({ active, payload, label, currency }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-white border border-slate-200 rounded-xl shadow-lg p-3 text-xs">
        <p className="font-bold text-slate-700 mb-2">{label}</p>
        {payload.map((p: any, i: number) => (
          <div key={i} className="flex items-center gap-2 mb-1">
            <span className="w-2 h-2 rounded-full" style={{ background: p.color }}></span>
            <span className="text-slate-500">{p.name}:</span>
            <span className="font-semibold text-slate-800">
              {p.value.toLocaleString("fr-MA")} {currency}
            </span>
          </div>
        ))}
      </div>
    );
  }
  return null;
};

export default function RevenueChartDental() {
  const { t, isRTL } = useLang();

  const data = revenueRaw.map((rev, i) => ({
    month: t.months[i],
    revenue: rev,
    target: targetRaw[i],
  }));

  return (
    <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6">
      <div className={`flex items-center justify-between mb-6 ${isRTL ? "flex-row-reverse" : ""}`}>
        <div className={isRTL ? "text-right" : "text-left"}>
          <h2 className="text-base font-bold text-slate-800">{t.revenueChart.title}</h2>
          <p className="text-xs text-slate-400 mt-0.5">{t.revenueChart.subtitle}</p>
        </div>
        <div className={`flex items-center gap-2 ${isRTL ? "flex-row-reverse" : ""}`}>
          <span className="text-2xl font-bold text-slate-800">608 k</span>
          <span className="text-xs font-semibold text-emerald-600 bg-emerald-50 px-2 py-1 rounded-lg">↑ 12.4%</span>
        </div>
      </div>

      <ResponsiveContainer width="100%" height={220}>
        <AreaChart
          data={data}
          margin={{ top: 5, right: 5, left: isRTL ? 5 : -20, bottom: 0 }}
        >
          <defs>
            <linearGradient id="gradRevenue" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#06b6d4" stopOpacity={0.25} />
              <stop offset="95%" stopColor="#06b6d4" stopOpacity={0} />
            </linearGradient>
            <linearGradient id="gradTarget" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.15} />
              <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
          <XAxis dataKey="month" tick={{ fontSize: 11, fill: "#94a3b8" }} axisLine={false} tickLine={false} reversed={isRTL} />
          <YAxis tick={{ fontSize: 11, fill: "#94a3b8" }} axisLine={false} tickLine={false}
            tickFormatter={(v) => `${v / 1000}k`} orientation={isRTL ? "right" : "left"} />
          <Tooltip content={<CustomTooltip currency={t.revenueChart.currency} />} />
          <Legend
            iconType="circle"
            iconSize={8}
            formatter={(value) => (
              <span className="text-xs text-slate-500 font-medium">{value}</span>
            )}
          />
          <Area type="monotone" dataKey="target" name={t.revenueChart.target}
            stroke="#8b5cf6" strokeWidth={2} strokeDasharray="5 3" fill="url(#gradTarget)" />
          <Area type="monotone" dataKey="revenue" name={t.revenueChart.revenue}
            stroke="#06b6d4" strokeWidth={2.5} fill="url(#gradRevenue)" />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
