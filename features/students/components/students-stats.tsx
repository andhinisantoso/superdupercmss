import { StudentsStats } from "@/lib/types/students";

export function StudentsStatsBar({ stats }: { stats: StudentsStats }) {
  const cards = [
    {
      label: "Total Enrolled",
      value: stats.totalEnrolled,
      icon: "🎓",
      iconClass: "bg-primary/10 text-primary",
    },
    {
      label: "Active Learning",
      value: stats.activeLearning,
      icon: "⚡",
      iconClass: "bg-success-soft text-success-ink",
    },
    {
      label: "Students Below 3 Credits",
      value: stats.studentsLowOnCredits,
      icon: "⚠️",
      iconClass: "bg-warning-soft text-amber-700",
    },
    {
      label: "Active Programs",
      value: stats.activePrograms,
      icon: "📚",
      iconClass: "bg-purple-100 text-purple-700",
    },
  ];

  return (
    <div className="mb-5 grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
      {cards.map((card) => (
        <div
          key={card.label}
          className="flex min-w-0 items-center gap-3 rounded-2xl border border-border bg-card p-4 shadow-card sm:p-5"
        >
          <div className={`grid h-11 w-11 shrink-0 place-items-center rounded-xl text-lg ${card.iconClass}`}>
            {card.icon}
          </div>
          <div className="min-w-0">
            <div className="text-lg font-extrabold leading-tight text-ink">{card.value}</div>
            <div className="mt-1 text-[11px] font-bold leading-snug text-muted-foreground">{card.label}</div>
          </div>
        </div>
      ))}
    </div>
  );
}