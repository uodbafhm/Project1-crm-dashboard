import { useState } from "react";
import { useLang } from "../context/LangContext";
import { useData, Appointment } from "../context/DataContext";
import ConfirmDeleteModal from "../components/ConfirmDeleteModal";

const statusConfig: Record<string, { badge: string; dot: string }> = {
  confirmed: { badge: "bg-blue-50 text-blue-600 border border-blue-200", dot: "bg-blue-500" },
  "in-progress": { badge: "bg-emerald-50 text-emerald-600 border border-emerald-200", dot: "bg-emerald-500 animate-pulse" },
  waiting: { badge: "bg-amber-50 text-amber-600 border border-amber-200", dot: "bg-amber-500" },
  cancelled: { badge: "bg-rose-50 text-rose-600 border border-rose-200", dot: "bg-rose-500" },
};

const TREATMENTS = ["detartrage", "blanchiment", "implants", "orthodontie", "extraction", "devitalisation"];
const DOCTORS = ["Dr. Benali", "Dr. Chakir", "Dr. Radi"];
const STATUSES = ["confirmed", "in-progress", "waiting", "cancelled"] as const;
const AVATAR_COLORS = ["from-cyan-400 to-blue-500", "from-violet-400 to-purple-500", "from-emerald-400 to-teal-500", "from-amber-400 to-orange-500", "from-rose-400 to-pink-500"];

const emptyAppt: Omit<Appointment, "id"> = {
  patient: "", time: "09:00", duration: 30, treatmentKey: "detartrage",
  doctor: "Dr. Benali", status: "confirmed", avatar: "", room: "1", phone: "",
};

interface ApptModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (a: Omit<Appointment, "id">) => void;
  initial?: Appointment | null;
}

function ApptModal({ isOpen, onClose, onSave, initial }: ApptModalProps) {
  const { t, isRTL } = useLang();
  const [form, setForm] = useState<Omit<Appointment, "id">>(initial ? { ...initial } : { ...emptyAppt });

  if (!isOpen) return null;

  const set = (k: keyof typeof form, v: string | number) =>
    setForm((prev) => ({ ...prev, [k]: v }));

  const handleSave = () => {
    if (!form.patient.trim()) return;
    const avatar = form.patient.split(" ").map((w) => w[0]).join("").slice(0, 2).toUpperCase();
    onSave({ ...form, avatar });
    onClose();
  };

  const labelClass = `block text-xs font-semibold text-slate-500 mb-1 ${isRTL ? "text-right" : ""}`;
  const inputClass = `w-full h-10 px-3 border border-slate-200 rounded-xl text-sm text-slate-700 outline-none focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20 transition-all bg-white ${isRTL ? "text-right" : ""}`;

  const getStatusLabel = (s: string) => {
    const key = s === "in-progress" ? "inProgress" : s;
    return t.appointmentsToday.statuses[key as keyof typeof t.appointmentsToday.statuses] || s;
  };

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
            <h2 className="text-white font-bold text-base">
              {initial ? t.edit + " RDV" : t.newAppointment}
            </h2>
          </div>
          <button onClick={onClose} className="w-8 h-8 rounded-lg bg-white/20 flex items-center justify-center text-white hover:bg-white/30 transition-all">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Body */}
        <div className="p-6 space-y-4 max-h-[70vh] overflow-y-auto">
          <div className="grid grid-cols-2 gap-4">
            <div className="col-span-2">
              <label className={labelClass}>{t.patientsPage.name} *</label>
              <input className={inputClass} value={form.patient} onChange={(e) => set("patient", e.target.value)} placeholder="Fatima Zahra El Idrissi" />
            </div>
            <div>
              <label className={labelClass}>{t.patientsPage.phone}</label>
              <input className={inputClass} value={form.phone} onChange={(e) => set("phone", e.target.value)} placeholder="+212 6 XX XX XX XX" />
            </div>
            <div>
              <label className={labelClass}>{t.appointmentsToday.table.room}</label>
              <select className={inputClass} value={form.room} onChange={(e) => set("room", e.target.value)}>
                {["1", "2", "3"].map((r) => <option key={r} value={r}>Salle {r}</option>)}
              </select>
            </div>
            <div>
              <label className={labelClass}>{t.appointmentsToday.table.time}</label>
              <input className={inputClass} type="time" value={form.time} onChange={(e) => set("time", e.target.value)} />
            </div>
            <div>
              <label className={labelClass}>{t.modal.duration}</label>
              <select className={inputClass} value={form.duration} onChange={(e) => set("duration", parseInt(e.target.value))}>
                {[15, 30, 45, 60, 90, 120].map((d) => <option key={d} value={d}>{d} min</option>)}
              </select>
            </div>
            <div>
              <label className={labelClass}>{t.patientsPage.treatment}</label>
              <select className={inputClass} value={form.treatmentKey} onChange={(e) => set("treatmentKey", e.target.value)}>
                {TREATMENTS.map((tk) => (
                  <option key={tk} value={tk}>{t.treatmentNames[tk as keyof typeof t.treatmentNames] || tk}</option>
                ))}
              </select>
            </div>
            <div>
              <label className={labelClass}>{t.appointmentsToday.table.doctor}</label>
              <select className={inputClass} value={form.doctor} onChange={(e) => set("doctor", e.target.value)}>
                {DOCTORS.map((d) => <option key={d} value={d}>{d}</option>)}
              </select>
            </div>
            <div>
              <label className={labelClass}>{t.appointmentsToday.table.status}</label>
              <select className={inputClass} value={form.status} onChange={(e) => set("status", e.target.value as Appointment["status"])}>
                {STATUSES.map((s) => (
                  <option key={s} value={s}>{getStatusLabel(s)}</option>
                ))}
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

// ─── Main Page ───────────────────────────────────────────────────────────────

export default function AppointmentsPage() {
  const { t, isRTL } = useLang();
  const { appointments, addAppointment, updateAppointment, deleteAppointment } = useData();

  const [doctorFilter, setDoctorFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");
  const [addOpen, setAddOpen] = useState(false);
  const [editTarget, setEditTarget] = useState<Appointment | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<Appointment | null>(null);

  const allDoctors = ["all", ...DOCTORS];

  const filtered = appointments.filter((a) => {
    const matchDoctor = doctorFilter === "all" || a.doctor === doctorFilter;
    const matchStatus = statusFilter === "all" || a.status === statusFilter;
    return matchDoctor && matchStatus;
  });

  const getStatusLabel = (s: string) => {
    const key = s === "in-progress" ? "inProgress" : s;
    return t.appointmentsToday.statuses[key as keyof typeof t.appointmentsToday.statuses] || s;
  };

  const stats = [
    { label: t.appointmentsToday.statuses.confirmed, count: appointments.filter((a) => a.status === "confirmed").length, color: "text-blue-600", bg: "bg-blue-50" },
    { label: t.appointmentsToday.statuses.inProgress, count: appointments.filter((a) => a.status === "in-progress").length, color: "text-emerald-600", bg: "bg-emerald-50" },
    { label: t.appointmentsToday.statuses.waiting, count: appointments.filter((a) => a.status === "waiting").length, color: "text-amber-600", bg: "bg-amber-50" },
    { label: t.appointmentsToday.statuses.cancelled, count: appointments.filter((a) => a.status === "cancelled").length, color: "text-rose-600", bg: "bg-rose-50" },
  ];

  return (
    <div className="space-y-5">
      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {stats.map((s, i) => (
          <div key={i} className={`${s.bg} rounded-2xl p-4 border border-white`}>
            <p className={`text-2xl font-bold ${s.color}`}>{s.count}</p>
            <p className="text-xs text-slate-600 font-medium mt-0.5">{s.label}</p>
          </div>
        ))}
      </div>

      {/* Toolbar */}
      <div className={`flex items-center gap-3 flex-wrap ${isRTL ? "flex-row-reverse" : ""}`}>
        {/* Doctor Filter */}
        <div className={`flex items-center gap-1.5 flex-wrap ${isRTL ? "flex-row-reverse" : ""}`}>
          {allDoctors.map((doc) => (
            <button key={doc} onClick={() => setDoctorFilter(doc)}
              className={`text-xs px-3 py-2 rounded-xl font-semibold transition-all ${doctorFilter === doc ? "bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-sm" : "bg-white border border-slate-200 text-slate-600 hover:bg-slate-50"}`}>
              {doc === "all" ? t.appointmentsPage.allDoctors : doc}
            </button>
          ))}
        </div>

        <div className="flex-1" />

        {/* Status Filter */}
        <div className={`flex items-center gap-1 bg-white border border-slate-200 rounded-xl p-1 flex-wrap ${isRTL ? "flex-row-reverse" : ""}`}>
          {[{ key: "all", label: t.patientsPage.allStatuses }, ...STATUSES.map((s) => ({ key: s, label: getStatusLabel(s) }))].map((p) => (
            <button key={p.key} onClick={() => setStatusFilter(p.key)}
              className={`text-xs px-3 py-1.5 rounded-lg font-semibold transition-all ${statusFilter === p.key ? "bg-gradient-to-r from-cyan-500 to-blue-600 text-white" : "text-slate-500 hover:text-slate-700"}`}>
              {p.label}
            </button>
          ))}
        </div>

        {/* Add Button */}
        <button onClick={() => setAddOpen(true)}
          className="flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white text-sm font-semibold shadow-md shadow-cyan-200 hover:shadow-lg transition-all active:scale-95">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          {t.newAppointment}
        </button>
      </div>

      {/* Table */}
      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full" dir={isRTL ? "rtl" : "ltr"}>
            <thead>
              <tr className="bg-slate-50 border-b border-slate-100">
                {[t.appointmentsToday.table.patient, t.appointmentsToday.table.time,
                  t.modal.duration, t.appointmentsToday.table.treatment,
                  t.appointmentsToday.table.doctor, t.appointmentsToday.table.room,
                  t.appointmentsToday.table.status, t.patientsPage.actions].map((col) => (
                  <th key={col} className={`${isRTL ? "text-right" : "text-left"} text-[11px] font-semibold text-slate-400 uppercase tracking-wider px-4 py-3 whitespace-nowrap`}>
                    {col}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={8} className="text-center py-12 text-sm text-slate-400">
                    <div className="flex flex-col items-center gap-3">
                      <svg className="w-12 h-12 opacity-30" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                      </svg>
                      {t.appointmentsToday.noResults}
                    </div>
                  </td>
                </tr>
              ) : (
                filtered.map((a, i) => {
                  const cfg = statusConfig[a.status] || statusConfig.confirmed;
                  return (
                    <tr key={a.id} className="hover:bg-slate-50/50 transition-colors group">
                      <td className="px-4 py-3.5">
                        <div className={`flex items-center gap-3 ${isRTL ? "flex-row-reverse" : ""}`}>
                          <div className={`w-9 h-9 rounded-full bg-gradient-to-br ${AVATAR_COLORS[i % AVATAR_COLORS.length]} flex items-center justify-center text-white text-xs font-bold flex-shrink-0`}>
                            {a.avatar}
                          </div>
                          <div>
                            <p className="text-sm font-semibold text-slate-800 whitespace-nowrap">{a.patient}</p>
                            <p className="text-xs text-slate-400">{a.phone}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-3.5 text-sm font-bold text-slate-700">{a.time}</td>
                      <td className="px-4 py-3.5 text-sm text-slate-500">{a.duration} min</td>
                      <td className="px-4 py-3.5">
                        <span className="text-xs font-semibold px-2 py-1 rounded-lg bg-cyan-50 text-cyan-700 whitespace-nowrap">
                          {t.treatmentNames[a.treatmentKey as keyof typeof t.treatmentNames] || a.treatmentKey}
                        </span>
                      </td>
                      <td className="px-4 py-3.5 text-sm text-slate-600 font-medium whitespace-nowrap">{a.doctor}</td>
                      <td className="px-4 py-3.5 text-sm text-slate-500">Salle {a.room}</td>
                      <td className="px-4 py-3.5">
                        <div className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[11px] font-semibold ${cfg.badge}`}>
                          <div className={`w-1.5 h-1.5 rounded-full ${cfg.dot}`} />
                          {getStatusLabel(a.status)}
                        </div>
                      </td>
                      <td className="px-4 py-3.5">
                        <div className={`flex items-center gap-1.5 ${isRTL ? "flex-row-reverse" : ""}`}>
                          <button onClick={() => setEditTarget(a)}
                            className="w-7 h-7 rounded-lg bg-slate-50 text-slate-500 hover:bg-cyan-50 hover:text-cyan-600 flex items-center justify-center transition-colors" title={t.edit}>
                            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                            </svg>
                          </button>
                          <button onClick={() => setDeleteTarget(a)}
                            className="w-7 h-7 rounded-lg bg-slate-50 text-slate-500 hover:bg-rose-50 hover:text-rose-500 flex items-center justify-center transition-colors" title={t.delete}>
                            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                            </svg>
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
        <div className={`px-6 py-3 border-t border-slate-100 flex items-center justify-between ${isRTL ? "flex-row-reverse" : ""}`}>
          <p className="text-xs text-slate-400">{filtered.length} / {appointments.length} RDV</p>
        </div>
      </div>

      {/* Modals */}
      <ApptModal isOpen={addOpen} onClose={() => setAddOpen(false)} onSave={(data) => addAppointment(data)} />
      <ApptModal isOpen={!!editTarget} onClose={() => setEditTarget(null)} initial={editTarget} onSave={(data) => { if (editTarget) updateAppointment(editTarget.id, data); }} />
      <ConfirmDeleteModal
        isOpen={!!deleteTarget} onClose={() => setDeleteTarget(null)}
        onConfirm={() => { if (deleteTarget) deleteAppointment(deleteTarget.id); }}
        title={t.delete + " RDV"}
        message={`${deleteTarget?.patient || ""} — ${deleteTarget?.time || ""}`}
      />
    </div>
  );
}
