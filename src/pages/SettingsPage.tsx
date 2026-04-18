import { useState } from "react";
import { useLang } from "../context/LangContext";
import { useData } from "../context/DataContext";
import { isSupabaseConfigured } from "../lib/supabase";

export default function SettingsPage() {
  const { t, isRTL } = useLang();
  const { isConnected } = useData();

  const [supabaseUrl, setSupabaseUrl] = useState(
    import.meta.env.VITE_SUPABASE_URL || ""
  );
  const [supabaseKey, setSupabaseKey] = useState(
    import.meta.env.VITE_SUPABASE_ANON_KEY || ""
  );
  const [showKey, setShowKey] = useState(false);
  const [saved, setSaved] = useState(false);
  const [tab, setTab] = useState<"supabase" | "clinic" | "notifications">("supabase");

  const [clinicName, setClinicName] = useState("DentaCare Pro");
  const [clinicAddress, setClinicAddress] = useState("123 Rue Mohammed V, Casablanca");
  const [clinicPhone, setClinicPhone] = useState("+212 5 22 XX XX XX");
  const [clinicEmail, setClinicEmail] = useState("contact@dentacare.ma");

  const handleSaveSupabase = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  const inputClass = `w-full h-10 px-3 border border-slate-200 rounded-xl text-sm text-slate-700 outline-none focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20 transition-all bg-white font-mono ${isRTL ? "text-right" : ""}`;
  const labelClass = `block text-xs font-semibold text-slate-500 mb-1.5 ${isRTL ? "text-right" : ""}`;

  const tabs = [
    { key: "supabase", label: "Supabase", icon: "🗄️" },
    { key: "clinic", label: "Clinique", icon: "🏥" },
    { key: "notifications", label: "Notifications", icon: "🔔" },
  ] as const;

  return (
    <div className="space-y-5 max-w-3xl">
      {/* Tab Nav */}
      <div className={`flex items-center gap-1 bg-white border border-slate-200 rounded-2xl p-1.5 ${isRTL ? "flex-row-reverse" : ""}`}>
        {tabs.map((tb) => (
          <button key={tb.key} onClick={() => setTab(tb.key)}
            className={`flex-1 flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl text-sm font-semibold transition-all ${tab === tb.key ? "bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-sm" : "text-slate-500 hover:text-slate-700 hover:bg-slate-50"}`}>
            <span>{tb.icon}</span>
            <span>{tb.label}</span>
          </button>
        ))}
      </div>

      {/* Supabase Tab */}
      {tab === "supabase" && (
        <div className="space-y-4">
          {/* Status Banner */}
          <div className={`flex items-center gap-3 p-4 rounded-2xl border ${isConnected ? "bg-emerald-50 border-emerald-200" : isSupabaseConfigured ? "bg-amber-50 border-amber-200" : "bg-slate-50 border-slate-200"} ${isRTL ? "flex-row-reverse" : ""}`}>
            <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${isConnected ? "bg-emerald-100" : isSupabaseConfigured ? "bg-amber-100" : "bg-slate-100"}`}>
              {isConnected ? "✅" : isSupabaseConfigured ? "⏳" : "❌"}
            </div>
            <div className={isRTL ? "text-right" : ""}>
              <p className={`text-sm font-bold ${isConnected ? "text-emerald-700" : isSupabaseConfigured ? "text-amber-700" : "text-slate-600"}`}>
                {isConnected ? "Connecté à Supabase" : isSupabaseConfigured ? "Configuration en cours..." : "Non connecté — Mode local"}
              </p>
              <p className={`text-xs mt-0.5 ${isConnected ? "text-emerald-600" : isSupabaseConfigured ? "text-amber-600" : "text-slate-400"}`}>
                {isConnected ? "Les données sont synchronisées avec votre base Supabase" : isSupabaseConfigured ? "Vérifiez vos clés API" : "Les données sont sauvegardées localement dans le navigateur"}
              </p>
            </div>
          </div>

          {/* Instructions */}
          <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl border border-blue-100 p-5">
            <div className={`flex items-center gap-2 mb-3 ${isRTL ? "flex-row-reverse" : ""}`}>
              <span className="text-lg">📋</span>
              <h3 className="text-sm font-bold text-slate-700">Comment connecter Supabase</h3>
            </div>
            <ol className={`space-y-2 text-xs text-slate-600 ${isRTL ? "text-right" : ""}`}>
              <li className={`flex items-start gap-2 ${isRTL ? "flex-row-reverse" : ""}`}>
                <span className="w-5 h-5 rounded-full bg-blue-500 text-white text-[10px] flex items-center justify-center flex-shrink-0 mt-0.5 font-bold">1</span>
                <span>Allez sur <a href="https://supabase.com" target="_blank" rel="noreferrer" className="text-blue-600 font-semibold underline">supabase.com</a> et créez un projet gratuit</span>
              </li>
              <li className={`flex items-start gap-2 ${isRTL ? "flex-row-reverse" : ""}`}>
                <span className="w-5 h-5 rounded-full bg-blue-500 text-white text-[10px] flex items-center justify-center flex-shrink-0 mt-0.5 font-bold">2</span>
                <span>Dans votre projet → <strong>Settings → API</strong> → copiez l'URL et la clé anon</span>
              </li>
              <li className={`flex items-start gap-2 ${isRTL ? "flex-row-reverse" : ""}`}>
                <span className="w-5 h-5 rounded-full bg-blue-500 text-white text-[10px] flex items-center justify-center flex-shrink-0 mt-0.5 font-bold">3</span>
                <span>Dans le <strong>SQL Editor</strong> de Supabase, exécutez le script SQL disponible dans <code className="bg-white px-1 rounded">src/lib/supabase.ts</code></span>
              </li>
              <li className={`flex items-start gap-2 ${isRTL ? "flex-row-reverse" : ""}`}>
                <span className="w-5 h-5 rounded-full bg-blue-500 text-white text-[10px] flex items-center justify-center flex-shrink-0 mt-0.5 font-bold">4</span>
                <span>Ajoutez les clés dans le fichier <code className="bg-white px-1 rounded">.env</code> à la racine du projet, puis redémarrez</span>
              </li>
            </ol>
          </div>

          {/* .env preview */}
          <div className="bg-slate-900 rounded-2xl p-5 font-mono text-sm">
            <div className={`flex items-center justify-between mb-3 ${isRTL ? "flex-row-reverse" : ""}`}>
              <span className="text-slate-400 text-xs font-sans">📄 .env</span>
              <div className="flex gap-1.5">
                <div className="w-2.5 h-2.5 rounded-full bg-rose-500" />
                <div className="w-2.5 h-2.5 rounded-full bg-amber-500" />
                <div className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
              </div>
            </div>
            <p className="text-slate-400 text-xs"># Copiez et remplissez ces variables</p>
            <p className="text-cyan-400 mt-1">VITE_SUPABASE_URL<span className="text-white">=</span><span className="text-emerald-400">https://xxxxxxxxxxxx.supabase.co</span></p>
            <p className="text-cyan-400">VITE_SUPABASE_ANON_KEY<span className="text-white">=</span><span className="text-emerald-400">eyJhbGciOiJIUzI1NiIsInR5cCI6...</span></p>
          </div>

          {/* Form */}
          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6 space-y-4">
            <h3 className={`text-sm font-bold text-slate-700 ${isRTL ? "text-right" : ""}`}>Configuration actuelle</h3>
            <div>
              <label className={labelClass}>VITE_SUPABASE_URL</label>
              <input className={inputClass} value={supabaseUrl} onChange={(e) => setSupabaseUrl(e.target.value)} placeholder="https://xxxxxxxxxxxx.supabase.co" />
            </div>
            <div>
              <label className={labelClass}>VITE_SUPABASE_ANON_KEY</label>
              <div className="relative">
                <input className={`${inputClass} pr-10`} type={showKey ? "text" : "password"} value={supabaseKey} onChange={(e) => setSupabaseKey(e.target.value)} placeholder="eyJhbGciOiJIUzI1NiIsInR5cCI6..." />
                <button onClick={() => setShowKey(!showKey)} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 transition-colors">
                  {showKey ? (
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" />
                    </svg>
                  ) : (
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                    </svg>
                  )}
                </button>
              </div>
            </div>
            <p className={`text-xs text-amber-600 bg-amber-50 rounded-xl px-3 py-2 border border-amber-100 ${isRTL ? "text-right" : ""}`}>
              ⚠️ Pour appliquer les changements, mettez à jour le fichier <code>.env</code> et redémarrez l'application.
            </p>
            <button onClick={handleSaveSupabase}
              className={`w-full py-2.5 rounded-xl font-semibold text-sm transition-all ${saved ? "bg-emerald-500 text-white" : "bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-md shadow-cyan-200 hover:shadow-lg active:scale-95"}`}>
              {saved ? "✅ Instructions copiées!" : "Voir les instructions"}
            </button>
          </div>

          {/* SQL Schema */}
          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6">
            <h3 className={`text-sm font-bold text-slate-700 mb-3 ${isRTL ? "text-right" : ""}`}>📊 Schéma SQL à exécuter dans Supabase</h3>
            <div className="bg-slate-900 rounded-xl p-4 overflow-x-auto">
              <pre className="text-xs text-emerald-400 font-mono whitespace-pre">{`-- Tables pour DentaCare Pro
create table patients (
  id bigint generated by default as identity primary key,
  name text not null,
  phone text,
  age integer,
  "treatmentKey" text,
  "lastVisitKey" text default 'today',
  status text default 'New',
  avatar text,
  "totalSpent" numeric default 0,
  visits integer default 0,
  created_at timestamptz default now()
);

create table appointments (
  id bigint generated by default as identity primary key,
  patient text not null,
  time text,
  duration integer default 30,
  "treatmentKey" text,
  doctor text,
  status text default 'confirmed',
  avatar text,
  room text,
  phone text,
  created_at timestamptz default now()
);

create table doctors (
  id bigint generated by default as identity primary key,
  name text not null,
  "specialtyKey" text,
  patients integer default 0,
  rating numeric default 5.0,
  avatar text,
  color text,
  appointments integer default 0,
  created_at timestamptz default now()
);

create table invoices (
  id bigint generated by default as identity primary key,
  patient text not null,
  "treatmentKey" text,
  amount numeric default 0,
  date text,
  status text default 'pending',
  doctor text,
  created_at timestamptz default now()
);

-- Policies (allow all for dev)
alter table patients enable row level security;
alter table appointments enable row level security;
alter table doctors enable row level security;
alter table invoices enable row level security;

create policy "Allow all" on patients for all using (true) with check (true);
create policy "Allow all" on appointments for all using (true) with check (true);
create policy "Allow all" on doctors for all using (true) with check (true);
create policy "Allow all" on invoices for all using (true) with check (true);`}</pre>
            </div>
          </div>
        </div>
      )}

      {/* Clinic Tab */}
      {tab === "clinic" && (
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6 space-y-4">
          <h3 className={`text-sm font-bold text-slate-700 ${isRTL ? "text-right" : ""}`}>🏥 Informations de la clinique</h3>
          <div>
            <label className={`${labelClass} font-mono`}>Nom de la clinique</label>
            <input className={inputClass.replace("font-mono", "")} value={clinicName} onChange={(e) => setClinicName(e.target.value)} />
          </div>
          <div>
            <label className={labelClass}>Adresse</label>
            <input className={inputClass.replace("font-mono", "")} value={clinicAddress} onChange={(e) => setClinicAddress(e.target.value)} />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className={labelClass}>Téléphone</label>
              <input className={inputClass.replace("font-mono", "")} value={clinicPhone} onChange={(e) => setClinicPhone(e.target.value)} />
            </div>
            <div>
              <label className={labelClass}>Email</label>
              <input className={inputClass.replace("font-mono", "")} value={clinicEmail} onChange={(e) => setClinicEmail(e.target.value)} />
            </div>
          </div>
          <button className="w-full py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white text-sm font-semibold shadow-md shadow-cyan-200 hover:shadow-lg transition-all active:scale-95">
            {t.save}
          </button>
        </div>
      )}

      {/* Notifications Tab */}
      {tab === "notifications" && (
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6 space-y-4">
          <h3 className={`text-sm font-bold text-slate-700 ${isRTL ? "text-right" : ""}`}>🔔 Préférences de notifications</h3>
          {[
            { label: "Nouveau rendez-vous", desc: "Recevoir une notification pour chaque nouveau RDV", def: true },
            { label: "Rappel RDV (24h avant)", desc: "Envoyer un rappel automatique aux patients", def: true },
            { label: "Paiement reçu", desc: "Notification à chaque paiement enregistré", def: true },
            { label: "RDV annulé", desc: "Alerte en cas d'annulation de rendez-vous", def: false },
            { label: "Rapport hebdomadaire", desc: "Résumé des statistiques chaque lundi", def: false },
          ].map((notif, i) => {
            const [active, setActive] = useState(notif.def);
            return (
              <div key={i} className={`flex items-center justify-between p-4 rounded-xl border border-slate-100 hover:bg-slate-50 transition-all ${isRTL ? "flex-row-reverse" : ""}`}>
                <div className={isRTL ? "text-right" : ""}>
                  <p className="text-sm font-semibold text-slate-700">{notif.label}</p>
                  <p className="text-xs text-slate-400 mt-0.5">{notif.desc}</p>
                </div>
                <button onClick={() => setActive(!active)}
                  className={`relative w-11 h-6 rounded-full transition-all flex-shrink-0 ${active ? "bg-gradient-to-r from-cyan-500 to-blue-600" : "bg-slate-200"}`}>
                  <div className={`absolute top-0.5 w-5 h-5 bg-white rounded-full shadow-sm transition-all duration-200 ${active ? (isRTL ? "left-0.5" : "right-0.5") : (isRTL ? "right-0.5" : "left-0.5")}`} />
                </button>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
