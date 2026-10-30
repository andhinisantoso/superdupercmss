import { Pin, UserRound } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { formatDate } from "@/lib/format";
import type { AchievementNote } from "@/lib/types/performance";

export function AchievementNotes({ notes }: { notes: AchievementNote[] }) {
  return (
    <Card className="print:break-inside-avoid">
      <CardHeader>
        <div>
          <CardTitle className="flex items-center gap-2">
            <Pin className="size-4 text-note-accent" />
            Achievement Notes &amp; Milestones
          </CardTitle>
          <CardDescription>
            Special achievements and notes from team and branch management.
          </CardDescription>
        </div>
        <Badge tone="warning">{notes.length} Notes Posted</Badge>
      </CardHeader>

      <CardContent>
        {notes.length === 0 ? (
          <p className="m-0 rounded-2xl border border-dashed border-border px-4 py-8 text-center text-xs text-muted-foreground">
            No achievements posted for this period yet. Use Add Achievement to
            record the first one.
          </p>
        ) : (
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3 print:grid-cols-3 print:gap-3">
            {notes.map((note) => (
              <article
                key={note.id}
                className="rounded-[18px] border border-note-line border-l-[5px] border-l-note-accent bg-note p-4 shadow-[0_4px_12px_rgb(245_158_11/0.08)] transition-transform duration-200 hover:-translate-y-0.5 print:break-inside-avoid print:p-3 print:shadow-none"
              >
                <div className="mb-2 flex items-start justify-between gap-3">
                  <h4 className="m-0 text-sm font-extrabold text-note-ink">
                    {note.title}
                  </h4>
                  <span className="shrink-0 rounded-full bg-warning-soft px-2 py-0.5 text-[10px] font-bold whitespace-nowrap text-warning-ink">
                    {formatDate(note.postedAt)}
                  </span>
                </div>

                <p className="mb-3 text-xs leading-relaxed text-[#451A03]">
                  {note.body}
                </p>

                <div className="flex items-center gap-1.5 border-t border-dashed border-[#FCD34D] pt-2 text-[11px] font-bold text-note-muted">
                  <UserRound className="size-3.5" />
                  Posted by: {note.authorName}
                </div>
              </article>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
