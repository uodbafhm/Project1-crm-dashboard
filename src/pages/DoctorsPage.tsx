import { useState } from "react";
import { useLang } from "../context/LangContext";
import { useData, Doctor } from "../context/DataContext";
import ConfirmDeleteModal from "../components/ConfirmDeleteModal";

const doctorColors = [
  { gradient: "from-cyan-500 to-blue-600", light: "bg-cyan-50", text: "text-cyan-600", border: "border-cyan-200" },
  { gradient: "from-violet-500 to-purple-600", light: "bg-violet-50", text: "text-violet-600", border: "border-violet-200" },
  { gradient: "from-emerald-500 to-teal-600", light: "bg-emerald-50", text: "text-emerald-600", border: "border-emerald-200" },
  { gradient: "from-amber-500 to-orange-600", light: "bg-amber-50", text: "text-amber-600", border: "border-amber-200" },
  { gradient: "from-rose-500 to-pink-600", light: "bg-rose-50", text: "text-rose-600", border: "border-rose-200" },
];

const SPECIALTIES = ["surgeon", "ortho", "implanto"];

const emptyDoctor: Omit<Doctor, "id"> = {
  name: "", specialtyKey: "surgeon", patients: 0, rating: 5.0,
  avatar: "", color: "bg-cyan-500", appointments: 0,
};

interface DoctorModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (d: Omit<Doctor, "id">) => void;
  initial?: Doctor | null;
}

function DoctorModal({ isOpen, onClose, onSave, initial }: DoctorModalProps) {
  const { t, isRTL } = useLang();
  const [form, setForm] = useState<Omit<Doctor, "id">>(initial ? { ...initial } : { ...emptyDoctor });

  if (!isOpen) return null;

  const set = (k: keyof typeof form, v: string | number) =>
    setForm((prev) => ({ ...prev, [k]: v }));

  const handleSave = () => {
    if (!form.name.trim()) return;
    const avatar = form.name.split(" ").filter(w => !w.toLowerCase().includes("dr")).map((w) => w[0]).join("").slice(0, 2).toUpperCase() || "DR";
    onSave({ ...form, avatar });
    onClose();
  };

  const labelClass = `block text-xs font-semibold text-slate-500 mb-1 ${isRTL ? "text-right" : ""}`;
  const inputClass = `w-full h-10 px-3 border border-slate-200 rounded-xl text-sm text-slate-700 outline-none focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20 transition-all bg-white ${isRTL ? "text-right" : ""}`;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={onClose} />
      <div className={`relative bg-white rounded-2xl shadow-2xl w-full max-w-md animate-modal overflow-hidden ${isRTL ? "text-right" : ""}`}>
        <div className="bg-gradient-to-r from-cyan-500 to-blue-600 px-6 py-4 flex items-center justify-between">
          <div className={`flex items-center gap-3 ${isRTL ? "flex-row-reverse" : ""}`}>
            <div className="w-9 h-9 rounded-xl bg-white/20 flex items-center justify-center">
              <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5.121 17.804A13.937 13.937 0 0112 16c2.5 0 4.847.655 6.879 1.804M15 10a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
            </div>
            <h2 className="text-white font-bold text-base">
              {initial ? t.edit + " " + t.nav.doctors : t.doctorsPage.addDoctor}
            </h2>
          </div>
          <button onClick={onClose} className="w-8 h-8 rounded-lg bg-white/20 flex items-center justify-center text-white hover:bg-white/30 transition-all">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
        <div className="p-6 space-y-4">
          <div>
            <label className={labelClass}>{t.patientsPage.name} *</label>
            <input className={inputClass} value={form.name} onChange={e => set("name", e.target.value)} placeholder="Dr. Ahmed Benali" />
          </div>
          <div>
            <label className={labelClass}>{t.doctorsPage.specialty}</label>
            <select className={inputClass} value={form.specialtyKey} onChange={e => set("specialtyKey", e.target.value)}>
              {SPECIALTIES.map(s => (
                <option key={s} value={s}>{t.specialties[s as keyof typeof t.specialties]}</option>
              ))}
            </select>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className={labelClass}>{t.doctorsPage.rating}</label>
              <input className={inputClass} type="number" min={1} max={5} step={0.1} value={form.rating} onChange={e => set("rating", parseFloat(e.target.value) || 5)} />
            </div>
            <div>
              <label className={labelClass}>{t.doctorsPage.patients}</label>
              <input className={inputClass} type="number" min={0} value={form.patients} onChange={e => set("patients", parseInt(e.target.value) || 0)} />
            </div>
          </div>
        </div>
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

export default function DoctorsPage() {
  const { t, isRTL } = useLang();
  const { doctors, addDoctor, updateDoctor, deleteDoctor } = useData();

  const [addOpen, setAddOpen] = useState(false);
  const [editTarget, setEditTarget] = useState<Doctor | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<Doctor | null>(null);

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className={`flex items-center justify-between ${isRTL ? "flex-row-reverse" : ""}`}>
        <div className={isRTL ? "text-right" : ""}>
          <h1 className="text-lg font-bold text-slate-800">{t.doctorsPage.title}</h1>
          <p className="text-xs text-slate-400">{doctors.length} {t.doctorsPage.patients}</p>
        </div>
        <button onClick={() => setAddOpen(true)}
          className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white text-sm font-semibold shadow-md shadow-cyan-200 hover:shadow-lg transition-all active:scale-95">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          {t.doctorsPage.addDoctor}
        </button>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {doctors.map((doc, i) => {
          const color = doctorColors[i % doctorColors.length];
          return (
            <div key={doc.id} className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5 group hover:shadow-md transition-shadow">
              <div className={`flex items-start justify-between mb-4 ${isRTL ? "flex-row-reverse" : ""}`}>
                <div className={`flex items-center gap-3 ${isRTL ? "flex-row-reverse" : ""}`}>
                  <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${color.gradient} flex items-center justify-center text-white font-bold text-lg shadow-lg`}>
                    {doc.avatar}
                  </div>
                  <div className={isRTL ? "text-right" : ""}>
                    <p className="text-sm font-bold text-slate-800">{doc.name}</p>
                    <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-lg ${color.light} ${color.text} border ${color.border}`}>
                      {t.specialties[doc.specialtyKey as keyof typeof t.specialties] || doc.specialtyKey}
                    </span>
                  </div>
                </div>
                {/* Actions */}
                <div className={`flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity ${isRTL ? "flex-row-reverse" : ""}`}>
                  <button onClick={() => setEditTarget(doc)}
                    className="w-8 h-8 rounded-lg bg-slate-50 text-slate-500 hover:bg-cyan-50 hover:text-cyan-600 flex items-center justify-center transition-colors">
                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                    </svg>
                  </button>
                  <button onClick={() => setDeleteTarget(doc)}
                    className="w-8 h-8 rounded-lg bg-slate-50 text-slate-500 hover:bg-rose-50 hover:text-rose-500 flex items-center justify-center transition-colors">
                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                    </svg>
                  </button>
                </div>
              </div>

              {/* Stats */}
              <div className={`grid grid-cols-3 gap-2 mt-3 pt-3 border-t border-slate-100 ${isRTL ? "text-right" : "text-center"}`}>
                <div>
                  <p className="text-lg font-bold text-slate-800">{doc.patients}</p>
                  <p className="text-[10px] text-slate-400">{t.doctorsPage.patients}</p>
                </div>
                <div>
                  <p className="text-lg font-bold text-slate-800">{doc.appointments}</p>
                  <p className="text-[10px] text-slate-400">{t.doctorsPage.appointments}</p>
                </div>
                <div>
                  <p className="text-lg font-bold text-amber-500">★ {doc.rating.toFixed(1)}</p>
                  <p className="text-[10px] text-slate-400">{t.doctorsPage.rating}</p>
                </div>
              </div>
            </div>
          );
        })}

        {doctors.length === 0 && (
          <div className="col-span-3 text-center py-16 text-slate-400">
            <svg className="w-16 h-16 mx-auto mb-4 opacity-30" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5.121 17.804A13.937 13.937 0 0112 16c2.5 0 4.847.655 6.879 1.804M15 10a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
            <p>{t.doctorsPage.noDoctors}</p>
          </div>
        )}
      </div>

      <DoctorModal isOpen={addOpen} onClose={() => setAddOpen(false)} onSave={(d) => addDoctor(d)} />
      <DoctorModal isOpen={!!editTarget} onClose={() => setEditTarget(null)} initial={editTarget} onSave={(d) => { if (editTarget) updateDoctor(editTarget.id, d); }} />
      <ConfirmDeleteModal
        isOpen={!!deleteTarget} onClose={() => setDeleteTarget(null)}
        onConfirm={() => { if (deleteTarget) deleteDoctor(deleteTarget.id); }}
        title={t.delete + " " + (deleteTarget?.name || "")}
        message={t.delete + " — " + t.confirm + "?"}
      />
    </div>
  );
}
