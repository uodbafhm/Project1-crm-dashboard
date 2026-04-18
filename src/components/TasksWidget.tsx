import { useState } from "react";
import { tasks as initialTasks } from "../data/mockData";
import { CheckCircle2, Circle, ChevronRight, Flag } from "lucide-react";

const priorityConfig: Record<string, { color: string; label: string }> = {
  high: { color: "text-rose-500", label: "Urgent" },
  medium: { color: "text-amber-500", label: "Normal" },
  low: { color: "text-slate-400", label: "Bas" },
};

export default function TasksWidget() {
  const [tasks, setTasks] = useState(initialTasks);

  const toggle = (id: number) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t))
    );
  };

  const doneCount = tasks.filter((t) => t.done).length;
  const progress = Math.round((doneCount / tasks.length) * 100);

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-100 hover:shadow-md transition-all">
      <div className="flex items-center justify-between px-6 py-5 border-b border-slate-100">
        <div>
          <h3 className="text-base font-bold text-slate-900">Mes Tâches</h3>
          <p className="text-sm text-slate-500 mt-0.5">{doneCount}/{tasks.length} complétées</p>
        </div>
        <button className="flex items-center gap-1.5 text-sm font-semibold text-violet-600 hover:text-violet-700 transition-colors">
          Voir tout <ChevronRight className="w-4 h-4" />
        </button>
      </div>

      {/* Progress bar */}
      <div className="px-6 py-3 border-b border-slate-50">
        <div className="flex items-center justify-between mb-1.5">
          <span className="text-xs text-slate-500 font-medium">Progression</span>
          <span className="text-xs font-bold text-violet-600">{progress}%</span>
        </div>
        <div className="w-full bg-slate-100 rounded-full h-2">
          <div
            className="h-2 rounded-full bg-gradient-to-r from-violet-500 to-indigo-500 transition-all duration-500"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      <div className="p-4 space-y-1">
        {tasks.map((task) => {
          const priority = priorityConfig[task.priority];
          return (
            <div
              key={task.id}
              onClick={() => toggle(task.id)}
              className={`flex items-start gap-3 p-3 rounded-xl cursor-pointer transition-all group ${
                task.done ? "opacity-50" : "hover:bg-slate-50"
              }`}
            >
              <div className={`mt-0.5 transition-all group-hover:scale-110 ${task.done ? "text-emerald-500" : "text-slate-300"}`}>
                {task.done ? (
                  <CheckCircle2 className="w-5 h-5" />
                ) : (
                  <Circle className="w-5 h-5" />
                )}
              </div>
              <div className="flex-1 min-w-0">
                <p className={`text-sm font-medium transition-all ${task.done ? "line-through text-slate-400" : "text-slate-700"}`}>
                  {task.text}
                </p>
                <div className="flex items-center gap-2 mt-1">
                  <span className="text-xs text-slate-400">{task.due}</span>
                  <span className={`text-xs font-semibold ${priority.color} flex items-center gap-1`}>
                    <Flag className="w-3 h-3" />
                    {priority.label}
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
