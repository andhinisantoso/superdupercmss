import { Suspense } from "react";
import { notFound } from "next/navigation";
import { Skeleton } from "@/components/ui/skeleton";
import { ProgramDetail } from "@/features/program/components/program-detail";
import { ProgramGrid } from "@/features/program/components/program-grid";
import { ProgramRoadmap } from "@/features/program/components/program-roadmap";
import { getProgramTrackById, getProgramTracks } from "@/server/queries/program";

type SearchParams = {
  track?: string | string[];
  level?: string | string[];
};

function getSingleParam(value: string | string[] | undefined): string | undefined {
  return typeof value === "string" ? value : undefined;
}

function ProgramSkeleton() {
  return (
    <div className="space-y-6">
      <Skeleton className="h-12 w-1/3 rounded-card" />
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        <Skeleton className="h-[200px] w-full rounded-card" />
        <Skeleton className="h-[200px] w-full rounded-card" />
        <Skeleton className="h-[200px] w-full rounded-card" />
      </div>
    </div>
  );
}

async function ProgramContent({ searchParams }: { searchParams: Promise<SearchParams> }) {
  const params = await searchParams;
  const trackId = getSingleParam(params.track);
  const levelParam = getSingleParam(params.level);

  if (!trackId) {
    const tracks = await getProgramTracks();
    return <ProgramGrid tracks={tracks} />;
  }

  const track = await getProgramTrackById(trackId);
  if (!levelParam) return <ProgramRoadmap track={track} />;

  const level = Number(levelParam);
  if (!Number.isInteger(level) || !track.levels.some((entry) => entry.level === level)) {
    notFound();
  }

  return <ProgramDetail track={track} levelId={level} />;
}

export default function ProgramPage({ searchParams }: { searchParams: Promise<SearchParams> }) {
  return (
    <div className="mx-auto w-full max-w-[1240px] min-w-0">
      <Suspense fallback={<ProgramSkeleton />}>
        <ProgramContent searchParams={searchParams} />
      </Suspense>
    </div>
  );
}