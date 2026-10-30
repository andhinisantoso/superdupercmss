"use client";

import { useSearchParams, useRouter } from "next/navigation";
import { useState, useMemo } from "react";
import { ScheduleDay, RegisteredStudent, ClassSchedule } from "@/lib/types/schedule";
import { ScheduleSidebarForm } from "./schedule-sidebar-form";
import { Button } from "@/components/ui/button";

// Helper untuk mendapatkan hari Senin pada minggu dari tanggal tertentu
const getMonday = (d: Date) => {
  const date = new Date(d);
  const day = date.getDay();
  const diff = date.getDate() - day + (day === 0 ? -6 : 1); // Penyesuaian jika hari Minggu
  return new Date(date.setDate(diff));
};

export function ScheduleLayout({ 
  scheduleDays, 
  registeredStudents 
}: { 
  scheduleDays: ScheduleDay[];
  registeredStudents: RegisteredStudent[];
}) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const action = searchParams.get("action");
  const classId = searchParams.get("classId");
  
  // State untuk filter sidebar
  const [sidebarTab, setSidebarTab] = useState<"upcoming" | "past">("upcoming");
  
  // State untuk navigasi minggu (Default: Hari ini)
  const [currentDate, setCurrentDate] = useState(new Date());

  let selectedClass: ClassSchedule | null = null;
  if (classId) {
    for (const day of scheduleDays) {
      const found = day.classes.find(c => c.id === classId);
      if (found) { selectedClass = found; break; }
    }
  }

  // Generate 7 Hari (Senin - Minggu) berdasarkan currentDate
  const weekDays = useMemo(() => {
    const startOfWeek = getMonday(currentDate);
    return Array.from({ length: 7 }).map((_, i) => {
      const d = new Date(startOfWeek);
      d.setDate(d.getDate() + i);
      
      const dayName = new Intl.DateTimeFormat('en-GB', { weekday: 'long' }).format(d);
      const dateStr = new Intl.DateTimeFormat('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }).format(d);
      const fullString = `${dayName}, ${dateStr}`; // Format penyesuaian DB (ex: "Wednesday, 28 Oct 2026")

      // Cocokkan dengan data jadwal dari backend
      const existingData = scheduleDays.find(sd => sd.day === fullString);
      const isToday = d.toDateString() === new Date().toDateString();

      return {
        id: existingData?.id || `empty-${d.getTime()}`,
        dayName,
        dateStr,
        fullString,
        isToday,
        classes: existingData?.classes || []
      };
    });
  }, [currentDate, scheduleDays]);

  // Format teks rentang minggu untuk kalender header
  const weekRangeText = useMemo(() => {
    const start = weekDays[0];
    const end = weekDays[6];
    const startMonth = start.dateStr.split(' ')[1];
    const endMonth = end.dateStr.split(' ')[1];
    
    if (startMonth === endMonth) {
      return `${startMonth} ${start.dateStr.split(' ')[0]} - ${end.dateStr.split(' ')[0]}, ${start.dateStr.split(' ')[2]}`;
    }
    return `${startMonth} ${start.dateStr.split(' ')[0]} - ${endMonth} ${end.dateStr.split(' ')[0]}, ${end.dateStr.split(' ')[2]}`;
  }, [weekDays]);

  const prevWeek = () => {
    const newDate = new Date(currentDate);
    newDate.setDate(newDate.getDate() - 7);
    setCurrentDate(newDate);
  };

  const nextWeek = () => {
    const newDate = new Date(currentDate);
    newDate.setDate(newDate.getDate() + 7);
    setCurrentDate(newDate);
  };

  const setThisWeek = () => {
    setCurrentDate(new Date());
  };

  // Konfigurasi Grid Kalender (Jam 09:00 - 21:00)
  const START_HOUR = 9;
  const END_HOUR = 21;
  const HOUR_HEIGHT = 60; // Ukuran kotak agar ringkas
  const hours = Array.from({ length: END_HOUR - START_HOUR + 1 }, (_, i) => i + START_HOUR);

  const parseTime = (timeStr: string) => {
    if (!timeStr) return START_HOUR;
    const [h, m] = timeStr.split(':').map(Number);
    return h + m / 60;
  };

  // Tampilan Grid Utama (Kiri) - Selalu Render Senin - Minggu
  const renderMainGrid = () => (
    <div className="flex-1 bg-white rounded-[24px] shadow-card border border-border overflow-hidden flex flex-col">
      <div className="flex flex-1 overflow-x-auto overflow-y-auto max-h-[700px]">
        {/* Time Axis Column */}
        <div className="w-14 shrink-0 border-r border-border bg-white sticky left-0 z-30">
          <div className="h-14 border-b border-border bg-white"></div>
          <div className="relative mt-2">
            {hours.map((h) => (
              <div key={h} className="relative" style={{ height: `${HOUR_HEIGHT}px` }}>
                <span className="absolute -top-2 right-2 text-[10px] font-bold text-muted-foreground bg-white px-1">
                  {h.toString().padStart(2, '0')}:00
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Days Columns (7 Hari Pasti) */}
        <div className="flex flex-1 min-w-[700px]">
          {weekDays.map((day) => {
            return (
              <div key={day.id} className={`flex-1 border-r border-border relative min-w-[140px] ${day.isToday ? 'bg-primary/5' : ''}`}>
                {/* Day Header */}
                <div className={`h-14 border-b border-border sticky top-0 z-20 flex flex-col items-center justify-center ${day.isToday ? 'bg-primary/10' : 'bg-white'}`}>
                  <span className={`text-xs font-extrabold ${day.isToday ? 'text-primary' : 'text-ink'}`}>
                    {day.dayName.substring(0,3)}
                  </span>
                  <div className="flex items-center gap-1.5">
                    <span className={`text-[10px] font-semibold ${day.isToday ? 'text-primary' : 'text-muted-foreground'}`}>{day.dateStr.substring(0, 6)}</span>
                    {day.isToday && <span className="bg-primary text-white text-[8px] font-black px-1.5 py-0.5 rounded-md">TODAY</span>}
                  </div>
                </div>
                
                {/* Background Grid Lines */}
                <div className="absolute inset-0 top-14 pointer-events-none z-0 mt-2">
                  {hours.map(h => (
                    <div key={h} className="border-b border-border/40" style={{ height: `${HOUR_HEIGHT}px` }}></div>
                  ))}
                </div>

                {/* Class Cards */}
                <div className="absolute inset-0 top-14 z-10 mt-2">
                  {day.classes.map((cls) => {
                    const start = parseTime(cls.startTime);
                    const end = parseTime(cls.endTime);
                    const top = (start - START_HOUR) * HOUR_HEIGHT;
                    const height = (end - start) * HOUR_HEIGHT;
                    const isSelected = classId === cls.id;

                    return (
                      <div 
                        key={cls.id} 
                        onClick={() => router.push(`/schedule?classId=${cls.id}`)}
                        style={{ top: `${top}px`, height: `${height}px` }}
                        className={`absolute left-1 right-1 rounded-xl cursor-pointer border p-1.5 transition-all overflow-hidden flex flex-col justify-start ${
                          isSelected 
                            ? 'bg-[#4F46E5] text-white border-[#4F46E5] z-30 shadow-md ring-2 ring-[#4F46E5]/30' 
                            : 'bg-primary-soft border-primary/20 hover:border-primary text-ink z-10 hover:z-20'
                        }`}
                      >
                        <div className={`font-extrabold text-[10px] truncate leading-tight ${isSelected ? 'text-white' : 'text-primary'}`}>
                          {cls.code}
                        </div>
                        <div className={`text-[9px] truncate mt-0.5 font-semibold ${isSelected ? 'text-indigo-200' : 'text-muted-foreground'}`}>
                          {cls.teacher} · {cls.room}
                        </div>
                        <div className={`text-[9px] font-bold mt-0.5 ${isSelected ? 'text-indigo-100' : 'text-muted-foreground'}`}>
                          {cls.startTime} - {cls.endTime}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );

  // Tampilan Sidebar List (Kanan - Default bila tidak ada kelas terpilih)
  const renderSidebarList = () => {
    // Filter list berdasarkan tab yang dipilih di sidebar dari semua jadwal yang ada
    const filteredDays = scheduleDays.filter(d => d.type === sidebarTab);
    
    return (
      <div className="flex flex-col h-full bg-white rounded-[24px] shadow-card border border-border p-6">
        <h2 className="text-xl font-extrabold text-ink mb-3">Schedule List</h2>
        
        {/* Toggle Filter Upcoming / Past */}
        <div className="flex bg-warm p-1 rounded-full gap-1 mb-4 w-fit">
          <button 
            onClick={() => setSidebarTab("upcoming")} 
            className={`px-4 py-1.5 rounded-full font-extrabold text-[11px] transition-colors ${sidebarTab === "upcoming" ? "bg-card text-primary shadow-sm" : "text-muted-foreground hover:bg-black/5"}`}
          >
            Upcoming
          </button>
          <button 
            onClick={() => setSidebarTab("past")} 
            className={`px-4 py-1.5 rounded-full font-extrabold text-[11px] transition-colors ${sidebarTab === "past" ? "bg-card text-primary shadow-sm" : "text-muted-foreground hover:bg-black/5"}`}
          >
            Past
          </button>
        </div>

        <div className="flex flex-col gap-3 overflow-y-auto">
          {filteredDays.length === 0 && (
            <div className="text-xs text-muted-foreground text-center py-6">No {sidebarTab} schedules found.</div>
          )}
          {filteredDays.flatMap(d => d.classes).slice(0, 10).map(cls => (
            <div key={cls.id} className="p-3 border border-border rounded-xl hover:bg-warm cursor-pointer transition-colors" onClick={() => router.push(`/schedule?classId=${cls.id}`)}>
              <div className="font-bold text-sm text-ink">{cls.code}</div>
              <div className="text-xs text-muted-foreground mt-1 font-semibold">📅 {cls.date} · ⏰ {cls.startTime} - {cls.endTime}</div>
            </div>
          ))}
        </div>
      </div>
    );
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6 flex-wrap gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-ink">Class schedule</h1>
          <p className="text-sm text-muted-foreground">Manage time, teachers, and student placement without scheduling conflicts.</p>
        </div>
        <Button onClick={() => router.push("/schedule?action=new")} className="bg-[#4F46E5] hover:bg-[#4338CA] text-white rounded-xl px-6">
          + Add schedule
        </Button>
      </div>

      <div className="flex items-center justify-between flex-wrap gap-4 mb-6">
        <div className="flex items-center gap-3 bg-white p-2.5 rounded-2xl shadow-sm border border-border w-fit">
          <select className="bg-warm border-none rounded-lg px-3 py-1.5 text-xs font-bold outline-none cursor-pointer"><option>All teachers</option></select>
          <select className="bg-warm border-none rounded-lg px-3 py-1.5 text-xs font-bold outline-none cursor-pointer"><option>All classes</option></select>
        </div>

        {/* Weekly Navigator */}
        <div className="flex items-center gap-2">
          <Button variant="outline" onClick={setThisWeek} className="h-9 px-4 text-xs font-bold bg-white rounded-xl">Today</Button>
          <div className="flex items-center bg-white p-1 rounded-xl shadow-sm border border-border">
            <button onClick={prevWeek} className="w-8 h-8 rounded-lg flex items-center justify-center hover:bg-warm transition-colors font-bold text-muted-foreground">‹</button>
            <div className="px-3 text-[11px] font-extrabold text-ink flex items-center gap-1.5 min-w-[140px] justify-center">
              <span>📅</span> {weekRangeText}
            </div>
            <button onClick={nextWeek} className="w-8 h-8 rounded-lg flex items-center justify-center hover:bg-warm transition-colors font-bold text-muted-foreground">›</button>
          </div>
        </div>
      </div>

      <div className="flex flex-col xl:flex-row gap-6 items-stretch">
        {/* Main Grid View */}
        <div className="flex-1 w-full overflow-hidden">
          {renderMainGrid()}
        </div>

        {/* Dynamic Right Sidebar */}
        <div className="w-full xl:w-[380px] shrink-0">
          {(action === "new" || classId) 
            ? <ScheduleSidebarForm cls={selectedClass} registeredStudents={registeredStudents} />
            : renderSidebarList()
          }
        </div>
      </div>
    </div>
  );
}