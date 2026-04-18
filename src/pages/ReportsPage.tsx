import { useState } from "react";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from "recharts";
import { useLang } from "../context/LangContext";
import { revenueData } from "../data/dentalData";

export default function ReportsPage() {
  const { t, isRTL } = useLang();
  const [period, setPeriod] = useState("monthly");

  const chartData = revenueData.map((d, i) => ({
    name: t.months[d.month] || t.months[i],
    revenue: d.revenue,
    target: d.target,
    patients: d.patients,
  }));

  const totalRevenue = revenueData.reduce((s, d) => s + d.revenue, 0);
  const totalPatients = revenueData.reduce((s, d) => s + d.patients, 0);
  const avgPerPatient = Math.round(totalRevenue / totalPatients);

  return (
    <div className="space-y-5">
      {/* Toolbar */}
      <div className={`flex items-center justify-between gap-4 flex-wrap ${isRTL ? "flex-row-reverse" : ""}`}>
        <div className={`flex items-center gap-1 bg-white border border-slate-200 rounded-xl p-1 ${isRTL ? "flex-row-reverse" : ""}`}>
          {[
            { key: "monthly", label: t.reportsPage.monthly },
            { key: "quarterly", label: t.reportsPage.quarterly },
            { key: "annual", label: t.reportsPage.annual },
          ].map((p) => (
            <button
              key={p.key}
              onClick={() => setPeriod(p.key)}
              className={`text-xs px-4 py-2 rounded-lg font-semibold transition-all ${
                period === p.key
                  ? "bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-sm"
                  : "text-slate-500 hover:text-slate-700"
              }`}
            >
              {p.label}
            </button>
          ))}
        </div>
        <div className={`flex items-center gap-2 ${isRTL ? "flex-row-reverse" : ""}`}>
          <button className="flex items-center gap-2 px-4 py-2 rounded-xl border border-slate-200 text-xs font-semibold text-slate-600 hover:bg-slate-50 transition-all">
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
            </svg>
            {t.reportsPage.exportPDF}
          </button>
          <button className="flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white text-xs font-semibold shadow-md transition-all active:scale-95">
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
            </svg>
            {t.reportsPage.exportCSV}
          </button>
        </div>
      </div>

      {/* KPI Row */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {[
          { label: t.reportsPage.totalPatients, value: totalPatients, icon: "👥", color: "from-cyan-500 to-blue-500" },
          { label: t.reportsPage.totalRevenue, value: `${(totalRevenue / 1000).toFixed(0)}k MAD`, icon: "💰", color: "from-emerald-500 to-teal-500" },
          { label: t.reportsPage.avgPerPatient, value: `${avgPerPatient.toLocaleString("fr-MA")} MAD`, icon: "📊", color: "from-violet-500 to-purple-500" },
          { label: t.reportsPage.satisfaction, value: "4.8 / 5", icon: "⭐", color: "from-amber-500 to-orange-500" },
        ].map((kpi, i) => (
          <div key={i} className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5">
            <div className="text-2xl mb-2">{kpi.icon}</div>
            <p className="text-xl font-bold text-slate-800">{kpi.value}</p>
            <p className="text-xs text-slate-400 font-medium mt-0.5">{kpi.label}</p>
          </div>
        ))}
      </div>

      {/* Revenue Chart */}
      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6">
        <div className={`flex items-center justify-between mb-5 ${isRTL ? "flex-row-reverse" : ""}`}>
          <div className={isRTL ? "text-right" : ""}>
            <h2 className="text-base font-bold text-slate-800">{t.revenueChart.title}</h2>
            <p className="text-xs text-slate-400 mt-0.5">{t.revenueChart.subtitle}</p>
          </div>
        </div>
        <ResponsiveContainer width="100%" height={220}>
          <AreaChart data={chartData} margin={{ top: 5, right: 5, bottom: 5, left: 0 }}>
            <defs>
              <linearGradient id="revGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#06b6d4" stopOpacity={0.25} />
                <stop offset="95%" stopColor="#06b6d4" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="tgtGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.15} />
                <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
            <XAxis dataKey="name" tick={{ fontSize: 11, fill: "#94a3b8" }} axisLine={false} tickLine={false} reversed={isRTL} />
            <YAxis tick={{ fontSize: 11, fill: "#94a3b8" }} axisLine={false} tickLine={false} tickFormatter={(v) => `${(v / 1000).toFixed(0)}k`} orientation={isRTL ? "right" : "left"} />
            <Tooltip formatter={(v) => [`${Number(v).toLocaleString("fr-MA")} MAD`]} contentStyle={{ borderRadius: "12px", border: "1px solid #e2e8f0", fontSize: "12px" }} />
            <Area type="monotone" dataKey="revenue" stroke="#06b6d4" strokeWidth={2.5} fill="url(#revGrad)" name={t.revenueChart.revenue} />
            <Area type="monotone" dataKey="target" stroke="#8b5cf6" strokeWidth={2} strokeDasharray="4 4" fill="url(#tgtGrad)" name={t.revenueChart.target} />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      {/* Patients bar chart */}
      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6">
        <div className={`mb-5 ${isRTL ? "text-right" : ""}`}>
          <h2 className="text-base font-bold text-slate-800">{t.reportsPage.totalPatients}</h2>
          <p className="text-xs text-slate-400 mt-0.5">{t.reportsPage.monthly}</p>
        </div>
        <ResponsiveContainer width="100%" height={180}>
          <BarChart data={chartData} margin={{ top: 5, right: 5, bottom: 5, left: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
            <XAxis dataKey="name" tick={{ fontSize: 11, fill: "#94a3b8" }} axisLine={false} tickLine={false} reversed={isRTL} />
            <YAxis tick={{ fontSize: 11, fill: "#94a3b8" }} axisLine={false} tickLine={false} orientation={isRTL ? "right" : "left"} />
            <Tooltip contentStyle={{ borderRadius: "12px", border: "1px solid #e2e8f0", fontSize: "12px" }} />
            <Bar dataKey="patients" fill="url(#barGrad)" radius={[6, 6, 0, 0]} name={t.reportsPage.totalPatients}>
              <defs>
                <linearGradient id="barGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#06b6d4" />
                  <stop offset="100%" stopColor="#3b82f6" />
                </linearGradient>
              </defs>
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
