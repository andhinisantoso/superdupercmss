import { Suspense } from "react";
import { getStudents, getStudentById } from "@/server/queries/students";
import { StudentsStatsBar } from "@/features/students/components/students-stats";
import { StudentsList } from "@/features/students/components/students-list";
import { StudentForm } from "@/features/students/components/student-form";
import { StudentDetail } from "@/features/students/components/student-detail";
import { Skeleton } from "@/components/ui/skeleton";

async function StudentsContent({ searchParams }: { searchParams: Record<string, string | string[] | undefined> }) {
  const view = typeof searchParams.view === "string" ? searchParams.view : "list";
  const studentId = typeof searchParams.id === "string" ? searchParams.id : null;

  if (view === "detail" && studentId) {
    const student = await getStudentById(studentId);
    return <StudentDetail student={student} />;
  }

  if (view === "edit" && studentId) {
    const student = await getStudentById(studentId);
    return <StudentForm student={student} />;
  }

  if (view === "add") {
    return <StudentForm />;
  }

  // Default List View
  const q = typeof searchParams.q === "string" ? searchParams.q : undefined;
  const program = typeof searchParams.program === "string" ? searchParams.program : undefined;
  const data = await getStudents(q, program);

  return (
    <div>
      <StudentsStatsBar stats={data.stats} />
      <StudentsList students={data.students} />
    </div>
  );
}

export default async function Page({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const params = await searchParams;

  return (
    <div className="max-w-[1240px] w-full mx-auto">
      <Suspense fallback={<div className="space-y-4"><Skeleton className="h-24 w-full rounded-card"/><Skeleton className="h-96 w-full rounded-card"/></div>}>
        <StudentsContent searchParams={params} />
      </Suspense>
    </div>
  );
}