import Link from "next/link";
import { ProgramTrack } from "@/lib/types/program";
import { Badge } from "@/components/ui/badge";

export function ProgramRoadmap({ track }: { track: ProgramTrack }) {
  return (
    <div>
      <div className="mb-5 flex items-center justify-between flex-wrap gap-3">
        <Link href="/program" className="bg-white border border-border px-4 py-2 rounded-xl font-extrabold text-xs text-ink hover:bg-warm transition-colors">
          ← Back to All Track Programs
        </Link>
        <Badge className="bg-primary/10 text-primary">{track.title} Coding</Badge>
      </div>

      <div className="rounded-[24px] p-7 shadow-card mb-6 bg-gradient-to-br from-[#133242] to-primary text-white">
        <div className="flex items-center gap-5">
          <div className="text-[42px] leading-none drop-shadow-md">{track.icon}</div>
          <div>
            <h2 className="text-2xl font-extrabold mb-1.5">{track.title} Track Roadmap</h2>
            <div className="text-sm opacity-90">{track.desc}</div>
          </div>
        </div>
      </div>

      <div className="relative py-6 max-w-4xl mx-auto">
        <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-1 bg-border -translate-x-1/2 z-0"></div>
        
        {track.levels.map((lvl, index) => {
          const isOdd = index % 2 !== 0;
          return (
            <div key={lvl.level} className={`flex items-center mb-10 relative z-10 flex-row ${isOdd ? 'md:flex-row-reverse' : ''}`}>
              
              <Link 
                href={`/program?track=${track.id}&level=${lvl.level}`} 
                className={`w-[calc(100%-60px)] md:w-[45%] bg-card p-6 rounded-[20px] shadow-card border border-border transition-all hover:scale-[1.02] hover:border-primary block ${isOdd ? 'md:text-right' : 'text-left'}`}
              >
                <Badge className="bg-primary/10 text-primary mb-2.5">Level {lvl.level}</Badge>
                <h4 className="text-base font-extrabold text-ink mb-2">{lvl.title}</h4>
                <p className="text-xs text-muted-foreground mb-3">{lvl.desc}</p>
                <div className="text-[11px] font-extrabold text-primary">📘 {lvl.lessonsCount} Lessons Detail →</div>
              </Link>
              
              <div className="w-11 h-11 rounded-full bg-primary text-white grid place-items-center font-extrabold text-base border-4 border-white shadow-md mx-3.5 md:mx-auto z-20 shrink-0">
                {lvl.level}
              </div>
              
              <div className="hidden md:block w-[45%]"></div>
            </div>
          );
        })}
      </div>
    </div>
  );
}