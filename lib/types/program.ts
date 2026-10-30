export interface ProgramLesson {
  week: string;
  lesson: string;
  topic: string;
  outcome: string;
  output: string;
}

export interface ProgramLevel {
  level: number;
  title: string;
  desc: string;
  lessonsCount: number;
}

export interface ProgramTrack {
  id: string;
  title: string;
  icon: string;
  color: string;
  desc: string;
  levels: ProgramLevel[];
  details: Record<number, ProgramLesson[]>;
}