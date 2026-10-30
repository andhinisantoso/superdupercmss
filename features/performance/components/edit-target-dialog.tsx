"use client";

import * as React from "react";
import { useActionState } from "react";
import { Loader2, Pencil, Save } from "lucide-react";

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
import { useToast } from "@/components/ui/toast";
import { IDLE_FORM_STATE } from "@/lib/types/forms";
import type { PerformancePeriod, ScoredKpi } from "@/lib/types/performance";
import { updateKpiTarget } from "@/server/actions/performance";
import {
  formatKpiTarget,
  targetInputHint,
  targetInputLabel,
  targetInputStep,
  targetInputValue,
} from "@/features/performance/lib/kpi-format";

export function EditTargetDialog({
  period,
  kpi,
}: {
  period: PerformancePeriod;
  kpi: ScoredKpi;
}) {
  const [open, setOpen] = React.useState(false);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button type="button" variant="secondary" size="sm" className="gap-1.5">
          <Pencil className="size-3" />
          Edit Target
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Edit {kpi.label} Target</DialogTitle>
          <DialogDescription>
            Current target: {formatKpiTarget(kpi)}. Changes update the banner,
            scorecard, and overall grade.
          </DialogDescription>
        </DialogHeader>
        <TargetForm period={period} kpi={kpi} onDone={() => setOpen(false)} />
      </DialogContent>
    </Dialog>
  );
}

function TargetForm({
  period,
  kpi,
  onDone,
}: {
  period: PerformancePeriod;
  kpi: ScoredKpi;
  onDone: () => void;
}) {
  const { toast } = useToast();
  const handled = React.useRef(false);
  const [state, formAction, pending] = useActionState(
    updateKpiTarget,
    IDLE_FORM_STATE,
  );

  React.useEffect(() => {
    if (state.status === "success" && !handled.current) {
      handled.current = true;
      toast(state.message ?? "Target metric updated.");
      onDone();
    }
  }, [state, toast, onDone]);

  return (
    <form action={formAction} className="flex flex-col gap-4">
      <input type="hidden" name="period" value={period} />
      <input type="hidden" name="kpiId" value={kpi.id} />

      <div className="flex flex-col gap-1.5">
        <Label htmlFor={`target-${kpi.id}`}>{targetInputLabel(kpi)}</Label>
        <Input
          id={`target-${kpi.id}`}
          name="target"
          type="number"
          inputMode="decimal"
          min={0}
          step={targetInputStep(kpi)}
          defaultValue={targetInputValue(kpi)}
          required
          aria-invalid={Boolean(state.fieldErrors?.target?.[0])}
        />
        <p className="m-0 text-[11px] text-muted-foreground">
          {targetInputHint(kpi)}
        </p>
        {state.fieldErrors?.target?.[0] ? (
          <p className="m-0 text-[11px] font-bold text-danger-ink">
            {state.fieldErrors.target[0]}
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
        <Button type="submit" disabled={pending}>
          {pending ? (
            <Loader2 className="animate-spin" />
          ) : (
            <Save className="size-4" />
          )}
          {pending ? "Saving…" : "Update Target Metric"}
        </Button>
      </DialogFooter>
    </form>
  );
}
