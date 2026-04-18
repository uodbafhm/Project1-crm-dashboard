import { useLang } from "../context/LangContext";

const activities = [
  { icon: "✅", textFr: "RDV confirmé — Fatima El Idrissi", textAr: "تأكيد موعد — فاطمة الإدريسي", textEn: "Appointment confirmed — Fatima El Idrissi", time: "09:05", color: "bg-emerald-100 text-emerald-600" },
  { icon: "💳", textFr: "Paiement reçu — 3 500 MAD", textAr: "تم استلام الدفع — 3,500 درهم", textEn: "Payment received — 3,500 MAD", time: "09:32", color: "bg-blue-100 text-blue-600" },
  { icon: "🆕", textFr: "Nouveau patient — Youssef Amrani", textAr: "مريض جديد — يوسف عمراني", textEn: "New patient — Youssef Amrani", time: "10:10", color: "bg-violet-100 text-violet-600" },
  { icon: "📋", textFr: "Traitement terminé — Nadia Tazi", textAr: "اكتمل العلاج — نادية الطازي", textEn: "Treatment completed — Nadia Tazi", time: "11:45", color: "bg-amber-100 text-amber-600" },
  { icon: "❌", textFr: "RDV annulé — Khalid Bennani", textAr: "تم إلغاء الموعد — خالد بناني", textEn: "Appointment cancelled — Khalid Bennani", time: "13:20", color: "bg-rose-100 text-rose-600" },
];

export default function DentalActivity() {
  const { lang, isRTL } = useLang();

  const getTitle = () => {
    if (lang === "ar") return "النشاط الأخير";
    if (lang === "en") return "Recent Activity";
    return "Activité Récente";
  };

  const getText = (a: typeof activities[0]) => {
    if (lang === "ar") return a.textAr;
    if (lang === "en") return a.textEn;
    return a.textFr;
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5">
      <div className={`flex items-center justify-between mb-4 ${isRTL ? "flex-row-reverse" : ""}`}>
        <h2 className="text-sm font-bold text-slate-800">{getTitle()}</h2>
        <span className="flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          <span className="text-[10px] font-semibold text-emerald-600">Live</span>
        </span>
      </div>
      <div className="space-y-3">
        {activities.map((a, i) => (
          <div key={i} className={`flex items-start gap-3 ${isRTL ? "flex-row-reverse" : ""}`}>
            <div className={`w-8 h-8 rounded-xl ${a.color} flex items-center justify-center text-sm flex-shrink-0`}>
              {a.icon}
            </div>
            <div className={`flex-1 min-w-0 ${isRTL ? "text-right" : ""}`}>
              <p className="text-xs font-medium text-slate-700 leading-snug">{getText(a)}</p>
              <p className="text-[10px] text-slate-400 mt-0.5">{a.time}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
