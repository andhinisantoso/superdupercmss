"use client";

import { useState, useTransition } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { IDLE_FORM_STATE } from "@/lib/types/forms";
import type { FormState } from "@/lib/types/forms";
import { saveVoucherAction } from "@/server/actions/products";
import { Voucher } from "@/lib/types/products";

export function VoucherModal({ 
  voucher, 
  children 
}: { 
  voucher?: Voucher;
  children: React.ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const [state, setState] = useState<FormState>(IDLE_FORM_STATE);
  const [isPending, startTransition] = useTransition();

  function handleOpenChange(nextOpen: boolean) {
    setOpen(nextOpen);
    if (!nextOpen) setState(IDLE_FORM_STATE);
  }

  function handleSubmit(formData: FormData) {
    startTransition(async () => {
      try {
        const nextState = await saveVoucherAction(state, formData);
        setState(nextState);
        if (nextState.status === "success") handleOpenChange(false);
      } catch (error) {
        console.error("Failed to save voucher", error);
        setState({
          status: "error",
          message: "Failed to save voucher. Please try again.",
        });
      }
    });
  }

  const titleText = voucher ? `Edit Voucher: ${voucher.code}` : "Create Voucher / Discount";

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent className="max-w-xl rounded-[24px] p-7">
        <DialogHeader className="border-b border-border pb-3.5 mb-4">
          <DialogTitle className="text-lg font-extrabold text-ink">{titleText}</DialogTitle>
        </DialogHeader>

        <form action={handleSubmit} className="flex flex-col gap-4">
          {voucher?.id && <input type="hidden" name="id" value={voucher.id} />}
          
          <div className="grid grid-cols-2 gap-3">
            <div className="flex flex-col gap-1">
              <label className="text-[11px] font-extrabold text-muted-foreground uppercase tracking-wide">Voucher Code *</label>
              <Input name="code" defaultValue={voucher?.code || "SUMMERPROMO"} required className="bg-warm rounded-xl uppercase" />
            </div>
            <div className="flex flex-col gap-1">
              <label className="text-[11px] font-extrabold text-muted-foreground uppercase tracking-wide">Voucher Title / Desc *</label>
              <Input name="title" defaultValue={voucher?.title || "Summer Coding Camp 15% OFF"} required className="bg-warm rounded-xl" />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="flex flex-col gap-1">
              <label className="text-[11px] font-extrabold text-muted-foreground uppercase tracking-wide">Discount Type *</label>
              <select name="type" defaultValue={voucher?.type || "Percentage (%)"} className="bg-warm border border-border rounded-xl px-3 py-2.5 text-xs font-semibold outline-none focus:border-primary">
                <option value="Percentage (%)">Percentage (%)</option>
                <option value="Fixed Amount (IDR)">Fixed Amount (IDR)</option>
              </select>
            </div>
            <div className="flex flex-col gap-1">
              <label className="text-[11px] font-extrabold text-muted-foreground uppercase tracking-wide">Discount Value *</label>
              <Input name="value" defaultValue={voucher?.value || "15%"} required className="bg-warm rounded-xl" />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="flex flex-col gap-1">
              <label className="text-[11px] font-extrabold text-muted-foreground uppercase tracking-wide">Valid Period *</label>
              <Input name="period" defaultValue={voucher?.period || "Dec 2026"} required className="bg-warm rounded-xl" />
            </div>
            <div className="flex flex-col gap-1">
              <label className="text-[11px] font-extrabold text-muted-foreground uppercase tracking-wide">Status *</label>
              <select name="status" defaultValue={voucher?.status || "Active"} className="bg-warm border border-border rounded-xl px-3 py-2.5 text-xs font-semibold outline-none focus:border-primary">
                <option value="Active">Active</option>
                <option value="Expired">Expired</option>
              </select>
            </div>
          </div>

          <div className="flex justify-end gap-2 mt-2 pt-4 border-t border-border">
            <Button type="button" variant="ghost" className="bg-warm rounded-xl font-bold" onClick={() => handleOpenChange(false)} disabled={isPending}>Cancel</Button>
            <Button type="submit" disabled={isPending} className="bg-purple-600 text-white rounded-xl font-extrabold hover:bg-purple-700">
              {isPending ? "Saving..." : "Save Voucher"}
            </Button>
          </div>
          {state.status === "error" && state.message ? (
            <p role="alert" className="text-sm text-red-600">
              {state.message}
            </p>
          ) : null}
        </form>
      </DialogContent>
    </Dialog>
  );
}