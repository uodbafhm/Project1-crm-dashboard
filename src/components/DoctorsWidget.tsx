import { useLang } from "../context/LangContext";
import { useData } from "../context/DataContext";

const avatarColors = [
  "from-cyan-500 to-blue-600",
  "from-violet-500 to-purple-600",
  "from-emerald-500 to-teal-600",
  "from-amber-500 to-orange-600",
];

export default function DoctorsWidget() {
  const { t, isRTL, lang } = useLang();
  const { doctors } = useData();

  const getTitle = () => {
    if (lang === "ar") return "الفريق الطبي";
    if (lang === "en") return "Medical Team";
    return "Équipe Médicale";
  };

  const getSpecialty = (key: string) =>
    t.specialties[key as keyof typeof t.specialties] || key;

  return (
    <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5">
      <div className={`flex items-center justify-between mb-4 ${isRTL ? "flex-row-reverse" : ""}`}>
        <h2 className="text-sm font-bold text-slate-800">{getTitle()}</h2>
        <span className="text-xs text-slate-400">{doctors.length} {lang === "ar" ? "طبيب" : lang === "en" ? "doctors" : "médecins"}</span>
      </div>
      <div className="space-y-3">
        {doctors.slice(0, 4).map((doc, i) => (
          <div key={doc.id} className={`flex items-center gap-3 ${isRTL ? "flex-row-reverse" : ""}`}>
            <div className={`w-9 h-9 rounded-xl bg-gradient-to-br ${avatarColors[i % avatarColors.length]} flex items-center justify-center text-white text-xs font-bold flex-shrink-0`}>
              {doc.avatar}
            </div>
            <div className={`flex-1 min-w-0 ${isRTL ? "text-right" : ""}`}>
              <p className="text-xs font-semibold text-slate-800 truncate">{doc.name}</p>
              <p className="text-[10px] text-slate-400">{getSpecialty(doc.specialtyKey)}</p>
            </div>
            <div className={`flex items-center gap-1 flex-shrink-0 ${isRTL ? "flex-row-reverse" : ""}`}>
              <span className="text-yellow-400 text-xs">★</span>
              <span className="text-xs font-bold text-slate-700">{doc.rating.toFixed(1)}</span>
            </div>
          </div>
        ))}
        {doctors.length === 0 && (
          <p className="text-center text-sm text-slate-400 py-4">{t.doctorsPage.noDoctors}</p>
        )}
      </div>
    </div>
  );
}
