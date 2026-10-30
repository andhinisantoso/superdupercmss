"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useCallback } from "react";
import { AddClassDialog } from "./add-class-dialog";
import { RegisteredStudent } from "@/lib/types/schedule";

export function ScheduleFilters({ registeredStudents }: { registeredStudents: RegisteredStudent[] }) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const currentTab = searchParams.get("tab") || "upcoming";

  const createQueryString = useCallback(
    (name: string, value: string) => {
      const params = new URLSearchParams(searchParams.toString());
      params.set(name, value);
      if (!value) params.delete(name);
      return params.toString();
    },
    [searchParams]
  );

  const updateFilter = (key: string, value: string) => {
    router.push(`/schedule?${createQueryString(key, value)}`);
  };

  return (
    <section className="bg-card p-4 rounded-card shadow-card flex flex-wrap items-center justify-between gap-4 mb-6">
      <div className="flex bg-warm p-1 rounded-full gap-1">
        <button 
          onClick={() => updateFilter("tab", "upcoming")}
          className={`px-5 py-2 rounded-full font-extrabold text-xs transition-colors ${currentTab === "upcoming" ? "bg-card text-primary shadow-sm" : "text-muted-foreground hover:bg-black/5"}`}
        >
          Upcoming Schedule
        </button>
        <button 
          onClick={() => updateFilter("tab", "past")}
          className={`px-5 py-2 rounded-full font-extrabold text-xs transition-colors ${currentTab === "past" ? "bg-card text-primary shadow-sm" : "text-muted-foreground hover:bg-black/5"}`}
        >
          Past Schedule
        </button>
      </div>

      <div className="flex items-center gap-2.5 flex-1 max-w-[800px] flex-wrap justify-end">
        <div className="flex items-center gap-2 bg-warm border border-border rounded-xl px-3 py-2 flex-1 min-w-[200px]">
          <span className="text-muted-foreground">⌕</span>
          <input 
            type="text" 
            placeholder="Search class name, teacher, student..." 
            className="border-0 outline-none bg-transparent text-xs w-full text-ink"
            defaultValue={searchParams.get("q") || ""}
            onChange={(e) => updateFilter("q", e.target.value)}
          />
        </div>
        <select 
          className="border border-border bg-warm px-3 py-2 rounded-xl text-xs font-bold text-ink outline-none"
          defaultValue={searchParams.get("teacher") || "ALL"}
          onChange={(e) => updateFilter("teacher", e.target.value)}
        >
          <option value="ALL">All Teachers</option>
          <option value="Coach Alex">Coach Alex</option>
          <option value="Coach Sarah">Coach Sarah</option>
          <option value="Coach Ken">Coach Ken</option>
        </select>
        
        {/* Tombol Create New Class yang baru ditambahkan */}
        <AddClassDialog registeredStudents={registeredStudents} />
      </div>
    </section>
  );
}