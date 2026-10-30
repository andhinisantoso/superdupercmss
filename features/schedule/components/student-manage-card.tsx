"use client";

import { useState, useTransition } from "react";
import { EnrolledStudent } from "@/lib/types/schedule";
import { updateStudentAction, removeStudentAction } from "@/server/actions/schedule";
import { Button } from "@/components/ui/button";
import type { FormState } from "@/lib/types/forms";

export function StudentManageCard({ 
  student, 
  classId,
  courses,
  lessons
}: { 
  student: EnrolledStudent, 
  classId: string,
  courses: string[],
  lessons: string[]
}) {
  const [isPending, startTransition] = useTransition();
  const [actionError, setActionError] = useState("");

  const handleUpdate = (field: "name" | "course" | "lesson" | "attendance" | "driveLink" | "notes", value: string) => {
    startTransition(async () => {
      const formData = new FormData();
      formData.append("classId", classId);
      formData.append("studentId", student.id);
      formData.append("field", field);
      formData.append("value", value);
      const result: FormState = await updateStudentAction(formData);
      setActionError(result.status === "error" ? result.message ?? "Failed to update student." : "");
    });
  };

  const handleRemove = () => {
    if(confirm("Remove this student from class?")) {
      startTransition(async () => {
        const result = await removeStudentAction(classId, student.id);
        setActionError(result.status === "error" ? result.message ?? "Failed to remove student." : "");
      });
    }
  };

  const getAttendStyle = (att: string) => {
    if(att === "Present") return "bg-success-soft text-success-ink";
    if(att === "Absent") return "bg-danger-soft text-red-700";
    return "bg-warning-soft text-amber-700";
  };

  return (
    <div className={`bg-card rounded-3xl p-5 border border-border shadow-sm transition-opacity ${isPending ? 'opacity-50' : 'opacity-100'}`}>
      <div className="flex justify-between items-center mb-3.5 border-b border-border pb-3">
        <div className="flex items-center gap-2.5">
          <span className="font-extrabold text-[15px] text-ink">{student.name}</span>
          <span className={`px-2.5 py-1 rounded-full text-[11px] font-extrabold ${getAttendStyle(student.attendance)}`}>
            {student.attendance}
          </span>
        </div>
        <Button type="button" disabled={isPending} variant="ghost" className="text-red-600 bg-danger-soft hover:bg-red-100 hover:text-red-700 h-auto py-1.5 px-3 text-[11px] font-bold rounded-lg" onClick={handleRemove}>
          ✕ Remove Student
        </Button>
      </div>

      {actionError && <p role="alert" className="mb-3 text-xs font-semibold text-red-600">{actionError}</p>}

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 mb-3">
        <div className="flex flex-col gap-1">
          <label className="text-[11px] font-extrabold text-muted-foreground uppercase tracking-wide">Student Name</label>
          <input type="text" className="bg-warm border border-border rounded-xl px-3 py-2 text-xs font-semibold outline-none focus:border-primary focus:bg-white" defaultValue={student.name} onBlur={(e) => handleUpdate("name", e.target.value)} />
        </div>
        <div className="flex flex-col gap-1">
          <label className="text-[11px] font-extrabold text-muted-foreground uppercase tracking-wide">Course</label>
          <select className="bg-warm border border-border rounded-xl px-3 py-2 text-xs font-semibold outline-none focus:border-primary focus:bg-white" defaultValue={student.course} onChange={(e) => handleUpdate("course", e.target.value)}>
            {courses.map(c => <option key={c} value={c}>{c}</option>)}
          </select>
        </div>
        <div className="flex flex-col gap-1">
          <label className="text-[11px] font-extrabold text-muted-foreground uppercase tracking-wide">Attendance Status</label>
          <select className="bg-warm border border-border rounded-xl px-3 py-2 text-xs font-semibold outline-none focus:border-primary focus:bg-white" defaultValue={student.attendance} onChange={(e) => handleUpdate("attendance", e.target.value)}>
            <option value="Present">Present</option>
            <option value="Absent">Absent</option>
            <option value="Reschedule">Reschedule</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 mb-3">
        <div className="flex flex-col gap-1">
          <label className="text-[11px] font-extrabold text-muted-foreground uppercase tracking-wide">Lesson Title</label>
          <select className="bg-warm border border-border rounded-xl px-3 py-2 text-xs font-semibold outline-none focus:border-primary focus:bg-white" defaultValue={student.lesson} onChange={(e) => handleUpdate("lesson", e.target.value)}>
            {lessons.map(l => <option key={l} value={l}>{l}</option>)}
          </select>
        </div>
        <div className="flex flex-col gap-1">
          <label className="text-[11px] font-extrabold text-muted-foreground uppercase tracking-wide">Google Drive Link</label>
          <div className="flex gap-1.5">
            <input type="text" className="flex-1 bg-warm border border-border rounded-xl px-3 py-2 text-xs font-semibold outline-none focus:border-primary focus:bg-white" defaultValue={student.driveLink} onBlur={(e) => handleUpdate("driveLink", e.target.value)} />
            <a href={student.driveLink} target="_blank" rel="noreferrer" className="bg-blue-soft text-blue-700 px-3 py-2 rounded-xl font-extrabold text-xs flex items-center justify-center">📁 Open</a>
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-1">
        <label className="text-[11px] font-extrabold text-muted-foreground uppercase tracking-wide">Teacher Notes / Remarks</label>
        <input type="text" className="bg-warm border border-border rounded-xl px-3 py-2 text-xs font-semibold outline-none focus:border-primary focus:bg-white w-full" defaultValue={student.notes} placeholder="Enter session notes..." onBlur={(e) => handleUpdate("notes", e.target.value)} />
      </div>

      <div className="mt-2.5 text-[11px] text-muted-foreground font-semibold">
        Remaining Credits: <b className="text-ink">{student.creditLeft} credits</b>
      </div>
    </div>
  );
}