import { useState, useEffect } from "react";
import { useLang } from "../context/LangContext";
import { useData } from "../context/DataContext";

interface WalkIn {
  id: number;
  name: string;
  phone: string;
  treatmentKey: string;
  arrivedAt: string;
  status: "waiting" | "in-progress" | "done";
}

const TREATMENTS = ["detartrage", "blanchiment", "implants", "orthodontie", "extraction", "devitalisation"];
const AVATAR_COLORS = [
  "from-cyan-500 to-blue-600", "from-violet-500 to-purple-600",
  "from-emerald-500 to-teal-600", "from-amber-500 to-orange-600",
  "from-rose-500 to-pink-600",
];

function getNow() {
  return new Date().toLocaleTimeString("fr-MA", { hour: "2-digit", minute: "2-digit" });
}

function getWaitMinutes(arrivedAt: string) {
  const now = new Date();
  const [h, m] = arrivedAt.split(":").map(Number);
  const arrived = new Date();
  arrived.setHours(h, m, 0, 0);
  return Math.max(0, Math.round((now.getTime() - arrived.getTime()) / 60000));
}

export default function WaitingRoomPage() {
  const { t, isRTL } = useLang();
  const { appointments } = useData();
  const wr = t.waitingRoom;

  const [queue, setQueue] = useState<WalkIn[]>([]);
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState({ name: "", phone: "", treatmentKey: "detartrage" });
  const [, setTick] = useState(0);

  // Live timer
  useEffect(() => {
    const id = setInterval(() => setTick(t => t + 1), 30000);
    return () => clearInterval(id);
  }, []);

  const todayAppts = appointments.filter(a => a.status === "confirmed" || a.status === "waiting");
  const currentPatient = queue.find(q => q.status === "in-progress");
  const waitingQueue = queue.filter(q => q.status === "waiting");
  const doneCount = queue.filter(q => q.status === "done").length;

  const addToQueue = () => {
    if (!form.name.trim()) return;
    setQueue(prev => [...prev, {
      id: Date.now(),
      name: form.name,
      phone: form.phone,
      treatmentKey: form.treatmentKey,
      arrivedAt: getNow(),
      status: "waiting",
    }]);
    setForm({ name: "", phone: "", treatmentKey: "detartrage" });
    setShowModal(false);
  };

  const callNext = () => {
    setQueue(prev => {
      const updated = [...prev];
      if (currentPatient) {
        const idx = updated.findIndex(q => q.id === currentPatient.id);
        if (idx !== -1) updated[idx] = { ...updated[idx], status: "done" };
      }
      const nextIdx = updated.findIndex(q => q.status === "waiting");
      if (nextIdx !== -1) updated[nextIdx] = { ...updated[nextIdx], status: "in-progress" };
      return updated;
    });
  };

  const markDone = (id: number) => {
    setQueue(prev => prev.map(q => q.id === id ? { ...q, status: "done" } : q));
  };

  const removeFromQueue = (id: number) => {
    setQueue(prev => prev.filter(q => q.id !== id));
  };

  const getAvatar = (name: string) => name.split(" ").map(w => w[0]).join("").slice(0, 2).toUpperCase();

  const labelClass = `block text-xs font-semibold text-slate-500 mb-1 ${isRTL ? "text-right" : ""}`;
  const inputClass = `w-full h-10 px-3 border border-slate-200 rounded-xl text-sm text-slate-700 outline-none focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20 transition-all bg-white ${isRTL ? "text-right" : ""}`;

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className={`flex items-center justify-between ${isRTL ? "flex-row-reverse" : ""}`}>
        <div className={`flex items-center gap-3 ${isRTL ? "flex-row-reverse" : ""}`}>
          <div className={`flex gap-3 ${isRTL ? "flex-row-reverse" : ""}`}>
            <div className="bg-amber-50 border border-amber-200 rounded-xl px-4 py-2 text-center">
              <p className="text-xl font-bold text-amber-600">{waitingQueue.length}</p>
              <p className="text-[10px] text-amber-500 font-semibold">{wr.waiting}</p>
            </div>
            <div className="bg-emerald-50 border border-emerald-200 rounded-xl px-4 py-2 text-center">
              <p className="text-xl font-bold text-emerald-600">{doneCount}</p>
              <p className="text-[10px] text-emerald-500 font-semibold">{wr.done}</p>
            </div>
          </div>
        </div>
        <button onClick={() => setShowModal(true)}
          className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white text-sm font-semibold shadow-md shadow-cyan-200 hover:shadow-lg transition-all active:scale-95">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          {wr.addPatient}
        </button>
      </div>

      <div className={`grid grid-cols-1 lg:grid-cols-3 gap-5 ${isRTL ? "" : ""}`}>
        {/* LEFT — Today's schedule */}
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5">
          <div className={`flex items-center justify-between mb-4 ${isRTL ? "flex-row-reverse" : ""}`}>
            <h2 className={`text-sm font-bold text-slate-800 ${isRTL ? "text-right" : ""}`}>{wr.todaySchedule}</h2>
            <span className="text-xs font-bold text-slate-400 bg-slate-100 px-2 py-1 rounded-lg">
              📅 {new Date().toLocaleDateString(isRTL ? "ar-MA" : "fr-MA")}
            </span>
          </div>
          {todayAppts.length === 0 ? (
            <div className="text-center py-8 text-slate-400">
              <div className="text-4xl mb-2">📭</div>
              <p className="text-sm">{t.appointmentsToday.noResults}</p>
              <button onClick={() => setShowModal(true)} className="mt-3 text-xs text-cyan-600 font-semibold hover:underline">
                + {wr.addPatient}
              </button>
            </div>
          ) : (
            <div className="space-y-2.5">
              {todayAppts.map((a, i) => (
                <div key={a.id} className={`flex items-center gap-3 p-3 rounded-xl bg-slate-50 hover:bg-cyan-50/50 transition-colors cursor-pointer ${isRTL ? "flex-row-reverse" : ""}`}
                  onClick={() => {
                    setForm({ name: a.patient, phone: a.phone || "", treatmentKey: a.treatmentKey });
                    setShowModal(true);
                  }}>
                  <div className={`w-9 h-9 rounded-xl bg-gradient-to-br ${AVATAR_COLORS[i % AVATAR_COLORS.length]} flex items-center justify-center text-white text-xs font-bold flex-shrink-0`}>
                    {a.avatar}
                  </div>
                  <div className={`flex-1 min-w-0 ${isRTL ? "text-right" : ""}`}>
                    <p className="text-xs font-semibold text-slate-800 truncate">{a.patient}</p>
                    <p className="text-[10px] text-slate-400">{a.time} — {t.treatmentNames[a.treatmentKey as keyof typeof t.treatmentNames] || a.treatmentKey}</p>
                  </div>
                  <span className="text-[10px] text-cyan-600 font-semibold bg-cyan-50 px-2 py-0.5 rounded-lg flex-shrink-0">
                    + {wr.addPatient.replace("+", "").trim()}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* RIGHT — Current + Queue */}
        <div className="lg:col-span-2 space-y-4">
          {/* Current Patient */}
          <div className={`rounded-2xl overflow-hidden shadow-sm ${currentPatient ? "bg-gradient-to-br from-slate-800 to-slate-900" : "bg-slate-100"}`}>
            <div className="p-5">
              <div className={`flex items-center justify-between mb-4 ${isRTL ? "flex-row-reverse" : ""}`}>
                <h2 className={`text-sm font-bold ${currentPatient ? "text-white" : "text-slate-600"} ${isRTL ? "text-right" : ""}`}>
                  🩺 {wr.currentPatient}
                </h2>
                {currentPatient && (
                  <button onClick={callNext}
                    className="flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white text-xs font-bold shadow-lg hover:shadow-cyan-500/30 transition-all active:scale-95">
                    <span>🔔</span>
                    {wr.nextPatient}
                  </button>
                )}
              </div>
              {currentPatient ? (
                <div className={`flex items-center gap-4 ${isRTL ? "flex-row-reverse" : ""}`}>
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-cyan-400 to-blue-500 flex items-center justify-center text-white text-2xl font-bold shadow-lg shadow-cyan-500/30 flex-shrink-0">
                    {getAvatar(currentPatient.name)}
                  </div>
                  <div className={`flex-1 ${isRTL ? "text-right" : ""}`}>
                    <p className="text-white text-lg font-bold">{currentPatient.name}</p>
                    <p className="text-slate-400 text-xs">{t.treatmentNames[currentPatient.treatmentKey as keyof typeof t.treatmentNames] || currentPatient.treatmentKey}</p>
                    <div className={`flex items-center gap-3 mt-2 ${isRTL ? "flex-row-reverse" : ""}`}>
                      <span className="text-[10px] text-slate-400">{wr.arrived}: <span className="text-white font-semibold">{currentPatient.arrivedAt}</span></span>
                      <span className="text-[10px] text-slate-400">{wr.waitTime}: <span className="text-amber-400 font-semibold">{getWaitMinutes(currentPatient.arrivedAt)} {wr.min}</span></span>
                    </div>
                  </div>
                  <button onClick={() => markDone(currentPatient.id)}
                    className="px-4 py-2 rounded-xl bg-emerald-500 text-white text-xs font-bold hover:bg-emerald-600 transition-colors flex-shrink-0">
                    ✅ {wr.markDone}
                  </button>
                </div>
              ) : (
                <div className="text-center py-4">
                  <p className="text-4xl mb-2">🦷</p>
                  <p className="text-slate-500 text-sm">{wr.noCurrentPatient}</p>
                  {waitingQueue.length > 0 && (
                    <button onClick={callNext}
                      className="mt-3 px-5 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white text-sm font-bold shadow-lg hover:shadow-cyan-500/20 transition-all">
                      🔔 {wr.callNext}
                    </button>
                  )}
                </div>
              )}
            </div>
          </div>

          {/* Queue List */}
          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5">
            <div className={`flex items-center justify-between mb-4 ${isRTL ? "flex-row-reverse" : ""}`}>
              <h2 className={`text-sm font-bold text-slate-800 ${isRTL ? "text-right" : ""}`}>
                🪑 {wr.queue} ({waitingQueue.length})
              </h2>
              <div className={`flex items-center gap-1.5 ${isRTL ? "flex-row-reverse" : ""}`}>
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span className="text-[10px] font-semibold text-emerald-600">{wr.liveSupabase}</span>
              </div>
            </div>

            {waitingQueue.length === 0 ? (
              <div className="text-center py-8 text-slate-400">
                <div className="text-4xl mb-2">🪑</div>
                <p className="text-sm">{wr.emptyQueue}</p>
              </div>
            ) : (
              <div className="space-y-2">
                {waitingQueue.map((patient, i) => (
                  <div key={patient.id} className={`flex items-center gap-3 p-3.5 rounded-xl border border-slate-100 hover:border-cyan-200 hover:bg-cyan-50/30 transition-all group ${isRTL ? "flex-row-reverse" : ""}`}>
                    <div className="flex-shrink-0 relative">
                      <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${AVATAR_COLORS[i % AVATAR_COLORS.length]} flex items-center justify-center text-white text-sm font-bold`}>
                        {getAvatar(patient.name)}
                      </div>
                      <span className="absolute -top-1.5 -left-1.5 w-5 h-5 bg-amber-400 text-white text-[9px] font-bold rounded-full flex items-center justify-center">
                        {i + 1}
                      </span>
                    </div>
                    <div className={`flex-1 min-w-0 ${isRTL ? "text-right" : ""}`}>
                      <p className="text-sm font-semibold text-slate-800">{patient.name}</p>
                      <p className="text-[10px] text-slate-400">
                        {t.treatmentNames[patient.treatmentKey as keyof typeof t.treatmentNames] || patient.treatmentKey}
                        {" · "}{wr.arrived} {patient.arrivedAt}
                      </p>
                    </div>
                    <div className={`flex items-center gap-2 flex-shrink-0 ${isRTL ? "flex-row-reverse" : ""}`}>
                      <span className="text-xs font-bold text-amber-600 bg-amber-50 px-2 py-1 rounded-lg">
                        {getWaitMinutes(patient.arrivedAt)} {wr.min}
                      </span>
                      <button onClick={() => removeFromQueue(patient.id)}
                        className="w-7 h-7 rounded-lg bg-slate-50 text-slate-400 hover:bg-rose-50 hover:text-rose-500 flex items-center justify-center transition-colors opacity-0 group-hover:opacity-100">
                        <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Add Walk-in Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={() => setShowModal(false)} />
          <div className={`relative bg-white rounded-2xl shadow-2xl w-full max-w-sm animate-modal overflow-hidden ${isRTL ? "text-right" : ""}`}>
            <div className="bg-gradient-to-r from-cyan-500 to-blue-600 px-6 py-4 flex items-center justify-between">
              <div className={`flex items-center gap-3 ${isRTL ? "flex-row-reverse" : ""}`}>
                <div className="w-8 h-8 rounded-xl bg-white/20 flex items-center justify-center text-lg">🚶</div>
                <h2 className="text-white font-bold text-sm">{wr.addWalkIn}</h2>
              </div>
              <button onClick={() => setShowModal(false)} className="w-7 h-7 rounded-lg bg-white/20 flex items-center justify-center text-white hover:bg-white/30 transition-all">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            <div className="p-5 space-y-4">
              <div>
                <label className={labelClass}>{wr.patientName} *</label>
                <input className={inputClass} value={form.name} onChange={e => setForm(p => ({ ...p, name: e.target.value }))} placeholder="Fatima Zahra El Idrissi" />
              </div>
              <div>
                <label className={labelClass}>{wr.phone}</label>
                <input className={inputClass} value={form.phone} onChange={e => setForm(p => ({ ...p, phone: e.target.value }))} placeholder="+212 6 XX XX XX XX" />
              </div>
              <div>
                <label className={labelClass}>{wr.treatment}</label>
                <select className={inputClass} value={form.treatmentKey} onChange={e => setForm(p => ({ ...p, treatmentKey: e.target.value }))}>
                  {TREATMENTS.map(tk => (
                    <option key={tk} value={tk}>{t.treatmentNames[tk as keyof typeof t.treatmentNames] || tk}</option>
                  ))}
                </select>
              </div>
            </div>
            <div className={`px-5 pb-5 flex gap-3 ${isRTL ? "flex-row-reverse" : ""}`}>
              <button onClick={() => setShowModal(false)} className="flex-1 py-2.5 rounded-xl border border-slate-200 text-sm font-semibold text-slate-600 hover:bg-slate-50 transition-all">
                {t.cancel}
              </button>
              <button onClick={addToQueue} className="flex-1 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white text-sm font-bold shadow-md shadow-cyan-200 hover:shadow-lg transition-all active:scale-95">
                {wr.addToQueue}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
