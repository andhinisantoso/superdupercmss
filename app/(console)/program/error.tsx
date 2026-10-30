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
      <h2 className="mb-3 text-2xl font-extrabold text-ink">Program Not Found</h2>
      <p className="mb-6 text-sm text-muted-foreground">{error.message || "An error occurred while loading program curriculum data."}</p>
      <Button onClick={() => reset()} className="rounded-xl px-6">Try again</Button>
    </Card>
  );
}