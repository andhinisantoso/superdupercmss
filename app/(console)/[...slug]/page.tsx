import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Sparkles } from "lucide-react";

import { findNavLeafByHref } from "@/components/layout/nav-config";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

export default function ModulePage({
  params,
}: {
  params: Promise<{ slug: string[] }>;
}) {
  return (
    <Suspense fallback={<ModuleSkeleton />}>
      <ModuleContent params={params} />
    </Suspense>
  );
}

async function ModuleContent({
  params,
}: {
  params: Promise<{ slug: string[] }>;
}) {
  const { slug } = await params;
  const match = findNavLeafByHref(`/${slug.join("/")}`);

  if (!match) {
    notFound();
  }

  const Icon = match.item.icon;

  return (
    <Card className="items-center justify-center px-6 py-16 text-center">
      <span className="grid size-14 place-items-center rounded-[18px] bg-primary-soft text-primary">
        <Icon className="size-7" strokeWidth={2.2} />
      </span>
      <div className="max-w-md">
        <h2 className="m-0 text-xl font-black tracking-tight text-ink">
          {match.leaf.title}
        </h2>
        <p className="mt-2 text-[13px] leading-relaxed text-muted-foreground">
          {match.leaf.description}
        </p>
        <p className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-secondary px-3 py-1.5 text-[11px] font-bold text-muted-foreground">
          <Sparkles className="size-3.5 text-warm" />
          Module shell is wired. Its UI will live in its own feature folder.
        </p>
      </div>
      <Button asChild variant="outline">
        <Link href="/performance">
          <ArrowLeft className="size-4" />
          Back to Performance
        </Link>
      </Button>
    </Card>
  );
}

function ModuleSkeleton() {
  return (
    <Card className="items-center px-6 py-16">
      <Skeleton className="size-14 rounded-[18px]" />
      <Skeleton className="h-6 w-56" />
      <Skeleton className="h-4 w-72" />
      <Skeleton className="h-10 w-44" />
    </Card>
  );
}
