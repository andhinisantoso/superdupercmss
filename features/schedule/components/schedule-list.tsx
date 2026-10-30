import Link from "next/link";
import { ScheduleDay } from "@/lib/types/schedule";
import { Badge } from "@/components/ui/badge";

export function ScheduleList({ days }: { days: ScheduleDay[] }) {
  if (days.length === 0) {
    return (
      <div className="bg-card text-center text-muted-foreground p-10 rounded-card shadow-sm">
        No schedules found for this view.
      </div>
    );
  }

  return (
    <div className="space-y-7">
      {days.map((day) => (
        <div key={day.id}>
          <div className="flex items-center gap-3 mb-3 border-b-2 border-border pb-2">
            <h3 className="text-[15px] font-extrabold text-ink">{day.day}</h3>
            <Badge className="bg-teal-soft text-teal font-extrabold">{day.classes.length} Classes</Badge>
          </div>
          
          <div className="flex flex-col gap-3.5">
            {day.classes.map((cls) => {
              const isCompleted = cls.status === "Completed";
              const isOngoing = cls.status === "Ongoing";

              return (
                <div key={cls.id} className="bg-card rounded-card border border-border p-5 shadow-sm hover:border-primary hover:shadow-md transition-all">
                  <div className="grid grid-cols-1 md:grid-cols-[1.5fr_1.2fr_1.2fr_1fr_1fr_130px] items-center gap-3">
                    <div className="font-extrabold text-sm text-ink">{cls.code}</div>
                    <div className="text-xs font-bold text-ink">📅 {cls.date} · ⏰ {cls.startTime} - {cls.endTime}</div>
                    <div className="text-xs font-bold text-gray-700 flex items-center gap-2">
                      <div className="w-6 h-6 rounded-full bg-blue-soft text-blue-700 text-[10px] font-black grid place-items-center">
                        {cls.teacher.substring(6, 8).toUpperCase()}
                      </div>
                      <span>{cls.teacher}</span>
                    </div>
                    <div className="text-xs font-extrabold text-muted-foreground">👥 {cls.students.length} Students</div>
                    <div>
                      <Badge tone={isCompleted ? "success" : isOngoing ? "warning" : "info"}>
                        {cls.status}
                      </Badge>
                    </div>
                    <div>
                      <Link href={`/schedule?classId=${cls.id}`} className="inline-block bg-primary-soft text-primary px-4 py-2 rounded-xl text-xs font-extrabold hover:bg-primary hover:text-white transition-colors">
                        Manage Class
                      </Link>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
}