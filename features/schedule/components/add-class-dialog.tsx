"use client";

import { useState, useTransition } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { IDLE_FORM_STATE } from "@/lib/types/forms";
import type { FormState } from "@/lib/types/forms";
import { saveClassAction } from "@/server/actions/schedule";
import { RegisteredStudent } from "@/lib/types/schedule";
import { courseOptions, lessonOptions } from "@/server/data/schedule-seed";

interface StudentRow {
  localId: string;
  studentId: string;
  course: string;
  lesson: string;
}

const initialStudents: StudentRow[] = [
  { localId: "initial", studentId: "", course: "", lesson: "" },
];

export function AddClassDialog({ registeredStudents }: { registeredStudents: RegisteredStudent[] }) {
  const [open, setOpen] = useState(false);
  const [state, setState] = useState<FormState>(IDLE_FORM_STATE);
  const [isPending, startTransition] = useTransition();
  const [students, setStudents] = useState<StudentRow[]>(initialStudents);

  const addStudentRow = () => {
    setStudents((current) => [...current, { localId: crypto.randomUUID(), studentId: "", course: "", lesson: "" }]);
  };

  const removeStudentRow = (id: string) => {
    setStudents((current) => current.filter((student) => student.localId !== id));
  };

  const updateStudentRow = (id: string, field: keyof StudentRow, value: string) => {
    setStudents((current) => current.map((student) => {
      if (student.localId === id) {
        const updated = { ...student, [field]: value };
        if (field === "studentId" && value) {
          const matched = registeredStudents.find(rs => rs.id === value);
          if (matched) {
            updated.course = matched.defaultCourse;
            updated.lesson = matched.lastLesson || "Lesson 1: Introduction";
          }
        }
        return updated;
      }
      return student;
    }));
  };

  const handleSubmit = (formData: FormData) => {
    startTransition(async () => {
      const nextState = await saveClassAction(state, formData);
      setState(nextState);
      if (nextState.status === "success") {
        setOpen(false);
        setStudents(initialStudents);
        setState(IDLE_FORM_STATE);
      }
    });
  };

  const handleOpenChange = (nextOpen: boolean) => {
    setOpen(nextOpen);
    if (!nextOpen) {
      setState(IDLE_FORM_STATE);
    }
  };

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogTrigger asChild>
        <Button className="bg-primary text-white hover:bg-primary/90 rounded-xl font-extrabold text-xs px-5 py-2.5 h-auto">
          <span>+</span> Create New Class
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-3xl rounded-[24px] p-7 max-h-[90vh] overflow-y-auto">
        <DialogHeader className="border-b border-border pb-3.5 mb-4">
          <DialogTitle className="text-lg font-extrabold text-ink">Schedule New Class</DialogTitle>
        </DialogHeader>

        <form action={handleSubmit} className="flex flex-col gap-5">
          {/* CLASS DETAILS */}
          <div className="bg-warm p-5 rounded-2xl border border-border">
            <h4 className="text-sm font-extrabold text-ink mb-3.5">Class Details</h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="flex flex-col gap-1">
                <label className="text-[11px] font-extrabold text-muted-foreground uppercase">Class Code / Name *</label>
                <Input name="code" required placeholder="e.g. Lab 2 - Web Dev" className="bg-white rounded-xl" />
              </div>
              <div className="flex flex-col gap-1">
                <label className="text-[11px] font-extrabold text-muted-foreground uppercase">Teacher *</label>
                <select name="teacher" required className="bg-white border border-border rounded-xl px-3 py-2 text-sm font-semibold outline-none focus:border-primary">
                  <option value="Coach Alex">Coach Alex</option>
                  <option value="Coach Sarah">Coach Sarah</option>
                  <option value="Coach Ken">Coach Ken</option>
                  <option value="Coach Rian">Coach Rian</option>
                </select>
              </div>
              <div className="flex flex-col gap-1">
                <label className="text-[11px] font-extrabold text-muted-foreground uppercase">Date *</label>
                <Input name="date" type="date" required className="bg-white rounded-xl" />
              </div>
              <div className="flex flex-col gap-1">
                <label className="text-[11px] font-extrabold text-muted-foreground uppercase">Start time *</label>
                <Input name="startTime" type="time" required className="bg-white rounded-xl" />
              </div>
              <div className="flex flex-col gap-1">
                <label className="text-[11px] font-extrabold text-muted-foreground uppercase">End time *</label>
                <Input name="endTime" type="time" required className="bg-white rounded-xl" />
              </div>
              <div className="flex flex-col gap-1">
                <label className="text-[11px] font-extrabold text-muted-foreground uppercase">Room *</label>
                <select name="room" required className="bg-white border border-border rounded-xl px-3 py-2 text-sm font-semibold outline-none focus:border-primary">
                  <option value="Room 1">Room 1</option>
                  <option value="Room 2">Room 2</option>
                  <option value="Room 3">Room 3</option>
                </select>
              </div>
            </div>
          </div>

          {/* DYNAMIC STUDENTS LIST */}
          <div>
            <div className="flex items-center justify-between mb-3.5">
              <h4 className="text-sm font-extrabold text-ink">Enrolled Students</h4>
              <Button type="button" onClick={addStudentRow} variant="outline" className="h-8 text-xs font-bold rounded-lg border-primary text-primary hover:bg-primary-soft">
                + Add Student
              </Button>
            </div>

            {/* Hidden Input to send JSON array to Server Action */}
            <input type="hidden" name="studentsJson" value={JSON.stringify(students)} />

            <div className="flex flex-col gap-3">
              {students.map((student) => (
                <div key={student.localId} className="flex flex-wrap md:flex-nowrap items-center gap-3 bg-white border border-border p-3 rounded-xl shadow-sm">
                  <div className="flex-1 min-w-[200px] flex flex-col gap-1">
                    <label className="text-[10px] font-extrabold text-muted-foreground uppercase">Select Student</label>
                    <select 
                      value={student.studentId}
                      onChange={(e) => updateStudentRow(student.localId, "studentId", e.target.value)}
                      className="bg-warm border border-border rounded-lg px-2 py-1.5 text-xs font-semibold outline-none"
                    >
                      <option value="" disabled>-- Choose Student --</option>
                      {registeredStudents.map(rs => (
                        <option key={rs.id} value={rs.id}>{rs.name} (ID: {rs.id})</option>
                      ))}
                    </select>
                  </div>
                  
                  <div className="flex-1 min-w-[150px] flex flex-col gap-1">
                    <label className="text-[10px] font-extrabold text-muted-foreground uppercase">Program</label>
                    <select 
                      value={student.course}
                      onChange={(e) => updateStudentRow(student.localId, "course", e.target.value)}
                      className="bg-warm border border-border rounded-lg px-2 py-1.5 text-xs font-semibold outline-none"
                    >
                      <option value="" disabled>-- Auto-filled / Select --</option>
                      {courseOptions.map(c => <option key={c} value={c}>{c}</option>)}
                    </select>
                  </div>

                  <div className="flex-1 min-w-[150px] flex flex-col gap-1">
                    <label className="text-[10px] font-extrabold text-muted-foreground uppercase">Lesson</label>
                    <select 
                      value={student.lesson}
                      onChange={(e) => updateStudentRow(student.localId, "lesson", e.target.value)}
                      className="bg-warm border border-border rounded-lg px-2 py-1.5 text-xs font-semibold outline-none"
                    >
                      <option value="" disabled>-- Auto-filled / Select --</option>
                      {lessonOptions.map(l => <option key={l} value={l}>{l}</option>)}
                    </select>
                  </div>

                  {students.length > 1 && (
                    <Button 
                      type="button" 
                      onClick={() => removeStudentRow(student.localId)}
                      className="mt-4 bg-danger-soft text-rose-600 h-8 w-8 p-0 rounded-lg shrink-0"
                    >
                      ✕
                    </Button>
                  )}
                </div>
              ))}
            </div>
            {state.message && state.status === "error" && <p role="alert" className="text-red-500 text-xs mt-2">{state.message}</p>}
          </div>

          <div className="flex justify-end gap-2 mt-4 pt-4 border-t border-border">
            <Button type="button" variant="ghost" className="rounded-xl font-bold bg-warm" onClick={() => setOpen(false)}>Cancel</Button>
            <Button type="submit" disabled={isPending || students.every(s => !s.studentId)} className="rounded-xl font-extrabold bg-primary text-white">
              {isPending ? "Creating..." : "Save & Create Class"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}