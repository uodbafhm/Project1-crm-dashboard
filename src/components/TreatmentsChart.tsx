import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from "recharts";
import { useLang } from "../context/LangContext";

const treatmentsRaw = [
  { key: "detartrage", value: 38, color: "#06b6d4" },
  { key: "blanchiment", value: 22, color: "#8b5cf6" },
  { key: "implants", value: 15, color: "#f59e0b" },
  { key: "orthodontie", value: 12, color: "#10b981" },
  { key: "extraction", value: 8, color: "#ef4444" },
  { key: "devitalisation", value: 5, color: "#94a3b8" },
];

export default function TreatmentsChart() {
  const { t, isRTL } = useLang();

  const data = treatmentsRaw.map((item) => ({
    ...item,
    name: t.treatmentNames[item.key as keyof typeof t.treatmentNames] || item.key,
  }));

  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white border border-slate-200 rounded-xl shadow-lg p-3 text-xs">
          <p className="font-bold text-slate-700">{payload[0].name}</p>
          <p className="text-slate-500 mt-1">{payload[0].value}%</p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6">
      <div className={`mb-4 ${isRTL ? "text-right" : "text-left"}`}>
        <h2 className="text-base font-bold text-slate-800">{t.treatmentsChart.title}</h2>
        <p className="text-xs text-slate-400 mt-0.5">
          {t.treatmentsChart.subtitle} — {t.treatmentsChart.total}: 247 {t.treatmentsChart.treatments}
        </p>
      </div>

      <div className={`flex items-center gap-4 ${isRTL ? "flex-row-reverse" : ""}`}>
        <div className="flex-shrink-0">
          <ResponsiveContainer width={140} height={140}>
            <PieChart>
              <Pie
                data={data}
                cx="50%"
                cy="50%"
                innerRadius={42}
                outerRadius={65}
                paddingAngle={3}
                dataKey="value"
              >
                {data.map((entry, index) => (
                  <Cell key={index} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip content={<CustomTooltip />} />
            </PieChart>
          </ResponsiveContainer>
        </div>

        <div className="flex-1 space-y-2">
          {data.map((item, i) => (
            <div key={i} className={`flex items-center gap-2 ${isRTL ? "flex-row-reverse" : ""}`}>
              <span className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ background: item.color }}></span>
              <span className={`text-xs text-slate-600 flex-1 ${isRTL ? "text-right" : "text-left"}`}>{item.name}</span>
              <div className={`flex items-center gap-2 ${isRTL ? "flex-row-reverse" : ""}`}>
                <div className="w-16 h-1.5 bg-slate-100 rounded-full overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all"
                    style={{ width: `${item.value}%`, background: item.color }}
                  ></div>
                </div>
                <span className="text-xs font-semibold text-slate-700 w-8 text-right">{item.value}%</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
