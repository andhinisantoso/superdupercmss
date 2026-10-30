import Link from "next/link";
import { ClassSchedule, RegisteredStudent } from "@/lib/types/schedule";
import { courseOptions, lessonOptions } from "@/server/data/schedule-seed";
import { StudentManageCard } from "./student-manage-card";
import { AddStudentDialog } from "./add-student-dialog";
import { calculateClassStats } from "@/server/services/schedule-service";

export function ManageClassView({ 
  cls, 
  registeredStudents 
}: { 
  cls: ClassSchedule;
  registeredStudents: RegisteredStudent[];
}) {
  const stats = calculateClassStats(cls);

  return (
    <div className="space-y-5">
      <div>
        <Link href="/schedule" className="text-primary font-bold text-sm inline-flex items-center gap-1.5 hover:underline">
          ← Back to Schedule
        </Link>
      </div>

      <div className="bg-card rounded-3xl p-6 shadow-card flex justify-between items-start flex-wrap gap-4 border border-border">
        <div>
          <div className="flex items-center gap-3 mb-1.5">
            <h2 className="text-xl font-extrabold text-ink m-0">{cls.code}</h2>
          </div>
          <div className="text-sm font-semibold text-muted-foreground">
            📅 {cls.date} · ⏰ {cls.startTime} - {cls.endTime} · 👤 {cls.teacher}
          </div>
        </div>
        
        <div className="flex items-center gap-2.5">
          <AddStudentDialog classId={cls.id} registeredStudents={registeredStudents} />
        </div>
      </div>

      <div className="mt-5">
        <h3 className="text-base font-extrabold text-ink mb-1">Student Roster & Attendance</h3>
        <p className="text-xs text-muted-foreground mb-4">
          Semua perubahan data siswa dan absensi akan <b className="text-ink">otomatis tersimpan</b>. 
          ({stats.present} Present, {stats.absent} Absent, {stats.reschedule} Reschedule)
        </p>

        {cls.students.length === 0 ? (
          <div className="bg-card rounded-2xl p-8 text-center text-muted-foreground">
            No students enrolled in this schedule yet. Click &quot;+ Add Student to Schedule&quot; to add one.
          </div>
        ) : (
          <div className="flex flex-col gap-4">
            {cls.students.map((student) => (
              <StudentManageCard 
                key={student.id} 
                student={student} 
                classId={cls.id} 
                courses={courseOptions} 
                lessons={lessonOptions} 
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}