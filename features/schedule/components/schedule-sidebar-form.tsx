"use client";

import { useActionState, useEffect, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { IDLE_FORM_STATE } from "@/lib/types/forms";
import { ClassSchedule, RegisteredStudent } from "@/lib/types/schedule";
import { deleteClassAction, saveClassAction } from "@/server/actions/schedule";

interface StudentRow {
  localId: string;
  id: string;
  studentId: string;
  course: string;
  lesson: string;
}

function getInitialStudents(
  cls: ClassSchedule | null | undefined,
  registeredStudents: RegisteredStudent[],
): StudentRow[] {
  const rows = cls?.students.map((student, index) => ({
    localId: `enrolled-${student.id}-${index}`,
    id: student.id,
    studentId: registeredStudents.find((registered) => registered.name === student.name)?.id ?? "",
    course: student.course,
    lesson: student.lesson,
  }));

  return rows?.length
    ? rows
    : [{ localId: "new-student-initial", id: "", studentId: "", course: "", lesson: "" }];
}

export function ScheduleSidebarForm({
  cls,
  registeredStudents,
}: {
  cls?: ClassSchedule | null;
  registeredStudents: RegisteredStudent[];
}) {
  const router = useRouter();
  const [state, formAction, isPending] = useActionState(saveClassAction, IDLE_FORM_STATE);
  const [isDeleting, startDeleteTransition] = useTransition();
  const [deleteError, setDeleteError] = useState("");
  const [isRecurring, setIsRecurring] = useState(false);
  const [students, setStudents] = useState<StudentRow[]>(() => getInitialStudents(cls, registeredStudents));

  useEffect(() => {
    if (state.status === "success") router.push("/schedule");
  }, [state.status, router]);

  const handleClose = () => router.push("/schedule");

  const addStudentRow = () => {
    setStudents((current) => [
      ...current,
      { localId: crypto.randomUUID(), id: "", studentId: "", course: "", lesson: "" },
    ]);
  };

  const removeStudentRow = (id: string) => {
    setStudents((current) => current.filter((student) => student.localId !== id));
  };

  const updateStudentRow = (
    id: string,
    field: "studentId" | "course" | "lesson",
    value: string,
  ) => {
    setStudents((current) => current.map((student) => {
      if (student.localId !== id) return student;
      if (field !== "studentId") return { ...student, [field]: value };

      const registered = registeredStudents.find(({ id: registeredId }) => registeredId === value);
      return {
        ...student,
        id: value === student.studentId ? student.id : "",
        studentId: value,
        course: registered?.defaultCourse ?? "",
        lesson: registered?.lastLesson ?? "",
      };
    }));
  };

  const handleDelete = () => {
    if (!cls || !confirm(`Are you sure you want to delete ${cls.code}?`)) return;

    setDeleteError("");
    startDeleteTransition(async () => {
      try {
        const result = await deleteClassAction(cls.id);
        if (result.status === "success") {
          router.push("/schedule");
        } else {
          setDeleteError(result.message || "Failed to delete class.");
        }
      } catch (error) {
        console.error("Failed to delete scheduled class", error);
        setDeleteError("Failed to delete class. Please try again.");
      }
    });
  };

  return (
    <div className="flex h-full flex-col overflow-y-auto rounded-[24px] border border-border bg-white p-6 shadow-card">
      <div className="mb-4 flex items-start justify-between">
        <div>
          <h2 className="text-xl font-extrabold text-ink">Class settings</h2>
          <div className="mt-1 text-xs text-muted-foreground">
            {cls ? `${cls.code} · ${cls.students[0]?.lesson || "Session"}` : "Create new schedule"}
          </div>
        </div>
        <button
          type="button"
          aria-label="Close class settings"
          onClick={handleClose}
          className="text-xl text-muted-foreground hover:text-ink"
        >
          ✕
        </button>
      </div>

      {cls && <Badge className="mb-5 w-fit bg-purple-100 text-purple-700">{cls.status}</Badge>}

      <form action={formAction} className="flex flex-1 flex-col gap-5">
        {cls && <input type="hidden" name="id" value={cls.id} />}
        <input type="hidden" name="studentsJson" value={JSON.stringify(students)} />

        <div className="flex flex-col gap-1.5">
          <label className="text-[11px] font-bold text-ink">Branch</label>
          <Input value="Jakarta · Menteng" readOnly className="bg-warm text-muted-foreground" />
          <span className="text-[10px] text-muted-foreground">Branch follows your account access.</span>
        </div>

        <div className="flex flex-col gap-1.5">
          <label htmlFor="class-code" className="text-[11px] font-bold text-ink">Class Name / Code</label>
          <select
            id="class-code"
            name="code"
            defaultValue={cls?.code || ""}
            required
            className="w-full rounded-xl border border-border bg-white px-3 py-2 text-sm outline-none"
          >
            <option value="" disabled>Select Class Code</option>
            <option value="Conversation A1-01">Conversation A1-01</option>
            <option value="Conversation A2-01">Conversation A2-01</option>
            <option value="Literacy Basics-01">Literacy Basics-01</option>
            <option value="Numeracy-01">Numeracy-01</option>
          </select>
        </div>

        <div className="flex flex-col gap-1.5">
          <label htmlFor="class-teacher" className="text-[11px] font-bold text-ink">Teacher</label>
          <select
            id="class-teacher"
            name="teacher"
            defaultValue={cls?.teacher || ""}
            required
            className="w-full rounded-xl border border-border bg-white px-3 py-2 text-sm outline-none"
          >
            <option value="" disabled>Select Teacher</option>
            <option value="Maya Lestari">Maya Lestari</option>
            <option value="Dewi Lestari">Dewi Lestari</option>
            <option value="Fajar">Fajar</option>
            <option value="Arif">Arif</option>
          </select>
        </div>

        <div className="flex flex-col gap-1.5">
          <label className="text-[11px] font-bold text-ink">Meeting date</label>
          <Input type="date" name="date" defaultValue={cls?.date || ""} required />
          
          <label
            htmlFor="isRecurring"
            className="mt-1.5 flex cursor-pointer items-start gap-3 rounded-xl border border-primary/30 bg-primary/5 p-3"
          >
            <input
              type="checkbox"
              id="isRecurring"
              name="isRecurring"
              value="on"
              checked={isRecurring}
              onChange={(event) => setIsRecurring(event.target.checked)}
              className="mt-0.5 h-5 w-5 flex-shrink-0 cursor-pointer accent-[#4F46E5]"
            />
            <span className="select-none">
              <span className="block text-xs font-bold text-ink">Repeat this class weekly for four weeks</span>
              <span className="mt-0.5 block text-[11px] text-muted-foreground">
                Same weekday, start time, end time, teacher, and room.
              </span>
            </span>
          </label>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="flex flex-col gap-1.5">
            <label htmlFor="class-start-time" className="text-[11px] font-bold text-ink">Start (WIB)</label>
            <Input id="class-start-time" type="time" name="startTime" defaultValue={cls?.startTime || "16:00"} required />
          </div>
          <div className="flex flex-col gap-1.5">
            <label htmlFor="class-end-time" className="text-[11px] font-bold text-ink">End (WIB)</label>
            <Input id="class-end-time" type="time" name="endTime" defaultValue={cls?.endTime || "17:00"} required />
          </div>
        </div>

        <div className="flex flex-col gap-1.5">
          <label htmlFor="class-room" className="text-[11px] font-bold text-ink">Room</label>
          <select
            id="class-room"
            name="room"
            defaultValue={cls?.room || "Room 1"}
            required
            className="w-full rounded-xl border border-border bg-white px-3 py-2 text-sm outline-none"
          >
            <option value="Room 1">Room 1</option>
            <option value="Room 2">Room 2</option>
            <option value="Room 3">Room 3</option>
          </select>
        </div>

        <div className="mt-2 border-t border-border pt-4">
          <div className="mb-3 flex items-center justify-between">
            <label className="text-[11px] font-bold text-ink">
              Students · {students.filter((student) => student.studentId).length} seats assigned
            </label>
            <button type="button" onClick={addStudentRow} className="text-xs font-bold text-primary hover:underline">
              + Add
            </button>
          </div>

          <div className="flex flex-col gap-3">
            {students.map((student) => (
              <div key={student.localId} className="flex items-center gap-2 rounded-xl bg-warm p-2">
                <div className="flex flex-1 flex-col gap-2">
                  <select
                    value={student.studentId}
                    onChange={(event) => updateStudentRow(student.localId, "studentId", event.target.value)}
                    aria-label="Select student"
                    className="w-full rounded-lg border border-border bg-white px-2 py-1 text-xs outline-none"
                  >
                    <option value="">Select Student</option>
                    {registeredStudents.map((registered) => (
                      <option
                        key={registered.id}
                        value={registered.id}
                        disabled={students.some((other) =>
                          other.localId !== student.localId && other.studentId === registered.id
                        )}
                      >
                        {registered.name}
                      </option>
                    ))}
                  </select>
                  <div className="flex gap-2">
                    <Input
                      placeholder="Program"
                      aria-label="Student program"
                      value={student.course}
                      onChange={(event) => updateStudentRow(student.localId, "course", event.target.value)}
                      className="h-7 px-2 text-xs"
                    />
                    <Input
                      placeholder="Lesson"
                      aria-label="Student lesson"
                      value={student.lesson}
                      onChange={(event) => updateStudentRow(student.localId, "lesson", event.target.value)}
                      className="h-7 px-2 text-xs"
                    />
                  </div>
                </div>
                <button
                  type="button"
                  aria-label={`Remove ${student.studentId ? "selected student" : "student row"}`}
                  onClick={() => removeStudentRow(student.localId)}
                  className="px-2 font-bold text-rose-500"
                >
                  ✕
                </button>
              </div>
            ))}
          </div>
        </div>

        {state.status === "error" && state.message && (
          <p role="alert" className="text-sm font-semibold text-red-600">{state.message}</p>
        )}
        {deleteError && <p role="alert" className="text-sm font-semibold text-red-600">{deleteError}</p>}

        <div className="mt-2 flex items-start gap-3 rounded-xl border border-blue-200 bg-blue-50 p-3">
          <span className="mt-0.5 text-blue-600">i</span>
          <div>
            <div className="text-sm font-bold text-blue-800">Availability check</div>
            <div className="text-xs text-blue-700">Teacher and room conflicts are checked when you save.</div>
          </div>
        </div>

        <div className="mt-6 flex items-center justify-between border-t border-border pt-4">
          {cls ? (
            <Button
              type="button"
              variant="ghost"
              disabled={isPending || isDeleting}
              onClick={handleDelete}
              className="text-rose-600 hover:bg-rose-50 hover:text-rose-700"
            >
              {isDeleting ? "Deleting..." : "Delete Class"}
            </Button>
          ) : <div />}

          <div className="flex gap-2">
            <Button type="button" variant="outline" onClick={handleClose}>Cancel</Button>
            <Button
              type="submit"
              disabled={isPending || isDeleting}
              className="bg-[#4F46E5] text-white hover:bg-[#4338CA]"
            >
              {isPending ? "Saving..." : "Save schedule"}
            </Button>
          </div>
        </div>
      </form>
    </div>
  );
}
