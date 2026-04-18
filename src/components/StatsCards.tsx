import { TrendingUp, TrendingDown, Users, Briefcase, DollarSign, CheckSquare } from "lucide-react";

const stats = [
  {
    label: "Revenu Total",
    value: "844 000 MAD",
    change: "+18.2%",
    positive: true,
    icon: DollarSign,
    iconBg: "from-violet-500 to-indigo-600",
    shadowColor: "shadow-violet-200",
    sub: "vs mois dernier",
    sparkline: [40, 55, 48, 62, 55, 72, 68, 79, 85, 91, 88, 102],
    color: "#8b5cf6",
  },
  {
    label: "Clients Actifs",
    value: "247",
    change: "+12",
    positive: true,
    icon: Users,
    iconBg: "from-blue-500 to-cyan-600",
    shadowColor: "shadow-blue-200",
    sub: "nouveaux ce mois",
    sparkline: [20, 25, 22, 28, 24, 31, 29, 33, 30, 36, 34, 38],
    color: "#3b82f6",
  },
  {
    label: "Deals Actifs",
    value: "68",
    change: "+5",
    positive: true,
    icon: Briefcase,
    iconBg: "from-emerald-500 to-teal-600",
    shadowColor: "shadow-emerald-200",
    sub: "en cours de traitement",
    sparkline: [10, 14, 12, 18, 15, 22, 20, 26, 23, 28, 25, 30],
    color: "#10b981",
  },
  {
    label: "Taux Conversion",
    value: "73.4%",
    change: "-2.1%",
    positive: false,
    icon: CheckSquare,
    iconBg: "from-rose-500 to-pink-600",
    shadowColor: "shadow-rose-200",
    sub: "deals gagnés / total",
    sparkline: [78, 75, 80, 73, 77, 74, 76, 72, 75, 71, 74, 73],
    color: "#f43f5e",
  },
];

function MiniSparkline({ data, color }: { data: number[]; color: string }) {
  const max = Math.max(...data);
  const min = Math.min(...data);
  const range = max - min || 1;
  const width = 80;
  const height = 32;
  const points = data.map((v, i) => {
    const x = (i / (data.length - 1)) * width;
    const y = height - ((v - min) / range) * height;
    return `${x},${y}`;
  });
  const pathD = `M ${points.join(" L ")}`;

  return (
    <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} className="overflow-visible">
      <defs>
        <linearGradient id={`grad-${color.replace("#", "")}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity="0.3" />
          <stop offset="100%" stopColor={color} stopOpacity="0" />
        </linearGradient>
      </defs>
      <path
        d={`${pathD} L ${width},${height} L 0,${height} Z`}
        fill={`url(#grad-${color.replace("#", "")})`}
      />
      <path d={pathD} fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function StatsCards() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
      {stats.map((stat) => {
        const Icon = stat.icon;
        return (
          <div
            key={stat.label}
            className="bg-white rounded-2xl p-5 shadow-sm border border-slate-100 hover:shadow-md hover:border-slate-200 transition-all duration-300 group cursor-pointer"
          >
            <div className="flex items-start justify-between mb-4">
              <div className={`w-11 h-11 rounded-xl bg-gradient-to-br ${stat.iconBg} flex items-center justify-center shadow-lg ${stat.shadowColor} group-hover:scale-110 transition-transform`}>
                <Icon className="w-5 h-5 text-white" />
              </div>
              <div className={`flex items-center gap-1 text-xs font-semibold px-2 py-1 rounded-lg ${
                stat.positive
                  ? "bg-emerald-50 text-emerald-600"
                  : "bg-rose-50 text-rose-600"
              }`}>
                {stat.positive ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                {stat.change}
              </div>
            </div>

            <div className="flex items-end justify-between">
              <div>
                <p className="text-sm font-medium text-slate-500 mb-1">{stat.label}</p>
                <p className="text-2xl font-bold text-slate-900 tracking-tight">{stat.value}</p>
                <p className="text-xs text-slate-400 mt-1">{stat.sub}</p>
              </div>
              <div className="opacity-70 group-hover:opacity-100 transition-opacity">
                <MiniSparkline data={stat.sparkline} color={stat.color} />
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
