"use client";

import { useState, useTransition } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { IDLE_FORM_STATE } from "@/lib/types/forms";
import type { FormState } from "@/lib/types/forms";
import {
  createFeedbackAction,
  createInvoiceAction,
  createTopupAction,
} from "@/server/actions/students";

type StudentFormAction = (
  previousState: FormState,
  formData: FormData,
) => Promise<FormState>;

function useStudentFormAction(
  action: StudentFormAction,
  onSuccess: () => void,
) {
  const [state, setState] = useState<FormState>(IDLE_FORM_STATE);
  const [isPending, startTransition] = useTransition();

  function formAction(formData: FormData) {
    startTransition(async () => {
      try {
        const nextState = await action(state, formData);
        setState(nextState);

        if (nextState.status === "success") {
          onSuccess();
          setState(IDLE_FORM_STATE);
        }
      } catch (error) {
        console.error("Student form action failed", error);
        setState({
          status: "error",
          message: "The request failed. Please try again.",
        });
      }
    });
  }

  return { state, formAction, isPending };
}

function todayDate() {
  return new Date().toISOString().slice(0, 10);
}

export function InvoiceModal({
  studentId,
  studentName,
}: {
  studentId: string;
  studentName: string;
}) {
  const [open, setOpen] = useState(false);
  const [date, setDate] = useState("");
  const { state, formAction, isPending } = useStudentFormAction(
    createInvoiceAction,
    () => setOpen(false),
  );

  function handleOpenChange(nextOpen: boolean) {
    setOpen(nextOpen);
    if (nextOpen) {
      setDate(todayDate());
    } else {
      setDate("");
    }
  }

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogTrigger asChild>
        <Button className="h-auto rounded-xl bg-primary py-2 text-xs font-extrabold text-white">
          <span>+</span> Create New Invoice
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-lg rounded-[24px] p-7">
        <DialogHeader>
          <DialogTitle className="text-lg font-extrabold text-ink">
            Create Purchase Invoice
          </DialogTitle>
        </DialogHeader>
        <form action={formAction} className="flex flex-col gap-4">
          <input type="hidden" name="studentId" value={studentId} />
          <div className="rounded-xl bg-primary/10 p-3 text-xs font-bold text-primary">
            Generating invoice for student:{" "}
            <span className="font-extrabold text-ink">{studentName}</span>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-[11px] font-extrabold uppercase text-muted-foreground">
                Invoice Code
              </label>
              <p className="mt-1 text-sm text-muted-foreground">
                Generated automatically when saved.
              </p>
            </div>
            <div>
              <label className="text-[11px] font-extrabold uppercase text-muted-foreground">
                Date *
              </label>
              <Input
                type="date"
                name="date"
                value={date}
                onChange={(event) => setDate(event.target.value)}
                required
                className="mt-1 rounded-xl bg-warm"
              />
            </div>
          </div>
          <div>
            <label className="text-[11px] font-extrabold uppercase text-muted-foreground">
              Package *
            </label>
            <select
              name="product"
              required
              className="mt-1 w-full rounded-xl border border-border bg-warm px-3 py-2 text-sm font-semibold"
            >
              <option value="12 Sessions Regular Pack">
                12 Sessions Regular Pack (+12 Credits)
              </option>
              <option value="24 Sessions Intensive Pack">
                24 Sessions Intensive Pack (+24 Credits)
              </option>
            </select>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-[11px] font-extrabold uppercase text-muted-foreground">
                Type *
              </label>
              <Input
                name="type"
                value="Top-up Credits"
                readOnly
                className="mt-1 rounded-xl bg-warm"
              />
            </div>
            <div>
              <label className="text-[11px] font-extrabold uppercase text-muted-foreground">
                Status *
              </label>
              <select
                name="status"
                className="mt-1 w-full rounded-xl border border-border bg-warm px-3 py-2 text-sm font-semibold"
              >
                <option value="Paid">Paid</option>
                <option value="Pending">Pending</option>
              </select>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-[11px] font-extrabold uppercase text-muted-foreground">
                Amount *
              </label>
              <Input
                name="amount"
                defaultValue="Rp 3.600.000"
                required
                className="mt-1 rounded-xl bg-warm"
              />
            </div>
            <div>
              <label className="text-[11px] font-extrabold uppercase text-muted-foreground">
                Credits *
              </label>
              <Input
                type="number"
                name="credits"
                defaultValue={12}
                min={0}
                required
                className="mt-1 rounded-xl bg-warm"
              />
            </div>
          </div>
          {state.status === "error" && state.message ? (
            <p role="alert" className="text-sm text-red-600">
              {state.message}
            </p>
          ) : null}
          <div className="mt-2 flex justify-end gap-2 border-t border-border pt-4">
            <Button
              type="button"
              variant="ghost"
              className="rounded-xl bg-warm font-bold"
              onClick={() => handleOpenChange(false)}
              disabled={isPending}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={isPending}
              className="rounded-xl bg-primary font-extrabold text-white"
            >
              {isPending ? "Saving..." : "Save & Issue"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}

export function TopupModal({
  studentId,
  studentName,
}: {
  studentId: string;
  studentName: string;
}) {
  const [open, setOpen] = useState(false);
  const [date, setDate] = useState("");
  const { state, formAction, isPending } = useStudentFormAction(
    createTopupAction,
    () => setOpen(false),
  );

  function handleOpenChange(nextOpen: boolean) {
    setOpen(nextOpen);
    setDate(nextOpen ? todayDate() : "");
  }

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogTrigger asChild>
        <Button className="h-auto rounded-xl bg-warning-soft py-2 text-xs font-extrabold text-amber-700 hover:bg-amber-200">
          ⚡ Top-up Credits
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-lg rounded-[24px] p-7">
        <DialogHeader>
          <DialogTitle className="text-lg font-extrabold text-ink">
            Top-up Student Credits
          </DialogTitle>
        </DialogHeader>
        <form action={formAction} className="flex flex-col gap-4">
          <input type="hidden" name="studentId" value={studentId} />
          <div className="rounded-xl bg-primary/10 p-3 text-xs font-bold text-primary">
            Adding credits for student:{" "}
            <span className="font-extrabold text-ink">{studentName}</span>
          </div>

          <div>
            <label className="text-[11px] font-extrabold uppercase text-muted-foreground">
              Package Purchased
            </label>
            <select
              name="product"
              className="mt-1 w-full rounded-xl border border-border bg-warm px-3 py-2 text-sm font-semibold"
            >
              <option value="12 Sessions Regular Pack">
                12 Sessions Regular Pack (+12 Credits)
              </option>
              <option value="Custom Bonus">Custom Bonus</option>
            </select>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-[11px] font-extrabold uppercase text-muted-foreground">
                Credits *
              </label>
              <Input
                type="number"
                name="credits"
                defaultValue={12}
                min={1}
                required
                className="mt-1 rounded-xl bg-warm"
              />
            </div>
            <div>
              <label className="text-[11px] font-extrabold uppercase text-muted-foreground">
                Price (IDR) *
              </label>
              <Input
                name="price"
                defaultValue="Rp 3.600.000"
                required
                className="mt-1 rounded-xl bg-warm"
              />
            </div>
          </div>
          <div>
            <label className="text-[11px] font-extrabold uppercase text-muted-foreground">
              Date *
            </label>
            <Input
              type="date"
              name="date"
              value={date}
              onChange={(event) => setDate(event.target.value)}
              required
              className="mt-1 rounded-xl bg-warm"
            />
          </div>
          {state.status === "error" && state.message ? (
            <p role="alert" className="text-sm text-red-600">
              {state.message}
            </p>
          ) : null}
          <div className="mt-2 flex justify-end gap-2 border-t border-border pt-4">
            <Button
              type="button"
              variant="ghost"
              className="rounded-xl bg-warm font-bold"
              onClick={() => handleOpenChange(false)}
              disabled={isPending}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={isPending}
              className="rounded-xl bg-success-soft font-extrabold text-success-ink hover:bg-green-200"
            >
              {isPending ? "Confirming..." : "Confirm Top-up"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}

export function FeedbackModal({ studentId }: { studentId: string }) {
  const [open, setOpen] = useState(false);
  const { state, formAction, isPending } = useStudentFormAction(
    createFeedbackAction,
    () => setOpen(false),
  );

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button className="h-auto rounded-xl bg-purple-600 py-2 text-xs font-extrabold text-white hover:bg-purple-700">
          <span>+</span> Create Feedback
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-lg rounded-[24px] p-7">
        <DialogHeader>
          <DialogTitle className="text-lg font-extrabold text-ink">
            Create Progress Report / Feedback
          </DialogTitle>
        </DialogHeader>
        <form action={formAction} className="flex flex-col gap-4">
          <input type="hidden" name="studentId" value={studentId} />

          <div>
            <label className="text-[11px] font-extrabold uppercase text-muted-foreground">
              Type *
            </label>
            <select
              name="type"
              className="mt-1 w-full rounded-xl border border-border bg-warm px-3 py-2 text-sm font-semibold"
            >
              <option value="Session Progress Report">
                Session Progress Report
              </option>
              <option value="Custom Teacher Feedback">
                Custom Teacher Feedback
              </option>
            </select>
          </div>
          <div>
            <label className="text-[11px] font-extrabold uppercase text-muted-foreground">
              Teacher *
            </label>
            <Input
              name="teacher"
              defaultValue="Alex"
              required
              className="mt-1 rounded-xl bg-warm"
            />
          </div>
          <div>
            <label className="text-[11px] font-extrabold uppercase text-muted-foreground">
              Content *
            </label>
            <Textarea
              name="content"
              rows={4}
              defaultValue="Student demonstrated exceptional problem-solving skills."
              required
              className="mt-1 resize-none rounded-xl bg-warm"
            />
          </div>
          {state.status === "error" && state.message ? (
            <p role="alert" className="text-sm text-red-600">
              {state.message}
            </p>
          ) : null}
          <div className="mt-2 flex justify-end gap-2 border-t border-border pt-4">
            <Button
              type="button"
              variant="ghost"
              className="rounded-xl bg-warm font-bold"
              onClick={() => setOpen(false)}
              disabled={isPending}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={isPending}
              className="rounded-xl bg-purple-600 font-extrabold text-white hover:bg-purple-700"
            >
              {isPending ? "Sending..." : "Save & Send 📤"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
