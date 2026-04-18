import { activities } from "../data/mockData";
import { Phone, CheckCircle2, Mail, Calendar, FileText, PlusCircle, ChevronRight } from "lucide-react";

const iconMap: Record<string, any> = {
  call: Phone,
  deal: CheckCircle2,
  email: Mail,
  meeting: Calendar,
  note: FileText,
  new: PlusCircle,
};

export default function ActivityFeed() {
  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-100 hover:shadow-md transition-all">
      <div className="flex items-center justify-between px-6 py-5 border-b border-slate-100">
        <div>
          <h3 className="text-base font-bold text-slate-900">Activité Récente</h3>
          <p className="text-sm text-slate-500 mt-0.5">Dernières actions</p>
        </div>
        <button className="flex items-center gap-1.5 text-sm font-semibold text-violet-600 hover:text-violet-700 transition-colors">
          Tout voir <ChevronRight className="w-4 h-4" />
        </button>
      </div>

      <div className="p-4">
        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-[23px] top-2 bottom-2 w-px bg-slate-100" />

          <div className="space-y-1">
            {activities.map((activity) => {
              const Icon = iconMap[activity.type] || PlusCircle;
              return (
                <div key={activity.id} className="flex gap-3 p-2 rounded-xl hover:bg-slate-50 transition-all cursor-pointer group">
                  <div className={`relative z-10 w-9 h-9 rounded-xl ${activity.color} flex items-center justify-center shadow-sm flex-shrink-0 group-hover:scale-105 transition-transform`}>
                    <Icon className="w-4 h-4 text-white" />
                  </div>
                  <div className="flex-1 min-w-0 pt-0.5">
                    <p className="text-sm text-slate-700 font-medium leading-snug group-hover:text-slate-900 transition-colors">
                      {activity.text}
                    </p>
                    <p className="text-xs text-slate-400 mt-0.5">{activity.time}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
