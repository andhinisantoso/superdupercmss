"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Student } from "@/lib/types/students";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { MoreHorizontal } from "lucide-react";

export function StudentsList({ students }: { students: Student[] }) {
  const router = useRouter();
  const searchParams = useSearchParams();

  const updateFilter = (key: string, value: string) => {
    const params = new URLSearchParams(searchParams.toString());
    if (value && value !== "ALL") params.set(key, value);
    else params.delete(key);
    router.push(`/students?${params.toString()}`);
  };

  return (
    <div>
      <section className="flex flex-wrap items-center justify-between gap-4 bg-card p-4 rounded-[24px] shadow-card mb-5">
        <div className="flex items-center gap-2.5 flex-1 max-w-[750px] flex-wrap">
          <div className="flex items-center gap-2 bg-warm border border-border rounded-xl px-3 py-2 flex-1 min-w-[200px]">
            <span className="text-muted-foreground">⌕</span>
            <Input 
              type="text" 
              placeholder="Search student name, parent, email..." 
              className="border-0 outline-none bg-transparent text-xs w-full shadow-none"
              defaultValue={searchParams.get("q") || ""}
              onChange={(e) => updateFilter("q", e.target.value)}
            />
          </div>
          <select 
            className="border border-border bg-warm px-3 py-2.5 rounded-xl text-xs font-bold text-ink outline-none"
            defaultValue={searchParams.get("program") || "ALL"}
            onChange={(e) => updateFilter("program", e.target.value)}
          >
            <option value="ALL">All Programs</option>
            <option value="Web Dev Advanced">Web Dev Advanced</option>
            <option value="Fullstack React">Fullstack React</option>
            <option value="Python PCB3">Python PCB3</option>
          </select>
          <Button variant="outline" className="rounded-xl font-extrabold text-xs">
            📥 Export Excel
          </Button>
        </div>
        <div>
          <Link href="/students?view=add" className="bg-primary text-white px-5 py-2.5 rounded-xl font-extrabold text-xs inline-flex items-center gap-2 hover:bg-primary/90">
            <span>+</span> Add New Student
          </Link>
        </div>
      </section>

      <div className="overflow-hidden rounded-[24px] border border-border bg-card shadow-card">
        <Table className="min-w-[1100px] text-xs">
          <TableHeader className="bg-warm">
            <TableRow>
              <TableHead className="font-extrabold text-[11px] uppercase text-muted-foreground">Student Profile</TableHead>
              <TableHead className="font-extrabold text-[11px] uppercase text-muted-foreground">DOB</TableHead>
              <TableHead className="font-extrabold text-[11px] uppercase text-muted-foreground">Active Program</TableHead>
              <TableHead className="font-extrabold text-[11px] uppercase text-muted-foreground">Parent Info</TableHead>
              <TableHead className="font-extrabold text-[11px] uppercase text-muted-foreground">Join Date</TableHead>
              <TableHead className="font-extrabold text-[11px] uppercase text-muted-foreground">Last Activity</TableHead>
              <TableHead className="font-extrabold text-[11px] uppercase text-muted-foreground">Credits</TableHead>
              <TableHead className="font-extrabold text-[11px] uppercase text-muted-foreground">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {students.length === 0 ? (
              <TableRow>
                <TableCell colSpan={8} className="text-center p-10 text-muted-foreground">No students found.</TableCell>
              </TableRow>
            ) : students.map((st) => (
              <TableRow key={st.id} className="hover:bg-warm">
                <TableCell>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-teal-500 to-blue-600 text-white grid place-items-center font-extrabold text-sm flex-shrink-0">
                      {st.name.split(' ').map(n=>n[0]).join('').substring(0,2)}
                    </div>
                    <div>
                      <Link href={`/students?view=detail&id=${st.id}`} className="font-extrabold text-ink hover:text-primary hover:underline text-sm block">
                        {st.name}
                      </Link>
                      <div className="text-[11px] text-muted-foreground font-semibold mt-0.5">ID: {st.id} · {st.school.split('(')[0]}</div>
                    </div>
                  </div>
                </TableCell>
                <TableCell className="font-bold text-ink">🎂 {st.dob}</TableCell>
                <TableCell>
                  {st.activePrograms.map(p => <Badge key={p} className="bg-primary/10 text-primary mb-1 block w-fit">{p}</Badge>)}
                </TableCell>
                <TableCell>
                  <div className="font-bold text-ink">{st.parentName}</div>
                  <div className="text-[11px] text-muted-foreground">✉️ {st.parentEmail}</div>
                  <div className="text-[11px] text-muted-foreground">📞 {st.parentPhone}</div>
                </TableCell>
                <TableCell className="font-bold text-ink">📅 {st.joinDate}</TableCell>
                <TableCell className="font-extrabold text-primary">⚡ {st.lastEnroll}</TableCell>
                <TableCell>
                  <Badge className="bg-warning-soft text-amber-700 px-3 py-1.5 text-xs">⚡ {st.creditLeft} Credits</Badge>
                </TableCell>
                <TableCell>
                  <Button
                    asChild
                    variant="ghost"
                    size="icon"
                    className="size-9"
                    aria-label={`View details for ${st.name}`}
                    title={`View details for ${st.name}`}
                  >
                    <Link href={`/students?view=detail&id=${st.id}`}>
                      <MoreHorizontal aria-hidden="true" />
                    </Link>
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}