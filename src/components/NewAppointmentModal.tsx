import { useState } from "react";
import { useLang } from "../context/LangContext";
import { useData } from "../context/DataContext";

export interface NewApptData {
  patient: string;
  phone: string;
  time: string;
  duration: number;
  treatmentKey: string;
  doctor: string;
  room: string;
  date: string;
}

interface Props {
  isOpen: boolean;
  onClose: () => void;
}

const TREATMENTS = ["detartrage", "blanchiment", "implants", "orthodontie", "extraction", "devitalisation"];
const DOCTORS = ["Dr. Benali", "Dr. Chakir", "Dr. Radi"];

export default function NewAppointmentModal({ isOpen, onClose }: Props) {
  const { t, isRTL } = useLang();
  const { addAppointment } = useData();
  const today = new Date().toISOString().split("T")[0];

  const [form, setForm] = useState<NewApptData>({
    patient: "", phone: "", time: "09:00", duration: 30,
    treatmentKey: "detartrage", doctor: "Dr. Benali", room: "1", date: today,
  });
  const [saved, setSaved] = useState(false);

  if (!isOpen) return null;

  const set = (k: keyof NewApptData, v: string | number) =>
    setForm(prev => ({ ...prev, [k]: v }));

  const handleSave = () => {
    if (!form.patient.trim()) return;
    const avatar = form.patient.split(" ").map(w => w[0]).join("").slice(0, 2).toUpperCase();
    addAppointment({
      patient: form.patient, time: form.time, duration: form.duration,
      treatmentKey: form.treatmentKey, doctor: form.doctor,
      status: "confirmed", avatar, room: form.room, phone: form.phone,
    });
    setSaved(true);
    setTimeout(() => { setSaved(false); onClose(); setForm({ patient: "", phone: "", time: "09:00", duration: 30, treatmentKey: "detartrage", doctor: "Dr. Benali", room: "1", date: today }); }, 1200);
  };

  const labelClass = `block text-xs font-semibold text-slate-500 mb-1 ${isRTL ? "text-right" : ""}`;
  const inputClass = `w-full h-10 px-3 border border-slate-200 rounded-xl text-sm text-slate-700 outline-none focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20 transition-all bg-white ${isRTL ? "text-right" : ""}`;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={onClose} />
      <div className={`relative bg-white rounded-2xl shadow-2xl w-full max-w-lg animate-modal overflow-hidden ${isRTL ? "text-right" : ""}`}>
        {/* Header */}
        <div className="bg-gradient-to-r from-cyan-500 to-blue-600 px-6 py-4 flex items-center justify-between">
          <div className={`flex items-center gap-3 ${isRTL ? "flex-row-reverse" : ""}`}>
            <div className="w-9 h-9 rounded-xl bg-white/20 flex items-center justify-center">
              <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
            </div>
            <h2 className="text-white font-bold text-base">{t.newAppointment}</h2>
          </div>
          <button onClick={onClose} className="w-8 h-8 rounded-lg bg-white/20 flex items-center justify-center text-white hover:bg-white/30 transition-all">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Body */}
        <div className="p-6 space-y-4 max-h-[70vh] overflow-y-auto">
          {saved && (
            <div className="bg-emerald-50 border border-emerald-200 rounded-xl px-4 py-3 text-sm font-semibold text-emerald-700 text-center">
              ✅ {t.save} — OK!
            </div>
          )}
          <div className="grid grid-cols-2 gap-4">
            <div className="col-span-2">
              <label className={labelClass}>{t.modal.patientName} *</label>
              <input className={inputClass} value={form.patient} onChange={e => set("patient", e.target.value)} placeholder="Fatima Zahra El Idrissi" />
            </div>
            <div>
              <label className={labelClass}>{t.modal.phone}</label>
              <input className={inputClass} value={form.phone} onChange={e => set("phone", e.target.value)} placeholder="+212 6 XX XX XX XX" />
            </div>
            <div>
              <label className={labelClass}>{t.modal.room}</label>
              <select className={inputClass} value={form.room} onChange={e => set("room", e.target.value)}>
                {["1", "2", "3"].map(r => <option key={r} value={r}>Salle {r}</option>)}
              </select>
            </div>
            <div>
              <label className={labelClass}>{t.modal.date}</label>
              <input className={inputClass} type="date" value={form.date} onChange={e => set("date", e.target.value)} />
            </div>
            <div>
              <label className={labelClass}>{t.modal.time}</label>
              <input className={inputClass} type="time" value={form.time} onChange={e => set("time", e.target.value)} />
            </div>
            <div>
              <label className={labelClass}>{t.modal.duration}</label>
              <select className={inputClass} value={form.duration} onChange={e => set("duration", parseInt(e.target.value))}>
                {[15, 30, 45, 60, 90, 120].map(d => <option key={d} value={d}>{d} min</option>)}
              </select>
            </div>
            <div>
              <label className={labelClass}>{t.patientsPage.treatment}</label>
              <select className={inputClass} value={form.treatmentKey} onChange={e => set("treatmentKey", e.target.value)}>
                {TREATMENTS.map(tk => (
                  <option key={tk} value={tk}>{t.treatmentNames[tk as keyof typeof t.treatmentNames] || tk}</option>
                ))}
              </select>
            </div>
            <div>
              <label className={labelClass}>{t.appointmentsToday.table.doctor}</label>
              <select className={inputClass} value={form.doctor} onChange={e => set("doctor", e.target.value)}>
                {DOCTORS.map(d => <option key={d} value={d}>{d}</option>)}
              </select>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className={`px-6 py-4 border-t border-slate-100 flex gap-3 ${isRTL ? "flex-row-reverse" : ""}`}>
          <button onClick={onClose} className="flex-1 py-2.5 rounded-xl border border-slate-200 text-sm font-semibold text-slate-600 hover:bg-slate-50 transition-all">
            {t.cancel}
          </button>
          <button onClick={handleSave} className="flex-1 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white text-sm font-semibold shadow-md shadow-cyan-200 hover:shadow-lg transition-all active:scale-95">
            {t.save}
          </button>
        </div>
      </div>
    </div>
  );
}
