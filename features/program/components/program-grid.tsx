import Link from "next/link";
import { ProgramTrack } from "@/lib/types/program";

export function ProgramGrid({ tracks }: { tracks: ProgramTrack[] }) {
  return (
    <div>
      <div className="mb-6">
        <h2 className="text-xl font-extrabold text-ink m-0 mb-1.5">Select Learning Program Track</h2>
        <p className="text-sm text-muted-foreground m-0">Explore full curricula, level tracks, lesson modules, topics, and project outputs.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {tracks.map(prog => (
          <Link href={`/program?track=${prog.id}`} key={prog.id} className="bg-card rounded-[24px] p-6 shadow-card border border-border transition-all hover:-translate-y-1 hover:shadow-lg hover:border-primary-soft flex flex-col justify-between group overflow-hidden">
            <div>
              <div 
                className="w-14 h-14 rounded-[18px] grid place-items-center text-3xl mb-4" 
                style={{ backgroundColor: prog.color }}
              >
                {prog.icon}
              </div>
              <h3 className="text-lg font-extrabold text-ink mb-1.5">{prog.title}</h3>
              <p className="text-xs text-muted-foreground leading-relaxed mb-4">{prog.desc}</p>
            </div>
            <div className="flex items-center justify-between border-t border-border pt-3.5 mt-auto text-xs font-bold text-primary">
              <span>🎯 {prog.levels.length} Level Roadmaps</span>
              <span className="group-hover:translate-x-1 transition-transform">View Levels →</span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}