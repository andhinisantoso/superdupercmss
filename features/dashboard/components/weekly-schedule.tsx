import { Card } from "@/components/ui/card";
import { DailySchedule } from "@/lib/types/dashboard";
import Link from "next/link";

export function WeeklySchedule({ schedule }: { schedule: DailySchedule[] }) {
  const getSlotStyle = (type: string) => {
    switch (type) {
      case "regular":
        return "border-l-primary bg-primary-soft";
      case "advanced":
        return "border-l-[#133242] bg-[#E2EBEF]";
      case "special":
        return "border-l-[#F4B73D] bg-orange-soft";
      default:
        return "border-l-border bg-warm";
    }
  };

  return (
    <Card className="flex flex-col p-5 mb-5 overflow-hidden">
      <div className="flex items-start justify-between mb-4">
        <div>
          <h3 className="text-sm font-extrabold text-ink">Weekly Schedule</h3>
          <div className="mt-1 text-[11px] text-muted-foreground">Classes & time slots from Monday through Sunday</div>
        </div>
        <Link href="/schedule" className="text-[11px] font-extrabold text-primary hover:underline">
          Manage Schedule →
        </Link>
      </div>

      <div className="flex gap-3 overflow-x-auto pb-4 pt-1 snap-x">
        {schedule.map((day) => (
          <div 
            key={`${day.day}-${day.date}`} 
            className={`min-w-[150px] flex-1 rounded-2xl border p-3 snap-start ${
              day.isToday ? 'border-primary bg-[#F0F9F8]' : 'border-[#EDF1F1] bg-[#F8FAFA]'
            }`}
          >
            <div className="flex items-center gap-1.5 border-b border-[#E5EBEB] pb-3 mb-3 relative">
              <span className="text-[11px] font-extrabold tracking-wide text-[#718087]">{day.day}</span>
              <strong className="text-xl font-bold text-ink">{day.date}</strong>
              {day.isToday && (
                <span className="ml-auto rounded-md bg-primary-soft px-1.5 py-1 text-[9px] font-extrabold text-primary">
                  TODAY
                </span>
              )}
            </div>

            <div className="flex flex-col gap-2.5 min-h-[160px]">
              {day.slots.length === 0 ? (
                <div className="text-[10px] font-semibold text-[#9AA5A9] text-center py-10">No Classes</div>
              ) : (
                day.slots.map((slot) => (
                  <div key={slot.id} className={`flex flex-col gap-1 rounded-xl border-l-4 p-2.5 ${getSlotStyle(slot.type)}`}>
                    <b className="text-[10px] font-semibold tracking-wide text-[#53656B]">{slot.time}</b>
                    <span className="text-[11px] font-extrabold leading-snug text-ink">{slot.title}</span>
                    <small className="text-[10px] leading-tight text-[#6B7A80]">{slot.location} · {slot.coach}</small>
                  </div>
                ))
              )}
            </div>
          </div>
        ))}
      </div>

      <div className="flex flex-wrap gap-4 pt-2 text-[11px] font-semibold text-[#748188]">
        <span className="flex items-center gap-1.5">
          <div className="h-2 w-2 rounded-[3px] bg-primary" /> Regular Classes
        </span>
        <span className="flex items-center gap-1.5">
          <div className="h-2 w-2 rounded-[3px] bg-[#133242]" /> Advanced Tracks
        </span>
        <span className="flex items-center gap-1.5">
          <div className="h-2 w-2 rounded-[3px] bg-[#F4B73D]" /> Special Workshops
        </span>
      </div>
    </Card>
  );
}