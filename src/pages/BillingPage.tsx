import { useState } from "react";
import { useLang } from "../context/LangContext";
import { useData, Invoice } from "../context/DataContext";
import ConfirmDeleteModal from "../components/ConfirmDeleteModal";

const statusConfig = {
  paid: { badge: "bg-emerald-50 text-emerald-600 border border-emerald-200", dot: "bg-emerald-500", label: "Payé" },
  pending: { badge: "bg-amber-50 text-amber-600 border border-amber-200", dot: "bg-amber-500 animate-pulse", label: "En attente" },
  overdue: { badge: "bg-rose-50 text-rose-600 border border-rose-200", dot: "bg-rose-500", label: "En retard" },
};

const TREATMENTS = ["detartrage", "blanchiment", "implants", "orthodontie", "extraction", "devitalisation"];
const DOCTORS = ["Dr. Benali", "Dr. Chakir", "Dr. Radi"];
const STATUSES = ["paid", "pending", "overdue"] as const;

const emptyInvoice: Omit<Invoice, "id"> = {
  patient: "", treatmentKey: "detartrage", amount: 0,
  date: new Date().toISOString().split("T")[0], status: "pending", doctor: "Dr. Benali",
};

interface InvoiceModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (inv: Omit<Invoice, "id">) => void;
  initial?: Invoice | null;
}

function InvoiceModal({ isOpen, onClose, onSave, initial }: InvoiceModalProps) {
  const { t, isRTL } = useLang();
  const [form, setForm] = useState<Omit<Invoice, "id">>(initial ? { ...initial } : { ...emptyInvoice });

  if (!isOpen) return null;

  const set = (k: keyof typeof form, v: string | number) =>
    setForm((prev) => ({ ...prev, [k]: v }));

  const labelClass = `block text-xs font-semibold text-slate-500 mb-1 ${isRTL ? "text-right" : ""}`;
  const inputClass = `w-full h-10 px-3 border border-slate-200 rounded-xl text-sm text-slate-700 outline-none focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20 transition-all bg-white ${isRTL ? "text-right" : ""}`;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={onClose} />
      <div className={`relative bg-white rounded-2xl shadow-2xl w-full max-w-md animate-modal overflow-hidden ${isRTL ? "text-right" : ""}`}>
        {/* Header */}
        <div className="bg-gradient-to-r from-cyan-500 to-blue-600 px-6 py-4 flex items-center justify-between">
          <div className={`flex items-center gap-3 ${isRTL ? "flex-row-reverse" : ""}`}>
            <div className="w-9 h-9 rounded-xl bg-white/20 flex items-center justify-center">
              <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
            </div>
            <h2 className="text-white font-bold text-base">
              {initial ? t.edit + " Facture" : "Nouvelle Facture"}
            </h2>
          </div>
          <button onClick={onClose} className="w-8 h-8 rounded-lg bg-white/20 flex items-center justify-center text-white hover:bg-white/30 transition-all">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Body */}
        <div className="p-6 space-y-4">
          <div>
            <label className={labelClass}>{t.patientsPage.name} *</label>
            <input className={inputClass} value={form.patient} onChange={(e) => set("patient", e.target.value)} placeholder="Fatima Zahra El Idrissi" />
          </div>
          <div className="grid grid-cols-2 gap-4">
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
              <label className={labelClass}>Montant (MAD)</label>
              <input className={inputClass} type="number" min={0} value={form.amount} onChange={(e) => set("amount", parseFloat(e.target.value) || 0)} placeholder="0" />
            </div>
            <div>
              <label className={labelClass}>Date</label>
              <input className={inputClass} type="date" value={form.date} onChange={(e) => set("date", e.target.value)} />
            </div>
          </div>
          <div>
            <label className={labelClass}>Statut</label>
            <div className={`flex gap-2 ${isRTL ? "flex-row-reverse" : ""}`}>
              {STATUSES.map((s) => (
                <button key={s} onClick={() => set("status", s)}
                  className={`flex-1 py-2 rounded-xl text-xs font-semibold border transition-all ${form.status === s ? (s === "paid" ? "bg-emerald-500 text-white border-emerald-500" : s === "pending" ? "bg-amber-500 text-white border-amber-500" : "bg-rose-500 text-white border-rose-500") : "border-slate-200 text-slate-500 hover:bg-slate-50"}`}>
                  {statusConfig[s].label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className={`px-6 py-4 border-t border-slate-100 flex gap-3 ${isRTL ? "flex-row-reverse" : ""}`}>
          <button onClick={onClose} className="flex-1 py-2.5 rounded-xl border border-slate-200 text-sm font-semibold text-slate-600 hover:bg-slate-50 transition-all">
            {t.cancel}
          </button>
          <button onClick={() => { if (form.patient.trim()) { onSave(form); onClose(); } }}
            className="flex-1 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white text-sm font-semibold shadow-md shadow-cyan-200 hover:shadow-lg transition-all active:scale-95">
            {t.save}
          </button>
        </div>
      </div>
    </div>
  );
}

// ─── Main Page ───────────────────────────────────────────────────────────────

export default function BillingPage() {
  const { t, isRTL } = useLang();
  const { invoices, addInvoice, updateInvoice, deleteInvoice } = useData();

  const [statusFilter, setStatusFilter] = useState("all");
  const [search, setSearch] = useState("");
  const [addOpen, setAddOpen] = useState(false);
  const [editTarget, setEditTarget] = useState<Invoice | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<Invoice | null>(null);

  const filtered = invoices.filter((inv) => {
    const matchSearch = inv.patient.toLowerCase().includes(search.toLowerCase());
    const matchStatus = statusFilter === "all" || inv.status === statusFilter;
    return matchSearch && matchStatus;
  });

  const totalPaid = invoices.filter((i) => i.status === "paid").reduce((s, i) => s + i.amount, 0);
  const totalPending = invoices.filter((i) => i.status === "pending").reduce((s, i) => s + i.amount, 0);
  const totalOverdue = invoices.filter((i) => i.status === "overdue").reduce((s, i) => s + i.amount, 0);

  return (
    <div className="space-y-5">
      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {[
          { label: "Total Payé", value: totalPaid, color: "text-emerald-600", bg: "from-emerald-50 to-teal-50", border: "border-emerald-100", icon: "✅" },
          { label: "En Attente", value: totalPending, color: "text-amber-600", bg: "from-amber-50 to-yellow-50", border: "border-amber-100", icon: "⏳" },
          { label: "En Retard", value: totalOverdue, color: "text-rose-600", bg: "from-rose-50 to-pink-50", border: "border-rose-100", icon: "⚠️" },
        ].map((kpi, i) => (
          <div key={i} className={`bg-gradient-to-br ${kpi.bg} rounded-2xl p-5 border ${kpi.border}`}>
            <div className={`flex items-center justify-between mb-2 ${isRTL ? "flex-row-reverse" : ""}`}>
              <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">{kpi.label}</p>
              <span className="text-lg">{kpi.icon}</span>
            </div>
            <p className={`text-2xl font-bold ${kpi.color}`}>{kpi.value.toLocaleString("fr-MA")} MAD</p>
          </div>
        ))}
      </div>

      {/* Toolbar */}
      <div className={`flex items-center gap-3 flex-wrap ${isRTL ? "flex-row-reverse" : ""}`}>
        {/* Search */}
        <div className="flex-1 min-w-[200px] relative">
          <svg className={`absolute top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 ${isRTL ? "right-3" : "left-3"}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          <input type="text" value={search} onChange={(e) => setSearch(e.target.value)}
            className={`w-full h-10 bg-white border border-slate-200 rounded-xl text-sm text-slate-700 outline-none focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20 transition-all ${isRTL ? "pr-9 pl-4 text-right" : "pl-9 pr-4"}`}
            placeholder="Rechercher une facture..." />
        </div>

        {/* Status filter */}
        <div className={`flex items-center gap-1 bg-white border border-slate-200 rounded-xl p-1 ${isRTL ? "flex-row-reverse" : ""}`}>
          {[{ key: "all", label: "Tous" }, { key: "paid", label: "Payé" }, { key: "pending", label: "En attente" }, { key: "overdue", label: "En retard" }].map((f) => (
            <button key={f.key} onClick={() => setStatusFilter(f.key)}
              className={`text-xs px-3 py-1.5 rounded-lg font-semibold transition-all ${statusFilter === f.key ? "bg-gradient-to-r from-cyan-500 to-blue-600 text-white" : "text-slate-500 hover:text-slate-700"}`}>
              {f.label}
            </button>
          ))}
        </div>

        {/* Add */}
        <button onClick={() => setAddOpen(true)}
          className="flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white text-sm font-semibold shadow-md shadow-cyan-200 hover:shadow-lg transition-all active:scale-95">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          Nouvelle Facture
        </button>
      </div>

      {/* Table */}
      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full" dir={isRTL ? "rtl" : "ltr"}>
            <thead>
              <tr className="bg-slate-50 border-b border-slate-100">
                {["Patient", t.patientsPage.treatment, "Montant", t.appointmentsToday.table.doctor, "Date", "Statut", t.patientsPage.actions].map((col) => (
                  <th key={col} className={`${isRTL ? "text-right" : "text-left"} text-[11px] font-semibold text-slate-400 uppercase tracking-wider px-4 py-3 whitespace-nowrap`}>
                    {col}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={7} className="text-center py-12 text-sm text-slate-400">
                    <div className="flex flex-col items-center gap-3">
                      <svg className="w-12 h-12 opacity-30" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                      </svg>
                      Aucune facture trouvée
                    </div>
                  </td>
                </tr>
              ) : (
                filtered.map((inv) => {
                  const cfg = statusConfig[inv.status];
                  return (
                    <tr key={inv.id} className="hover:bg-slate-50/50 transition-colors group">
                      <td className="px-4 py-3.5">
                        <p className="text-sm font-semibold text-slate-800">{inv.patient}</p>
                      </td>
                      <td className="px-4 py-3.5">
                        <span className="text-xs font-semibold px-2 py-1 rounded-lg bg-cyan-50 text-cyan-700 whitespace-nowrap">
                          {t.treatmentNames[inv.treatmentKey as keyof typeof t.treatmentNames] || inv.treatmentKey}
                        </span>
                      </td>
                      <td className="px-4 py-3.5 text-sm font-bold text-slate-800 whitespace-nowrap">
                        {inv.amount.toLocaleString("fr-MA")} MAD
                      </td>
                      <td className="px-4 py-3.5 text-sm text-slate-500 whitespace-nowrap">{inv.doctor}</td>
                      <td className="px-4 py-3.5 text-sm text-slate-500 whitespace-nowrap">{inv.date}</td>
                      <td className="px-4 py-3.5">
                        <div className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[11px] font-semibold ${cfg.badge}`}>
                          <div className={`w-1.5 h-1.5 rounded-full ${cfg.dot}`} />
                          {cfg.label}
                        </div>
                      </td>
                      <td className="px-4 py-3.5">
                        <div className={`flex items-center gap-1.5 ${isRTL ? "flex-row-reverse" : ""}`}>
                          <button onClick={() => setEditTarget(inv)}
                            className="w-7 h-7 rounded-lg bg-slate-50 text-slate-500 hover:bg-cyan-50 hover:text-cyan-600 flex items-center justify-center transition-colors" title={t.edit}>
                            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                            </svg>
                          </button>
                          <button onClick={() => setDeleteTarget(inv)}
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
          <p className="text-xs text-slate-400">{filtered.length} / {invoices.length} factures</p>
          <p className="text-xs font-bold text-slate-600">
            Total: {filtered.reduce((s, i) => s + i.amount, 0).toLocaleString("fr-MA")} MAD
          </p>
        </div>
      </div>

      {/* Modals */}
      <InvoiceModal isOpen={addOpen} onClose={() => setAddOpen(false)} onSave={(data) => addInvoice(data)} />
      <InvoiceModal isOpen={!!editTarget} onClose={() => setEditTarget(null)} initial={editTarget} onSave={(data) => { if (editTarget) updateInvoice(editTarget.id, data); }} />
      <ConfirmDeleteModal
        isOpen={!!deleteTarget} onClose={() => setDeleteTarget(null)}
        onConfirm={() => { if (deleteTarget) deleteInvoice(deleteTarget.id); }}
        title={t.delete + " Facture"}
        message={`${deleteTarget?.patient || ""} — ${deleteTarget?.amount?.toLocaleString("fr-MA") || ""} MAD`}
      />
    </div>
  );
}
