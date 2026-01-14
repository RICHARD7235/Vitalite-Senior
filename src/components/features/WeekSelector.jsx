import { memo } from "react";

export const WeekSelector = memo(({ weeks, activeWeek, onSelectWeek }) => {
  return (
    <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
      {weeks.map((week, index) => {
        const isActive = activeWeek === index;
        return (
          <button
            key={week.id}
            onClick={() => onSelectWeek(index)}
            className={`flex-shrink-0 px-5 py-3 rounded-2xl text-sm font-bold border-2 transition-all duration-200
              ${
                isActive
                  ? "bg-emerald-600 border-emerald-600 text-white shadow-lg scale-105"
                  : "bg-white border-slate-200 text-slate-500 hover:border-emerald-300 hover:text-emerald-600"
              }`}
            aria-pressed={isActive}
          >
            Semaine {week.id}
          </button>
        );
      })}
    </div>
  );
});

WeekSelector.displayName = "WeekSelector";
