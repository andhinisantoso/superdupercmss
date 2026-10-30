import { Card } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { RecentStudent } from "@/lib/types/dashboard";

export function RecentStudents({ students }: { students: RecentStudent[] }) {
  return (
    <Card className="p-5">
      <div className="flex items-start justify-between mb-4">
        <div>
          <h3 className="text-sm font-extrabold text-ink">Recent Enrolled Students</h3>
          <div className="mt-1 text-[11px] text-muted-foreground">Latest additions to Setiabudi branch</div>
        </div>
      </div>
      <div className="overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="text-[9px] uppercase tracking-widest">Student</TableHead>
              <TableHead className="text-[9px] uppercase tracking-widest">Course</TableHead>
              <TableHead className="text-[9px] uppercase tracking-widest">Parent Name</TableHead>
              <TableHead className="text-[9px] uppercase tracking-widest">Remaining Credits</TableHead>
              <TableHead className="text-[9px] uppercase tracking-widest">Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {students.map((student) => (
              <TableRow key={student.id}>
                <TableCell>
                  <div className="flex items-center gap-2.5 font-extrabold text-ink">
                    <div className="grid h-8 w-8 place-items-center rounded-xl bg-primary/10 text-[10px] font-black text-primary">
                      {student.name.split(' ').map(n => n[0]).join('')}
                    </div>
                    <div>
                      {student.name}
                      <div className="mt-1 text-[10px] font-normal text-muted-foreground">ID: {student.studentId}</div>
                    </div>
                  </div>
                </TableCell>
                <TableCell className="text-[11px] text-ink">{student.course}</TableCell>
                <TableCell className="text-[11px] text-ink">{student.parentName}</TableCell>
                <TableCell>
                  <div className="text-[10px] font-extrabold text-ink mb-1.5">
                    {student.creditsUsed} / {student.creditsTotal} credits
                  </div>
                  <Progress value={(student.creditsUsed / student.creditsTotal) * 100} className="h-1.5 w-20" />
                </TableCell>
                <TableCell>
                  <Badge
                    tone={
                      student.status === "Active"
                        ? "success"
                        : student.status === "Low Credit"
                          ? "danger"
                          : "warning"
                    }
                    className="text-[9px] whitespace-nowrap"
                  >
                    {student.status}
                  </Badge>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </Card>
  );
}