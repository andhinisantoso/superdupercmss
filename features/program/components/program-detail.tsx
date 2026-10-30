import Link from "next/link";
import { ProgramTrack } from "@/lib/types/program";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";

export function ProgramDetail({ track, levelId }: { track: ProgramTrack; levelId: number }) {
  const levelInfo = track.levels.find(l => l.level === levelId);
  const detailList = track.details[levelId] || [];

  return (
    <div>
      <div className="mb-5 flex items-center justify-between flex-wrap gap-3">
        <Link href={`/program?track=${track.id}`} className="bg-white border border-border px-4 py-2 rounded-xl font-extrabold text-xs text-ink hover:bg-warm transition-colors">
          ← Back to Roadmap Level
        </Link>
        <div className="flex gap-2">
          <Badge className="bg-primary/10 text-primary">{track.title}</Badge>
          <Badge className="bg-purple-100 text-purple-700">Level {levelId}</Badge>
        </div>
      </div>

      <div className="bg-card rounded-[24px] p-7 shadow-card border border-border">
        <div className="border-b border-border pb-5 mb-6">
          <h2 className="text-[22px] font-extrabold text-ink m-0 mb-1">{levelInfo?.title || `${track.title} Level ${levelId}`}</h2>
          <div className="text-xs text-muted-foreground">⏱️ Total Duration: 12 Weeks · 📘 Total Lessons: {detailList.length > 0 ? detailList.length : levelInfo?.lessonsCount} Sessions</div>
        </div>

        <h3 className="text-base font-extrabold text-ink mb-4">📚 Curriculum Breakdown & Session Details</h3>
        
        <div className="rounded-[24px] shadow-sm overflow-x-auto border border-border">
          <Table className="text-xs">
            <TableHeader className="bg-warm">
              <TableRow>
                <TableHead className="font-extrabold text-[11px] uppercase text-muted-foreground">Lesson / Week</TableHead>
                <TableHead className="font-extrabold text-[11px] uppercase text-muted-foreground">Topic & Subject</TableHead>
                <TableHead className="font-extrabold text-[11px] uppercase text-muted-foreground">Learning Outcomes / Skills</TableHead>
                <TableHead className="font-extrabold text-[11px] uppercase text-muted-foreground">Project Output</TableHead>
                <TableHead className="font-extrabold text-[11px] uppercase text-muted-foreground">Action</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {detailList.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={5} className="text-center py-10 text-muted-foreground">Detailed curriculum for this level is being compiled.</TableCell>
                </TableRow>
              ) : (
                detailList.map((item, idx) => (
                  <TableRow key={idx} className="hover:bg-warm/50">
                    <TableCell>
                      <strong className="text-ink">{item.lesson}</strong>
                      <div className="text-[11px] text-muted-foreground mt-0.5">{item.week}</div>
                    </TableCell>
                    <TableCell className="font-extrabold text-ink">{item.topic}</TableCell>
                    <TableCell className="max-w-[280px] leading-relaxed">{item.outcome}</TableCell>
                    <TableCell><Badge className="bg-purple-100 text-purple-700 whitespace-nowrap">💻 {item.output}</Badge></TableCell>
                    <TableCell>
                      <Button variant="ghost" className="bg-primary/10 text-primary h-auto py-1.5 px-3 text-[11px] font-extrabold rounded-lg hover:bg-primary/20">
                        📖 View Syllabus
                      </Button>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </div>
      </div>
    </div>
  );
}