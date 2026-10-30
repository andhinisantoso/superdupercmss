"use client";

import { useState, useTransition } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useToast } from "@/components/ui/toast";
import { IDLE_FORM_STATE } from "@/lib/types/forms";
import type { FormState } from "@/lib/types/forms";
import type { EnrollmentRecord, RolloverRecord } from "@/lib/types/sales";
import { generateInvoiceAction } from "@/server/actions/sales";

interface SourceItem {
  id: string;
  label: string;
  student: string;
  parent: string;
  program: string;
  package: string;
  session: string;
  price: number;
  manual?: boolean;
}

export function GenerateInvoiceModal({ 
  children,
  enrollments,
  rollovers,
  initialSourceId,
}: { 
  children: React.ReactNode;
  enrollments: EnrollmentRecord[];
  rollovers: RolloverRecord[];
  initialSourceId?: string;
}) {
  const [open, setOpen] = useState(false);
  const { toast } = useToast();
  const [state, setState] = useState<FormState>(IDLE_FORM_STATE);
  const [isPending, startTransition] = useTransition();

  const [selectedSource, setSelectedSource] = useState<SourceItem | null>(null);
  const [additionalItems, setAdditionalItems] = useState<{id: string, val: number}[]>([]);
  const [discounts, setDiscounts] = useState<{id: string, val: number, type: 'fixed'|'percent'}[]>([]);
  const [invoiceDate, setInvoiceDate] = useState("");
  const [dueDate, setDueDate] = useState("");
  const [manualAmount, setManualAmount] = useState(0);

  const resetState = () => {
    setSelectedSource(null);
    setAdditionalItems([]);
    setDiscounts([]);
    setState(IDLE_FORM_STATE);
    setInvoiceDate("");
    setDueDate("");
    setManualAmount(0);
  };

  const getSource = (val: string): SourceItem | null => {
    if (val === "manual") {
      return {
        id: "manual",
        label: "Manual Invoice",
        student: "",
        parent: "",
        program: "",
        package: "",
        session: "",
        price: 0,
        manual: true,
      };
    }

    const [type, id] = val.split("_", 2);
    if (type === "enroll") {
      const enrollment = enrollments.find((item) => item.id === id);
      if (enrollment) {
        const price = Number(
          enrollment.package.match(/Rp\s*([\d,.]+)/)?.[1]?.replace(/[^\d]/g, "") ?? 0,
        );
        return {
          id: val,
          label: "Enrollment",
          student: enrollment.student,
          parent: enrollment.parent,
          program: enrollment.program,
          package: enrollment.package,
          session: enrollment.session,
          price,
        };
      }
    } else if (type === "rollover") {
      const rollover = rollovers.find((item) => item.id === id);
      if (rollover) {
        const price = Number(
          rollover.product.match(/Rp\s*([\d,.]+)/)?.[1]?.replace(/[^\d]/g, "") ?? 0,
        );
        return {
          id: val,
          label: "Rollover",
          student: rollover.student,
          parent: `Parent of ${rollover.student}`,
          program: rollover.course,
          package: rollover.product,
          session: rollover.session,
          price,
        };
      }
    }
    return null;
  };

  const handleOpenChange = (nextOpen: boolean) => {
    setOpen(nextOpen);
    if (nextOpen) {
      const today = new Date();
      const due = new Date(today);
      due.setDate(due.getDate() + 5);
      const toLocalDate = (date: Date) => {
        const year = date.getFullYear();
        const month = String(date.getMonth() + 1).padStart(2, "0");
        const day = String(date.getDate()).padStart(2, "0");
        return `${year}-${month}-${day}`;
      };
      setInvoiceDate(toLocalDate(today));
      setDueDate(toLocalDate(due));
      setAdditionalItems([{ id: crypto.randomUUID(), val: 0 }]);
      setDiscounts([{ id: crypto.randomUUID(), val: 0, type: "fixed" }]);
      const source = initialSourceId ? getSource(initialSourceId) : null;
      setSelectedSource(source);
      setManualAmount(0);
    } else {
      resetState();
    }
  };

  const formAction = (formData: FormData) => {
    startTransition(async () => {
      try {
        const nextState = await generateInvoiceAction(state, formData);
        setState(nextState);
        if (nextState.status === "success") {
          handleOpenChange(false);
          toast(nextState.message ?? "Invoice generated successfully.");
        }
      } catch (error) {
        console.error("Failed to generate sales invoice", error);
        setState({ status: "error", message: "Failed to generate invoice. Please try again." });
      }
    });
  };

  const handleSourceChange = (val: string) => {
    setSelectedSource(val ? getSource(val) : null);
    if (val === "manual") setManualAmount(0);
  };

  const addExtraItem = () => setAdditionalItems([...additionalItems, { id: crypto.randomUUID(), val: 0 }]);
  const updateExtraItem = (id: string, val: number) => setAdditionalItems(additionalItems.map(item => item.id === id ? { ...item, val } : item));
  const removeExtraItem = (id: string) => setAdditionalItems(additionalItems.filter(i => i.id !== id));

  const addDisc = () => setDiscounts([...discounts, { id: crypto.randomUUID(), val: 0, type: 'fixed' }]);
  const updateDisc = (id: string, val: number, type: 'fixed'|'percent') => setDiscounts(discounts.map(d => d.id === id ? { ...d, val, type } : d));
  const removeDisc = (id: string) => setDiscounts(discounts.filter(d => d.id !== id));

  let finalTotal = selectedSource
    ? selectedSource.manual ? manualAmount : selectedSource.price
    : 0;
  additionalItems.forEach(i => finalTotal += i.val);
  discounts.forEach(d => {
    if (d.type === 'fixed') finalTotal -= d.val;
    else if (d.type === 'percent') finalTotal = Math.round(finalTotal * (1 - d.val));
  });
  if (finalTotal < 0) finalTotal = 0;

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent className="max-w-2xl rounded-[24px] p-7 max-h-[90vh] overflow-y-auto">
        <DialogHeader className="border-b border-border pb-3.5 mb-4">
          <DialogTitle className="text-lg font-extrabold text-ink">Create Invoice from Enrollment / Rollover</DialogTitle>
        </DialogHeader>

        <form action={formAction} className="flex flex-col gap-4">
          <div className="bg-primary/10 p-3 rounded-xl border border-primary/20">
            <label className="text-[11px] font-extrabold text-primary uppercase">Select Student Source</label>
            <select name="sourceId" value={selectedSource?.id ?? ""} onChange={(e) => handleSourceChange(e.target.value)} className="w-full bg-white border border-primary/30 rounded-xl px-3 py-2 text-sm mt-1 outline-none text-ink">
              <option value="">-- Choose Student Source --</option>
              <option value="manual">Manual Invoice (No Enrollment Source)</option>
              <optgroup label="New Enrollments">
                {enrollments.map(e => <option key={e.id} value={`enroll_${e.id}`}>Enroll: {e.student} ({e.program})</option>)}
              </optgroup>
              <optgroup label="Rollover Requests">
                {rollovers.map(r => <option key={r.id} value={`rollover_${r.id}`}>Rollover: {r.student} ({r.product})</option>)}
              </optgroup>
            </select>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div><label className="text-[11px] font-extrabold text-muted-foreground uppercase">Student Name</label><Input name="studentName" value={selectedSource?.student || ''} readOnly={!selectedSource?.manual} onChange={(event) => setSelectedSource((current) => current ? { ...current, student: event.target.value } : current)} required={selectedSource?.manual} className="bg-warm mt-1 rounded-xl"/></div>
            <div><label className="text-[11px] font-extrabold text-muted-foreground uppercase">Parent Name</label><Input name="parentName" value={selectedSource?.parent || ''} readOnly={!selectedSource?.manual} onChange={(event) => setSelectedSource((current) => current ? { ...current, parent: event.target.value } : current)} required={selectedSource?.manual} className="bg-warm mt-1 rounded-xl"/></div>
          </div>
          <div>
            <label className="text-[11px] font-extrabold text-muted-foreground uppercase">Enrolled Program / Package</label>
            <Input name="program" value={selectedSource?.program ?? ""} readOnly={!selectedSource?.manual} onChange={(event) => setSelectedSource((current) => current ? { ...current, program: event.target.value } : current)} required={selectedSource?.manual} className="bg-warm mt-1 rounded-xl"/>
          </div>
          <div>
            <label className="text-[11px] font-extrabold text-muted-foreground uppercase">Purchased Product Package</label>
            <Input name="package" value={selectedSource?.package ?? ""} readOnly={!selectedSource?.manual} onChange={(event) => setSelectedSource((current) => current ? { ...current, package: event.target.value } : current)} className="bg-warm mt-1 rounded-xl"/>
          </div>
          <div>
            <label className="text-[11px] font-extrabold text-muted-foreground uppercase">Assigned Class Session</label>
            <Input name="session" value={selectedSource?.session ?? ""} readOnly={!selectedSource?.manual} onChange={(event) => setSelectedSource((current) => current ? { ...current, session: event.target.value } : current)} className="bg-warm mt-1 rounded-xl"/>
          </div>
          {selectedSource?.manual && (
            <div><label className="text-[11px] font-extrabold text-muted-foreground uppercase">Amount (IDR)</label><Input name="manualAmount" type="number" min={1} value={manualAmount || ""} onChange={(event) => setManualAmount(Number(event.target.value))} required className="mt-1 rounded-xl bg-warm" /></div>
          )}

          <div className="bg-warm border border-border p-4 rounded-xl">
            <h4 className="text-[11px] font-extrabold text-primary uppercase tracking-wide mb-3">🧾 Invoice Adjustments</h4>
            
            <div className="mb-4">
              <div className="flex justify-between items-center mb-2">
                <label className="text-xs font-bold text-ink">Additional Items</label>
                <Button type="button" onClick={addExtraItem} className="h-6 px-3 text-[10px] bg-primary rounded-lg text-white">+ Add Item</Button>
              </div>
              <div className="flex flex-col gap-2">
                {additionalItems.map((item) => (
                  <div key={item.id} className="flex gap-2 items-center">
                    <select name="additionalItems" defaultValue="0" className="flex-1 bg-white border border-border rounded-lg px-3 py-1.5 text-xs outline-none" onChange={(e) => updateExtraItem(item.id, Number(e.target.value))}>
                      <option value="0">None</option>
                      <option value="500000">Student Deposit (Rp 500,000)</option>
                        <option value="250000">Curriculum Kit &amp; Book (Rp 250,000)</option>
                        <option value="150000">Kodecoon T-Shirt &amp; Badge (Rp 150,000)</option>
                    </select>
                    <Button type="button" onClick={() => removeExtraItem(item.id)} className="bg-danger-soft text-rose-600 h-8 w-8 p-0 rounded-lg">✕</Button>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <div className="flex justify-between items-center mb-2">
                <label className="text-xs font-bold text-ink">Discounts / Vouchers</label>
                <Button type="button" onClick={addDisc} className="h-6 px-3 text-[10px] bg-primary rounded-lg text-white">+ Add Discount</Button>
              </div>
              <div className="flex flex-col gap-2">
                {discounts.map((disc) => (
                  <div key={disc.id} className="flex gap-2 items-center">
                    <select name="discounts" defaultValue="0" className="flex-1 bg-white border border-border rounded-lg px-3 py-1.5 text-xs outline-none" onChange={(e) => {
                      const valStr = e.target.value;
                      if(valStr === "0") updateDisc(disc.id, 0, 'fixed');
                      else if(valStr === "200000") updateDisc(disc.id, 200000, 'fixed');
                      else if(valStr === "300000") updateDisc(disc.id, 300000, 'fixed');
                      else if(valStr === "0.1") updateDisc(disc.id, 0.1, 'percent');
                    }}>
                      <option value="0">No Discount</option>
                      <option value="200000">Early Bird Discount (- Rp 200,000)</option>
                      <option value="300000">Sibling Discount (- Rp 300,000)</option>
                      <option value="0.1">Voucher 10% Off</option>
                    </select>
                    <Button type="button" onClick={() => removeDisc(disc.id)} className="bg-danger-soft text-rose-600 h-8 w-8 p-0 rounded-lg">✕</Button>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-[11px] font-extrabold text-muted-foreground uppercase">Created By *</label>
              <select name="inCharge" className="w-full bg-warm border border-border rounded-xl px-3 py-2 text-sm mt-1 outline-none">
                <option value="Alexandra (Central Manager)">Alexandra (Central Manager)</option>
                <option value="Budi (Central Manager)">Budi (Central Manager)</option>
                <option value="Kevin (Branch Staff)">Kevin (Branch Staff)</option>
                <option value="Clarissa (Branch Staff)">Clarissa (Branch Staff)</option>
              </select>
            </div>
            <div>
              <label className="text-[11px] font-extrabold text-muted-foreground uppercase">Calculated Total</label>
              <Input value={`Rp ${finalTotal.toLocaleString('id-ID')}`} readOnly className="bg-success-soft text-success-ink font-extrabold text-sm mt-1 rounded-xl border-green-200" />
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3">
            <div><label className="text-[11px] font-extrabold text-muted-foreground uppercase">Invoice Date (Automated)</label><Input name="invDate" value={invoiceDate} readOnly type="date" required className="bg-warm mt-1 rounded-xl"/></div>
            <div><label className="text-[11px] font-extrabold text-muted-foreground uppercase">Due Date (Auto 5 Days)</label><Input name="dueDate" value={dueDate} readOnly type="date" required className="bg-warm mt-1 rounded-xl text-rose-600 font-bold"/></div>
            <div>
              <label className="text-[11px] font-extrabold text-muted-foreground uppercase">Status</label>
              <select name="status" className="w-full bg-warm border border-border rounded-xl px-3 py-2 text-sm mt-1 outline-none">
                <option value="Overdue">Overdue (Unpaid)</option>
                <option value="Paid">Paid</option>
                <option value="Voided">Voided</option>
              </select>
            </div>
          </div>

          <div className="flex justify-end gap-2 mt-2 pt-4 border-t border-border">
            <Button type="button" variant="ghost" onClick={() => setOpen(false)}>Cancel</Button>
            <Button type="submit" disabled={isPending || !selectedSource} className="bg-primary text-white">{isPending ? "Generating..." : "Generate Invoice"}</Button>
          </div>
          {state.status === "error" && state.message ? <p role="alert" className="text-sm text-red-600">{state.message}</p> : null}
        </form>
      </DialogContent>
    </Dialog>
  );
}