import { useLang } from "../context/LangContext";
import { useData } from "../context/DataContext";

function Sparkline({ data, colorStart, colorEnd }: { data: number[]; colorStart: string; colorEnd: string }) {
  const min = Math.min(...data);
  const max = Math.max(...data);
  const range = max - min || 1;
  const w = 80;
  const h = 32;
  const points = data.map((v, i) => {
    const x = (i / (data.length - 1)) * w;
    const y = h - ((v - min) / range) * h * 0.85;
    return `${x},${y}`;
  }).join(" ");
  const id = `spark-${colorStart.replace(/[^a-z]/gi, "")}`;
  return (
    <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} className="overflow-visible">
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor={colorStart} />
          <stop offset="100%" stopColor={colorEnd} />
        </linearGradient>
      </defs>
      <polyline points={points} fill="none" stroke={`url(#${id})`} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      {data.map((v, i) => {
        const x = (i / (data.length - 1)) * w;
        const y = h - ((v - min) / range) * h * 0.85;
        return i === data.length - 1 ? (
          <circle key={i} cx={x} cy={y} r="3" fill={colorEnd} />
        ) : null;
      })}
    </svg>
  );
}

export default function DentalStats() {
  const { t, isRTL } = useLang();
  const { appointments, patients } = useData();

  const todayCount = appointments.length;
  const weekCount = appointments.length;
  const newPatientsCount = patients.filter(p => p.status === "New").length;
  const totalRevenue = patients.reduce((s, p) => s + p.totalSpent, 0);

  const stats = [
    {
      label: t.stats.patientsToday,
      sub: t.stats.patientsSub,
      value: todayCount,
      trend: "up",
      colors: { from: "#06b6d4", to: "#3b82f6" },
      gradient: "from-cyan-500 to-blue-500",
      bg: "from-cyan-50 to-blue-50",
      border: "border-cyan-100",
      sparkData: [14, 18, 16, 22, 20, todayCount > 0 ? todayCount : 24, todayCount > 0 ? todayCount : 24],
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
            d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
      ),
    },
    {
      label: t.stats.revenue,
      sub: t.stats.revenueSub,
      value: totalRevenue > 0 ? `${(totalRevenue / 1000).toFixed(0)}k` : "63k",
      suffix: " MAD",
      trend: "up",
      colors: { from: "#10b981", to: "#14b8a6" },
      gradient: "from-emerald-500 to-teal-500",
      bg: "from-emerald-50 to-teal-50",
      border: "border-emerald-100",
      sparkData: [45, 51, 47, 53, 49, 57, 63],
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
            d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
    },
    {
      label: t.stats.appointments,
      sub: t.stats.appointmentsSub,
      value: weekCount,
      trend: "neutral",
      colors: { from: "#8b5cf6", to: "#a855f7" },
      gradient: "from-violet-500 to-purple-500",
      bg: "from-violet-50 to-purple-50",
      border: "border-violet-100",
      sparkData: [38, 42, 39, 45, 47, 44, weekCount > 0 ? weekCount : 47],
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
            d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
        </svg>
      ),
    },
    {
      label: t.stats.newPatients,
      sub: t.stats.newPatientsSub,
      value: newPatientsCount > 0 ? newPatientsCount : 18,
      trend: "up",
      colors: { from: "#f59e0b", to: "#f97316" },
      gradient: "from-amber-500 to-orange-500",
      bg: "from-amber-50 to-orange-50",
      border: "border-amber-100",
      sparkData: [8, 11, 9, 13, 12, 15, newPatientsCount > 0 ? newPatientsCount : 18],
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
            d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z" />
        </svg>
      ),
    },
  ];

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
      {stats.map((s, i) => (
        <div key={i} className={`bg-gradient-to-br ${s.bg} rounded-2xl border ${s.border} p-5 relative overflow-hidden`}>
          {/* Icon */}
          <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${s.gradient} flex items-center justify-center text-white shadow-md mb-3 ${isRTL ? "mr-auto" : ""}`}>
            {s.icon}
          </div>

          {/* Value */}
          <div className={`${isRTL ? "text-right" : ""}`}>
            <div className={`flex items-baseline gap-1 ${isRTL ? "flex-row-reverse justify-end" : ""}`}>
              <p className="text-2xl font-bold text-slate-800">{s.value}</p>
              {"suffix" in s && <span className="text-xs font-semibold text-slate-500">{s.suffix}</span>}
            </div>
            <p className="text-xs font-semibold text-slate-600 mt-0.5">{s.label}</p>
            <div className={`flex items-center gap-1 mt-1 ${isRTL ? "flex-row-reverse" : ""}`}>
              {s.trend === "up" && <span className="text-emerald-500 text-[10px]">↑</span>}
              {s.trend === "down" && <span className="text-rose-500 text-[10px]">↓</span>}
              <p className="text-[10px] text-slate-400">{s.sub}</p>
            </div>
          </div>

          {/* Sparkline */}
          <div className={`absolute bottom-3 ${isRTL ? "left-3" : "right-3"} opacity-60`}>
            <Sparkline data={s.sparkData} colorStart={s.colors.from} colorEnd={s.colors.to} />
          </div>
        </div>
      ))}
    </div>
  );
}
