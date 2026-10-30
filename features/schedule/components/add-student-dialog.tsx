"use client";

import { useState, useTransition } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter, DialogTrigger } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { addStudentAction } from "@/server/actions/schedule";
import { IDLE_FORM_STATE } from "@/lib/types/forms";
import type { FormState } from "@/lib/types/forms";
import { RegisteredStudent } from "@/lib/types/schedule";
import { Input } from "@/components/ui/input";

export function AddStudentDialog({ 
  classId, 
  registeredStudents 
}: { 
  classId: string;
  registeredStudents: RegisteredStudent[];
}) {
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [selectedStudent, setSelectedStudent] = useState<RegisteredStudent | null>(null);
  const [state, setState] = useState<FormState>(IDLE_FORM_STATE);
  const [isPending, startTransition] = useTransition();

  const matches = search.trim().length > 0 && !selectedStudent
    ? registeredStudents.filter(s => s.name.toLowerCase().includes(search.trim().toLowerCase()))
    : [];

  function handleOpenChange(nextOpen: boolean) {
    setOpen(nextOpen);
    if (!nextOpen) {
      setSearch("");
      setSelectedStudent(null);
      setState(IDLE_FORM_STATE);
    }
  }

  function handleSubmit(formData: FormData) {
    startTransition(async () => {
      const nextState = await addStudentAction(state, formData);
      setState(nextState);

      if (nextState.status === "success") {
        handleOpenChange(false);
      }
    });
  }

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogTrigger asChild>
        <Button className="bg-primary-soft text-primary hover:bg-primary hover:text-white rounded-xl font-extrabold text-xs px-4 py-2.5">
          <span>+</span> Add Student to Schedule
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-md rounded-[24px] p-7">
        <DialogHeader className="border-b border-border pb-3.5 mb-4">
          <DialogTitle className="text-lg font-extrabold text-ink">Add Student to Schedule</DialogTitle>
        </DialogHeader>

        <form action={handleSubmit} className="flex flex-col gap-4">
          <input type="hidden" name="classId" value={classId} />
          
          <div className="flex flex-col gap-1 relative">
            <label className="text-[11px] font-extrabold text-muted-foreground uppercase tracking-wide">Search Registered Student</label>
            <Input 
              type="text" 
              placeholder="Type student name..." 
              value={selectedStudent ? selectedStudent.name : search}
              autoComplete="off"
              aria-invalid={Boolean(state.fieldErrors?.studentId?.[0])}
              onChange={(e) => {
                setSearch(e.target.value);
                if(selectedStudent) setSelectedStudent(null);
              }}
              className="bg-warm border-border rounded-xl"
            />
            {selectedStudent && (
              <input type="hidden" name="studentId" value={selectedStudent.id} />
            )}

            {matches.length > 0 && (
              <div className="absolute top-full left-0 right-0 z-50 mt-1 max-h-45 overflow-auto rounded-xl border border-border bg-white shadow-float">
                {matches.map((student) => (
                  <button
                    key={student.id}
                    type="button"
                    className="block w-full border-b border-border p-3 text-left hover:bg-primary-soft hover:text-primary"
                    onClick={() => {
                      setSelectedStudent(student);
                      setSearch("");
                    }}
                  >
                    <span className="block text-sm font-semibold">{student.name}</span>
                    <span className="block text-[11px] font-medium text-muted-foreground">Program: {student.defaultCourse}</span>
                  </button>
                ))}
              </div>
            )}
            {state.fieldErrors?.studentId?.[0] && (
              <p role="alert" className="mt-1 text-xs text-red-500">
                {state.fieldErrors.studentId[0]}
              </p>
            )}
          </div>

          <div className="flex flex-col gap-1">
            <label className="text-[11px] font-extrabold text-muted-foreground uppercase tracking-wide">Course / Program</label>
            <Input 
              type="text" 
              name="course"
              value={selectedStudent?.defaultCourse || ""}
              readOnly 
              placeholder="Autofilled based on student selection..." 
              className="bg-warm border-border rounded-xl cursor-not-allowed text-muted-foreground"
            />
          </div>
          
          <input type="hidden" name="lesson" value={selectedStudent?.lastLesson ?? ""} />

          {state.status === "error" && state.message && (
            <p role="alert" className="text-xs text-red-500">
              {state.message}
            </p>
          )}

          <DialogFooter className="mt-4 pt-4 border-t border-border flex justify-end gap-2">
            <Button type="button" variant="ghost" className="rounded-xl font-bold bg-warm" onClick={() => handleOpenChange(false)}>Cancel</Button>
            <Button type="submit" disabled={!selectedStudent || isPending} className="rounded-xl font-extrabold bg-primary text-white">
              {isPending ? "Adding..." : "Add to Class"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}