"use client";

import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <Card className="flex flex-col items-center justify-center p-10 text-center min-h-[50vh]">
      <h2 className="mb-2 text-xl font-bold text-ink">Failed to load dashboard</h2>
      <p className="mb-6 text-sm text-muted-foreground">{error.message || "An unexpected error occurred."}</p>
      <Button onClick={() => reset()}>Try again</Button>
    </Card>
  );
}