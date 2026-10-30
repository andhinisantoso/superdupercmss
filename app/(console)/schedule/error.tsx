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
    <Card className="flex flex-col items-center justify-center p-12 text-center shadow-sm">
      <h2 className="mb-3 text-2xl font-extrabold text-ink">Schedule Not Found</h2>
      <p className="mb-6 text-sm text-muted-foreground">{error.message || "Failed to load schedule data."}</p>
      <Button onClick={() => reset()} className="rounded-full">Try again</Button>
    </Card>
  );
}