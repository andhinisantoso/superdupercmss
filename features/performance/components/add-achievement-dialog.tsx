"use client";

import * as React from "react";
import { useActionState } from "react";
import { Loader2, Trophy } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/components/ui/toast";
import { IDLE_FORM_STATE } from "@/lib/types/forms";
import type { PerformancePeriod } from "@/lib/types/performance";
import { createAchievementNote } from "@/server/actions/performance";

export function AddAchievementDialog({ period }: { period: PerformancePeriod }) {
  const [open, setOpen] = React.useState(false);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button type="button" variant="warm">
          <Trophy className="size-4" />
          Add Achievement
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Add Achievement Note</DialogTitle>
          <DialogDescription>
            Post a milestone for the selected period. It appears in the
            achievement log immediately and is included in the appraisal export.
          </DialogDescription>
        </DialogHeader>
        <AchievementForm period={period} onDone={() => setOpen(false)} />
      </DialogContent>
    </Dialog>
  );
}

function AchievementForm({
  period,
  onDone,
}: {
  period: PerformancePeriod;
  onDone: () => void;
}) {
  const { toast } = useToast();
  const handled = React.useRef(false);
  const [state, formAction, pending] = useActionState(
    createAchievementNote,
    IDLE_FORM_STATE,
  );

  React.useEffect(() => {
    if (state.status === "success" && !handled.current) {
      handled.current = true;
      toast(state.message ?? "Achievement note posted successfully.");
      onDone();
    }
  }, [state, toast, onDone]);

  return (
    <form action={formAction} className="flex flex-col gap-4">
      <input type="hidden" name="period" value={period} />

      <div className="flex flex-col gap-1.5">
        <Label htmlFor="achievement-title">
          Achievement / Milestone Title
        </Label>
        <Input
          id="achievement-title"
          name="title"
          maxLength={80}
          required
          placeholder="e.g. Best Branch Sales Growth"
          aria-invalid={Boolean(state.fieldErrors?.title?.[0])}
        />
        {state.fieldErrors?.title?.[0] ? (
          <p className="m-0 text-[11px] font-bold text-danger-ink">
            {state.fieldErrors.title[0]}
          </p>
        ) : null}
      </div>

      <div className="flex flex-col gap-1.5">
        <Label htmlFor="achievement-body">
          Achievement Details / Notes
        </Label>
        <Textarea
          id="achievement-body"
          name="body"
          maxLength={600}
          required
          placeholder="Enter the key notes or details behind this milestone."
          aria-invalid={Boolean(state.fieldErrors?.body?.[0])}
        />
        {state.fieldErrors?.body?.[0] ? (
          <p className="m-0 text-[11px] font-bold text-danger-ink">
            {state.fieldErrors.body[0]}
          </p>
        ) : null}
      </div>

      {state.status === "error" && state.message ? (
        <p
          role="alert"
          className="m-0 rounded-xl bg-danger-soft px-3 py-2 text-[11px] font-bold text-danger-ink"
        >
          {state.message}
        </p>
      ) : null}

      <DialogFooter>
        <DialogClose asChild>
          <Button type="button" variant="secondary">
            Cancel
          </Button>
        </DialogClose>
        <Button type="submit" variant="warm" disabled={pending}>
          {pending ? (
            <Loader2 className="animate-spin" />
          ) : (
            <Trophy className="size-4" />
          )}
          {pending ? "Posting…" : "Post Achievement"}
        </Button>
      </DialogFooter>
    </form>
  );
}
