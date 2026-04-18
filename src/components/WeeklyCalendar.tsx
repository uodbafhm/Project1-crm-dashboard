import { useState } from "react";
import { useLang } from "../context/LangContext";
import { useData } from "../context/DataContext";

const HOUR_LABELS = ["08:00","09:00","10:00","11:00","12:00","14:00","15:00","16:00","17:00"];

const SLOT_COLORS = [
  "bg-cyan-100 border-l-2 border-cyan-500 text-cyan-700",
  "bg-violet-100 border-l-2 border-violet-500 text-violet-700",
  "bg-emerald-100 border-l-2 border-emerald-500 text-emerald-700",
  "bg-amber-100 border-l-2 border-amber-500 text-amber-700",
  "bg-rose-100 border-l-2 border-rose-400 text-rose-600",
];

interface Props {
  onNewAppointment?: () => void;
}

export default function WeeklyCalendar({ onNewAppointment }: Props) {
  const { t, isRTL, lang } = useLang();
  const { appointments } = useData();
  const [weekOffset, setWeekOffset] = useState(0);

  const days = t.calendar.days;

  // Build current week dates
  const today = new Date();
  const monday = new Date(today);
  const day = today.getDay();
  const diff = day === 0 ? -6 : 1 - day;
  monday.setDate(today.getDate() + diff + weekOffset * 7);

  const weekDates = Array.from({ length: 6 }, (_, i) => {
    const d = new Date(monday);
    d.setDate(monday.getDate() + i);
    return d;
  });

  const todayIdx = weekDates.findIndex(d =>
    d.toDateString() === today.toDateString()
  );

  // Map appointments to day/hour
  const getApptForSlot = (_dayIdx: number, hourIdx: number) => {
    return appointments.find(a => {
      const [h] = a.time.split(":").map(Number);
      const slotH = parseInt(HOUR_LABELS[hourIdx]);
      const nextSlotH = hourIdx < HOUR_LABELS.length - 1 ? parseInt(HOUR_LABELS[hourIdx + 1]) : 24;
      return h >= slotH && h < nextSlotH;
    });
  };

  // Weekly occupancy
  const weeklyStats = weekDates.map(_d => {
    const count = appointments.length;
    const max = 8;
    return { booked: Math.min(count, max), slots: max };
  });

  return (
    <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5">
      {/* Header */}
      <div className={`flex items-center justify-between mb-5 ${isRTL ? "flex-row-reverse" : ""}`}>
        <div className={isRTL ? "text-right" : ""}>
          <h2 className="text-sm font-bold text-slate-800">{t.calendar.title}</h2>
          <p className="text-xs text-slate-400 mt-0.5">{t.calendar.subtitle}</p>
        </div>
        <div className={`flex items-center gap-2 ${isRTL ? "flex-row-reverse" : ""}`}>
          <button
            onClick={() => setWeekOffset(w => w - 1)}
            className="flex items-center gap-1.5 text-xs text-slate-500 px-3 py-1.5 rounded-lg border border-slate-200 hover:bg-slate-50 transition-colors"
          >
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            {t.calendar.prevWeek}
          </button>
          <button
            onClick={() => setWeekOffset(0)}
            className={`text-xs px-3 py-1.5 rounded-lg font-semibold transition-colors ${weekOffset === 0 ? "bg-cyan-50 text-cyan-600 border border-cyan-200" : "border border-slate-200 text-slate-500 hover:bg-slate-50"}`}
          >
            {lang === "ar" ? "هذا الأسبوع" : lang === "en" ? "This week" : "Cette semaine"}
          </button>
          <button
            onClick={() => setWeekOffset(w => w + 1)}
            className="flex items-center gap-1.5 text-xs text-slate-500 px-3 py-1.5 rounded-lg border border-slate-200 hover:bg-slate-50 transition-colors"
          >
            {t.calendar.nextWeek}
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      </div>

      {/* Day bars */}
      <div className="grid grid-cols-6 gap-2 mb-5">
        {weekDates.map((d, i) => {
          const isToday = d.toDateString() === today.toDateString();
          const stat = weeklyStats[i];
          return (
            <div key={i} className="text-center">
              <p className={`text-xs font-bold mb-1.5 ${isToday ? "text-cyan-600" : "text-slate-400"}`}>
                {days[i]}
              </p>
              <p className={`text-[10px] font-bold mb-1.5 ${isToday ? "text-cyan-500" : "text-slate-300"}`}>
                {d.getDate()}
              </p>
              <div className="h-1.5 bg-slate-100 rounded-full overflow-hidden mb-1">
                <div
                  className={`h-full rounded-full ${stat.booked === stat.slots ? "bg-rose-400" : isToday ? "bg-gradient-to-r from-cyan-500 to-blue-500" : "bg-slate-300"}`}
                  style={{ width: `${(stat.booked / stat.slots) * 100}%` }}
                />
              </div>
              <p className="text-[10px] text-slate-400">{stat.booked}/{stat.slots}</p>
            </div>
          );
        })}
      </div>

      {/* Mini grid */}
      <div className="overflow-x-auto">
        <div className="min-w-[520px]">
          {/* Day headers */}
          <div className="grid grid-cols-7 gap-1 mb-1.5">
            <div className="text-[10px] text-slate-300 py-1 text-center">—</div>
            {weekDates.map((d, i) => {
              const isToday = d.toDateString() === today.toDateString();
              return (
                <div key={i} className={`text-center text-[11px] font-bold py-1.5 rounded-lg ${isToday ? "bg-cyan-500 text-white" : todayIdx !== -1 && i === todayIdx ? "bg-cyan-500 text-white" : "text-slate-500"}`}>
                  {days[i]}
                  <span className="block text-[9px] font-normal opacity-70">{d.getDate()}</span>
                </div>
              );
            })}
          </div>

          {/* Time slots */}
          {HOUR_LABELS.map((h, hi) => (
            <div key={hi} className="grid grid-cols-7 gap-1 mb-1">
              <div className={`text-[10px] text-slate-400 ${isRTL ? "text-left pl-2" : "text-right pr-2"} py-2 leading-none flex items-center justify-end`}>
                {h}
              </div>
              {weekDates.map((_, di) => {
                const appt = getApptForSlot(di, hi);
                const isToday = weekDates[di].toDateString() === today.toDateString();
                return (
                  <div
                    key={di}
                    onClick={() => !appt && onNewAppointment?.()}
                    className={`rounded-lg py-2 px-1.5 min-h-[32px] text-[10px] font-semibold transition-all cursor-pointer ${
                      appt
                        ? `${SLOT_COLORS[di % SLOT_COLORS.length]} hover:opacity-80`
                        : isToday
                          ? "bg-cyan-50 hover:bg-cyan-100 text-transparent border border-cyan-100 border-dashed"
                          : "bg-slate-50 hover:bg-slate-100 text-transparent"
                    }`}
                    title={appt ? `${appt.patient} — ${appt.time}` : undefined}
                  >
                    {appt ? (
                      <span className="leading-tight block truncate">{appt.patient.split(" ")[0]}</span>
                    ) : (
                      <span className="opacity-0">·</span>
                    )}
                  </div>
                );
              })}
            </div>
          ))}
        </div>
      </div>

      {/* Legend */}
      <div className={`flex items-center gap-4 mt-4 pt-4 border-t border-slate-100 flex-wrap ${isRTL ? "flex-row-reverse" : ""}`}>
        {[
          { color: "bg-cyan-200", label: lang === "ar" ? "مؤكد" : lang === "en" ? "Confirmed" : "Confirmé" },
          { color: "bg-violet-200", label: lang === "ar" ? "جارٍ" : lang === "en" ? "In progress" : "En cours" },
          { color: "bg-amber-200", label: lang === "ar" ? "انتظار" : lang === "en" ? "Waiting" : "En attente" },
          { color: "bg-rose-200", label: lang === "ar" ? "ملغى" : lang === "en" ? "Cancelled" : "Annulé" },
        ].map(item => (
          <div key={item.label} className={`flex items-center gap-1.5 ${isRTL ? "flex-row-reverse" : ""}`}>
            <div className={`w-3 h-3 rounded-sm ${item.color}`} />
            <span className="text-[10px] text-slate-500">{item.label}</span>
          </div>
        ))}
        <button onClick={onNewAppointment} className={`${isRTL ? "mr-auto" : "ml-auto"} text-xs font-semibold text-cyan-600 hover:text-cyan-700 transition-colors`}>
          + {lang === "ar" ? "موعد جديد" : lang === "en" ? "New appointment" : "Nouveau RDV"}
        </button>
      </div>
    </div>
  );
}
