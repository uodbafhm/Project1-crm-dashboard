import { useState } from "react";
import { useLang } from "../context/LangContext";
import { useData, Patient } from "../context/DataContext";
import ConfirmDeleteModal from "../components/ConfirmDeleteModal";

const avatarColors = [
  "from-cyan-400 to-blue-500", "from-violet-400 to-purple-500",
  "from-emerald-400 to-teal-500", "from-amber-400 to-orange-500",
  "from-rose-400 to-pink-500", "from-indigo-400 to-blue-500",
  "from-teal-400 to-cyan-500", "from-orange-400 to-red-500",
  "from-pink-400 to-rose-500", "from-sky-400 to-cyan-500",
];

const statusBadge: Record<string, string> = {
  VIP: "bg-amber-50 text-amber-600 border border-amber-200",
  Regular: "bg-blue-50 text-blue-600 border border-blue-200",
  New: "bg-emerald-50 text-emerald-600 border border-emerald-200",
};

const TREATMENTS = ["detartrage", "blanchiment", "implants", "orthodontie", "extraction", "devitalisation"];
const STATUSES = ["New", "Regular", "VIP"] as const;

const emptyPatient: Omit<Patient, "id"> = {
  name: "", phone: "", age: 25, treatmentKey: "detartrage",
  lastVisitKey: "today", status: "New", avatar: "", totalSpent: 0, visits: 0,
};

interface PatientModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (p: Omit<Patient, "id">) => void;
  initial?: Patient | null;
}

function PatientModal({ isOpen, onClose, onSave, initial }: PatientModalProps) {
  const { t, isRTL } = useLang();
  const [form, setForm] = useState<Omit<Patient, "id">>(
    initial ? { ...initial } : { ...emptyPatient }
  );

  if (!isOpen) return null;

  const set = (k: keyof typeof form, v: string | number) =>
    setForm((prev) => ({ ...prev, [k]: v }));

  const handleSave = () => {
    if (!form.name.trim()) return;
    const avatar = form.name.split(" ").map((w) => w[0]).join("").slice(0, 2).toUpperCase();
    onSave({ ...form, avatar });
    onClose();
  };

  const labelClass = `block text-xs font-semibold text-slate-500 mb-1 ${isRTL ? "text-right" : ""}`;
  const inputClass = `w-full h-10 px-3 border border-slate-200 rounded-xl text-sm text-slate-700 outline-none focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20 transition-all ${isRTL ? "text-right" : ""}`;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={onClose} />
      <div className={`relative bg-white rounded-2xl shadow-2xl w-full max-w-lg animate-modal overflow-hidden ${isRTL ? "text-right" : ""}`}>
        {/* Header */}
        <div className="bg-gradient-to-r from-cyan-500 to-blue-600 px-6 py-4 flex items-center justify-between">
          <div className={`flex items-center gap-3 ${isRTL ? "flex-row-reverse" : ""}`}>
            <div className="w-9 h-9 rounded-xl bg-white/20 flex items-center justify-center">
              <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
            </div>
            <h2 className="text-white font-bold text-base">
              {initial ? t.edit + " " + t.nav.patients : t.patientsPage.addPatient}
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
              <input className={inputClass} value={form.name} onChange={(e) => set("name", e.target.value)} placeholder="Fatima Zahra El Idrissi" />
            </div>
            <div>
              <label className={labelClass}>{t.patientsPage.phone}</label>
              <input className={inputClass} value={form.phone} onChange={(e) => set("phone", e.target.value)} placeholder="+212 6 XX XX XX XX" />
            </div>
            <div>
              <label className={labelClass}>{t.patientsPage.age}</label>
              <input className={inputClass} type="number" min={1} max={120} value={form.age} onChange={(e) => set("age", parseInt(e.target.value) || 0)} />
            </div>
            <div>
              <label className={labelClass}>{t.patientsPage.treatment}</label>
              <select className={inputClass} value={form.treatmentKey} onChange={(e) => set("treatmentKey", e.target.value)}>
                {TREATMENTS.map((tk) => (
                  <option key={tk} value={tk}>
                    {t.treatmentNames[tk as keyof typeof t.treatmentNames] || tk}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className={labelClass}>{t.patientsPage.status}</label>
              <select className={inputClass} value={form.status} onChange={(e) => set("status", e.target.value as Patient["status"])}>
                {STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>
            <div>
              <label className={labelClass}>{t.patientsPage.spent}</label>
              <input className={inputClass} type="number" min={0} value={form.totalSpent} onChange={(e) => set("totalSpent", parseInt(e.target.value) || 0)} placeholder="0" />
            </div>
            <div>
              <label className={labelClass}>{t.patientsPage.visits}</label>
              <input className={inputClass} type="number" min={0} value={form.visits} onChange={(e) => set("visits", parseInt(e.target.value) || 0)} placeholder="0" />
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

export default function PatientsPage() {
  const { t, isRTL } = useLang();
  const { patients, addPatient, updatePatient, deletePatient } = useData();

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [addOpen, setAddOpen] = useState(false);
  const [editTarget, setEditTarget] = useState<Patient | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<Patient | null>(null);

  const filtered = patients.filter((p) => {
    const matchSearch = p.name.toLowerCase().includes(search.toLowerCase()) || p.phone.includes(search);
    const matchStatus = statusFilter === "all" || p.status === statusFilter;
    return matchSearch && matchStatus;
  });

  const getTreatmentLabel = (key: string) =>
    t.treatmentNames[key as keyof typeof t.treatmentNames] || key;

  const getLastVisit = (key: string) =>
    t.lastVisit[key as keyof typeof t.lastVisit] || key;

  return (
    <div className="space-y-5">
      {/* Toolbar */}
      <div className={`flex items-center gap-3 flex-wrap ${isRTL ? "flex-row-reverse" : ""}`}>
        {/* Search */}
        <div className={`flex-1 min-w-[200px] relative`}>
          <svg className={`absolute top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 ${isRTL ? "right-3" : "left-3"}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          <input
            type="text"
            className={`w-full h-10 bg-white border border-slate-200 rounded-xl text-sm text-slate-700 outline-none focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20 transition-all ${isRTL ? "pr-9 pl-4 text-right" : "pl-9 pr-4"}`}
            placeholder={t.patientsPage.searchPatient}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        {/* Status Filter */}
        <div className={`flex items-center gap-1.5 ${isRTL ? "flex-row-reverse" : ""}`}>
          {["all", "VIP", "Regular", "New"].map((s) => (
            <button key={s} onClick={() => setStatusFilter(s)}
              className={`text-xs px-3 py-2 rounded-xl font-semibold transition-all ${statusFilter === s ? "bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-sm" : "bg-white border border-slate-200 text-slate-600 hover:bg-slate-50"}`}>
              {s === "all" ? t.patientsPage.allStatuses : s}
            </button>
          ))}
        </div>

        {/* Add button */}
        <button onClick={() => setAddOpen(true)}
          className="flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white text-sm font-semibold shadow-md shadow-cyan-200 hover:shadow-lg transition-all active:scale-95">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          {t.patientsPage.addPatient}
        </button>
      </div>

      {/* Table */}
      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full" dir={isRTL ? "rtl" : "ltr"}>
            <thead>
              <tr className="bg-slate-50 border-b border-slate-100">
                {[t.patientsPage.name, t.patientsPage.phone, t.patientsPage.age, t.patientsPage.treatment,
                  t.patientsPage.lastVisit, t.patientsPage.visits, t.patientsPage.spent,
                  t.patientsPage.status, t.patientsPage.actions].map((col) => (
                  <th key={col} className={`${isRTL ? "text-right" : "text-left"} text-[11px] font-semibold text-slate-400 uppercase tracking-wider px-4 py-3 whitespace-nowrap`}>
                    {col}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={9} className="text-center py-12 text-sm text-slate-400">
                    <div className="flex flex-col items-center gap-3">
                      <svg className="w-12 h-12 opacity-30" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
                      </svg>
                      {t.patientsPage.noPatients}
                    </div>
                  </td>
                </tr>
              ) : (
                filtered.map((p, i) => (
                  <tr key={p.id} className="hover:bg-slate-50/50 transition-colors group">
                    <td className="px-4 py-3.5">
                      <div className={`flex items-center gap-3 ${isRTL ? "flex-row-reverse" : ""}`}>
                        <div className={`w-9 h-9 rounded-full bg-gradient-to-br ${avatarColors[i % avatarColors.length]} flex items-center justify-center text-white text-xs font-bold flex-shrink-0`}>
                          {p.avatar}
                        </div>
                        <p className="text-sm font-semibold text-slate-800 whitespace-nowrap">{p.name}</p>
                      </div>
                    </td>
                    <td className="px-4 py-3.5 text-sm text-slate-500 whitespace-nowrap">{p.phone}</td>
                    <td className="px-4 py-3.5 text-sm text-slate-600 font-medium">{p.age} {t.patientsPage.years}</td>
                    <td className="px-4 py-3.5">
                      <span className="text-xs font-semibold px-2 py-1 rounded-lg bg-cyan-50 text-cyan-700 whitespace-nowrap">
                        {getTreatmentLabel(p.treatmentKey)}
                      </span>
                    </td>
                    <td className="px-4 py-3.5 text-sm text-slate-500 whitespace-nowrap">{getLastVisit(p.lastVisitKey)}</td>
                    <td className="px-4 py-3.5 text-sm font-bold text-slate-700">{p.visits}</td>
                    <td className="px-4 py-3.5 text-sm font-bold text-slate-800 whitespace-nowrap">{p.totalSpent.toLocaleString("fr-MA")} MAD</td>
                    <td className="px-4 py-3.5">
                      <span className={`text-[10px] font-bold px-2 py-1 rounded-lg ${statusBadge[p.status]}`}>{p.status}</span>
                    </td>
                    <td className="px-4 py-3.5">
                      <div className={`flex items-center gap-1.5 ${isRTL ? "flex-row-reverse" : ""}`}>
                        {/* Edit */}
                        <button onClick={() => setEditTarget(p)}
                          className="w-7 h-7 rounded-lg bg-slate-50 text-slate-500 hover:bg-cyan-50 hover:text-cyan-600 flex items-center justify-center transition-colors" title={t.edit}>
                          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                          </svg>
                        </button>
                        {/* Delete */}
                        <button onClick={() => setDeleteTarget(p)}
                          className="w-7 h-7 rounded-lg bg-slate-50 text-slate-500 hover:bg-rose-50 hover:text-rose-500 flex items-center justify-center transition-colors" title={t.delete}>
                          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                          </svg>
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Footer */}
        <div className={`px-6 py-3 border-t border-slate-100 flex items-center justify-between ${isRTL ? "flex-row-reverse" : ""}`}>
          <p className="text-xs text-slate-400">{filtered.length} / {patients.length} {t.patientsPage.name}</p>
        </div>
      </div>

      {/* Add Modal */}
      <PatientModal
        isOpen={addOpen}
        onClose={() => setAddOpen(false)}
        onSave={(data) => addPatient(data)}
      />

      {/* Edit Modal */}
      <PatientModal
        isOpen={!!editTarget}
        onClose={() => setEditTarget(null)}
        initial={editTarget}
        onSave={(data) => { if (editTarget) updatePatient(editTarget.id, data); }}
      />

      {/* Delete Confirm */}
      <ConfirmDeleteModal
        isOpen={!!deleteTarget}
        onClose={() => setDeleteTarget(null)}
        onConfirm={() => { if (deleteTarget) deletePatient(deleteTarget.id); }}
        title={t.delete + " " + (deleteTarget?.name || "")}
        message={isRTL ? "واش نتأكد من الحذف؟ هاد العملية لا يمكن إلغاؤها." : "Êtes-vous sûr de vouloir supprimer ce patient ? Cette action est irréversible."}
      />
    </div>
  );
}
