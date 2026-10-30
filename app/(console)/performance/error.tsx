"use client";

import { RotateCcw } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

export default function PerformanceError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <Card className="items-center px-6 py-16 text-center">
      <h2 className="m-0 text-xl font-black tracking-tight text-ink">
        Could not load the performance page
      </h2>
      <p className="m-0 max-w-md text-[13px] leading-relaxed text-muted-foreground">
        {error.message || "An unexpected error occurred while loading data."}
      </p>
      <Button type="button" onClick={reset}>
        <RotateCcw className="size-4" />
        Try again
      </Button>
    </Card>
  );
}
