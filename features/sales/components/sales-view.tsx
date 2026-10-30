"use client";

import { useState, useTransition } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useToast } from "@/components/ui/toast";
import {
  EnrollModal,
  ManageEnrollmentModal,
  RolloverModal,
  TrialModal,
} from "./sales-modals";
import { GenerateInvoiceModal } from "./generate-invoice-modal";
import { DocumentPreviewModal } from "./document-preview-modal";
import { updateInvoiceStatusAction } from "@/server/actions/sales";
import type { InvoiceStatus, SalesData, SalesTab } from "@/lib/types/sales";

const INVOICE_STATUSES: InvoiceStatus[] = ["Paid", "Overdue", "Pending Payment", "Voided"];

function formatInvoiceDate(value: string) {
  if (!value) return "-";
  const parsed = /^\d{4}-\d{2}-\d{2}$/.test(value)
    ? new Date(`${value}T00:00:00`)
    : new Date(value);
  return Number.isNaN(parsed.getTime())
    ? value
    : new Intl.DateTimeFormat("en-GB", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      }).format(parsed);
}

export function SalesView({ data, activeTab }: { data: SalesData, activeTab: SalesTab }) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const { toast } = useToast();
  const [isUpdating, startTransition] = useTransition();
  const [actionMessage, setActionMessage] = useState("");

  const updateFilter = (key: string, value: string) => {
    const params = new URLSearchParams(searchParams.toString());
    if (pathname === "/sales") params.set("tab", activeTab);
    else params.delete("tab");
    if (value && value !== "ALL") params.set(key, value);
    else params.delete(key);
    const query = params.toString();
    router.replace(query ? `${pathname}?${query}` : pathname, { scroll: false });
  };

  const updateInvoiceStatus = (invoiceId: string, status: InvoiceStatus) => {
    startTransition(async () => {
      try {
        const result = await updateInvoiceStatusAction(invoiceId, status);
        setActionMessage(result.status === "success" ? "" : result.message ?? "Could not update invoice.");
        if (result.status === "success") {
          toast(result.message ?? "Invoice status updated.");
          router.refresh();
        }
      } catch (error) {
        console.error("Failed to update invoice status", error);
        setActionMessage("Could not update invoice status. Please try again.");
      }
    });
  };

  const exportCsv = () => {
    const records = {
      trial: data.trials,
      enroll: data.enrollments,
      rollover: data.rollovers,
      invoice: data.invoices,
    }[activeTab];
    const headers = records.length > 0 ? Object.keys(records[0]) : [];
    const escapeCell = (value: unknown) =>
      `"${String(value ?? "").replaceAll('"', '""')}"`;
    const rows = records.map((record) =>
      headers.map((header) => escapeCell(record[header as keyof typeof record])).join(","),
    );
    const csv = [headers.map(escapeCell).join(","), ...rows].join("\r\n");
    const url = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8" }));
    const link = document.createElement("a");
    link.href = url;
    link.download = `sales-${activeTab}.csv`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const getStatusColor = (status: string) => {
    if (status.includes("Success") || status === "Completed" || status === "Paid") return "bg-success-soft text-success-ink";
    if (status === "Enrolled") return "bg-purple-100 text-purple-700";
    if (status === "Voided") return "bg-gray-100 text-gray-700";
    if (status === "Canceled" || status === "Overdue") return "bg-danger-soft text-red-700";
    return "bg-warning-soft text-amber-700"; // Scheduled, Pending, Unpaid
  };

  return (
    <div>
      <section className="flex flex-wrap items-center justify-between gap-4 bg-card p-4 rounded-[24px] shadow-card mb-5 border border-border">
        <div className="flex items-center gap-2.5 flex-1 max-w-187.5 flex-wrap">
          <div className="flex items-center gap-2 bg-warm border border-border rounded-xl px-3 py-2 flex-1 min-w-50">
            <span className="text-muted-foreground">⌕</span>
            <Input 
              type="text" 
              placeholder="Search student, parent, status, invoice..." 
              className="border-0 outline-none bg-transparent text-xs w-full shadow-none h-auto p-0"
              defaultValue={searchParams.get("q") || ""}
              onChange={(e) => updateFilter("q", e.target.value)}
            />
          </div>
          <select
            className="border border-border bg-warm px-3 py-2 rounded-xl text-xs font-bold text-ink outline-none"
            defaultValue={searchParams.get("status") || "ALL"}
            onChange={(e) => updateFilter("status", e.target.value)}
          >
            <option value="ALL">All Status</option>
            <option value="Scheduled">Scheduled</option>
            <option value="Completed">Completed</option>
            <option value="Canceled">Canceled</option>
            <option value="Enrolled">Enrolled</option>
            <option value="Pending Payment">Pending Payment</option>
            <option value="Success Payment">Success Payment</option>
            <option value="Paid">Paid</option>
            <option value="Overdue">Overdue</option>
            <option value="Voided">Voided</option>
          </select>
          <Button type="button" variant="outline" onClick={exportCsv} className="rounded-xl font-extrabold text-xs bg-warm">📥 Export CSV</Button>
        </div>

        <div>
          {activeTab === "trial" && <TrialModal><Button className="bg-primary text-white rounded-xl font-extrabold text-xs"><span>+</span> Schedule New Trial</Button></TrialModal>}
          {activeTab === "enroll" && <EnrollModal refs={data.references} trialCandidates={data.trials.filter((t) => t.status !== "Enrolled")}><Button className="bg-primary text-white rounded-xl font-extrabold text-xs"><span>+</span> Enroll New Student</Button></EnrollModal>}
          {activeTab === "rollover" && <RolloverModal refs={data.references}><Button className="bg-primary text-white rounded-xl font-extrabold text-xs"><span>🔄</span> Process Rollover</Button></RolloverModal>}
          {activeTab === "invoice" && (<GenerateInvoiceModal enrollments={data.enrollments} rollovers={data.rollovers}><Button className="bg-primary text-white rounded-xl font-extrabold text-xs"><span>+</span> Create Invoice</Button></GenerateInvoiceModal>)}
        </div>
      </section>

      {actionMessage ? <p role="alert" className="mb-4 text-sm font-semibold text-danger-ink">{actionMessage}</p> : null}

      <div className="bg-card rounded-[24px] shadow-card overflow-x-auto border border-border">
        <Table className="text-xs">
          
          {activeTab === "trial" && (
            <>
              <TableHeader className="bg-warm"><TableRow>
                <TableHead>Child Student Profile</TableHead><TableHead>Parents Consultation</TableHead><TableHead>Conduct Trial Class</TableHead>
                <TableHead>Schedule Date</TableHead><TableHead>Schedule Time</TableHead><TableHead>Background</TableHead><TableHead>Notes</TableHead>
                <TableHead>Feedback</TableHead><TableHead>Status</TableHead><TableHead>Actions</TableHead>
              </TableRow></TableHeader>
              <TableBody>
                {data.trials.length === 0 ? <TableRow><TableCell colSpan={10} className="text-center py-6 text-muted-foreground">No trials found.</TableCell></TableRow> : data.trials.map((t) => (
                  <TableRow key={t.id}>
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-linear-to-br from-teal-500 to-blue-600 text-white grid place-items-center font-extrabold text-sm">{t.student.slice(0, 2).toUpperCase()}</div>
                        <div><div className="font-extrabold text-ink">{t.student}</div><div className="text-[11px] text-muted-foreground">{t.age}</div></div>
                      </div>
                    </TableCell>
                    <TableCell><div className="font-bold text-ink">{t.parent}</div><div className="text-[10px] text-muted-foreground">{t.phone}</div><div className="text-[10px] text-primary font-bold">{t.consultant}</div></TableCell>
                    <TableCell><Badge className="bg-primary/10 text-primary mb-1">{t.program}</Badge><div className="text-[10px] text-muted-foreground font-bold">{t.instructor}</div></TableCell>
                    <TableCell className="font-bold text-ink">{t.date}</TableCell>
                    <TableCell className="font-bold text-primary">{t.time}</TableCell>
                    <TableCell className="max-w-40 whitespace-normal">{t.background || "-"}</TableCell>
                    <TableCell className="max-w-40 whitespace-normal">{t.notes || "-"}</TableCell>
                    <TableCell className="max-w-40 whitespace-normal">{t.feedback || "-"}</TableCell>
                    <TableCell><Badge className={getStatusColor(t.status)}>{t.status}</Badge></TableCell>
                    <TableCell><TrialModal trial={t}><Button variant="ghost" className="bg-primary/10 text-primary h-auto py-1.5 px-3 text-[11px] font-extrabold rounded-lg hover:bg-primary/20">View Detail</Button></TrialModal></TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </>
          )}

          {activeTab === "enroll" && (
            <>
              <TableHeader className="bg-warm"><TableRow>
                <TableHead>Student & Parent Name</TableHead><TableHead>Enrolled Program</TableHead><TableHead>Product Package</TableHead>
                <TableHead>Class Session</TableHead><TableHead>Valid Until (6 Mos)</TableHead><TableHead>Status</TableHead><TableHead>Actions</TableHead>
              </TableRow></TableHeader>
              <TableBody>
                {data.enrollments.length === 0 ? <TableRow><TableCell colSpan={7} className="text-center py-6 text-muted-foreground">No enrollments found.</TableCell></TableRow> : data.enrollments.map((e) => (
                  <TableRow key={e.id}>
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-linear-to-br from-teal-500 to-blue-600 text-white grid place-items-center font-extrabold text-sm">{e.student.slice(0, 2).toUpperCase()}</div>
                        <div><div className="font-extrabold text-ink">{e.student}</div><div className="text-[11px] text-muted-foreground">Parent: {e.parent}</div></div>
                      </div>
                    </TableCell>
                    <TableCell><Badge className="bg-primary/10 text-primary">{e.program}</Badge></TableCell>
                    <TableCell><Badge className="bg-warning-soft text-amber-700 whitespace-normal text-left max-w-50">{e.package}</Badge></TableCell>
                    <TableCell className="font-bold text-ink max-w-50">{e.session}</TableCell>
                    <TableCell className="font-extrabold text-rose-600">📅 {e.validUntil}</TableCell>
                    <TableCell><Badge className={getStatusColor(e.status)}>{e.status}</Badge></TableCell>
                    <TableCell>
                      <div className="flex flex-col gap-1.5">
                        <ManageEnrollmentModal enrollment={e} refs={data.references}><Button variant="outline" className="h-auto rounded-lg px-3 py-1.5 text-[11px] font-extrabold">Manage</Button></ManageEnrollmentModal>
                        {data.invoices.some((invoice) => invoice.sourceId === `enroll_${e.id}`) ? (
                          <span className="px-2 py-1 text-center text-[10px] font-bold text-muted-foreground">Invoice Created</span>
                        ) : (
                          <GenerateInvoiceModal enrollments={data.enrollments} rollovers={data.rollovers} initialSourceId={`enroll_${e.id}`}>
                            <Button variant="ghost" className="h-auto rounded-lg bg-primary/10 px-2 py-1.5 text-[10px] font-extrabold text-primary hover:bg-primary/20">Create Invoice ➔</Button>
                          </GenerateInvoiceModal>
                        )}
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </>
          )}

          {activeTab === "rollover" && (
            <>
              <TableHeader className="bg-warm"><TableRow>
                <TableHead>Student Profile</TableHead><TableHead>Product Package</TableHead><TableHead>Course</TableHead>
                <TableHead>Credit Added</TableHead><TableHead>Class Session</TableHead><TableHead>Valid Until (6 Mos)</TableHead><TableHead>Status</TableHead><TableHead>Actions</TableHead>
              </TableRow></TableHeader>
              <TableBody>
                {data.rollovers.length === 0 ? <TableRow><TableCell colSpan={8} className="text-center py-6 text-muted-foreground">No rollovers found.</TableCell></TableRow> : data.rollovers.map((r) => (
                  <TableRow key={r.id}>
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-linear-to-br from-teal-500 to-blue-600 text-white grid place-items-center font-extrabold text-sm">{r.student.slice(0, 2).toUpperCase()}</div>
                        <div className="font-extrabold text-ink">{r.student}</div>
                      </div>
                    </TableCell>
                    <TableCell><Badge className="bg-warning-soft text-amber-700 whitespace-normal text-left max-w-50">{r.product}</Badge></TableCell>
                    <TableCell><Badge className="bg-primary/10 text-primary">{r.course}</Badge></TableCell>
                    <TableCell className="font-extrabold text-primary">+{r.creditsAdded} Credits</TableCell>
                    <TableCell className="max-w-50 font-bold text-ink">{r.session}</TableCell>
                    <TableCell className="font-extrabold text-rose-600">📅 {r.validUntil}</TableCell>
                    <TableCell><Badge className={getStatusColor(r.status)}>{r.status}</Badge></TableCell>
                    <TableCell>
                      <div className="flex flex-col gap-1.5">
                        <RolloverModal refs={data.references} initialStudentName={r.student}>
                          <Button variant="outline" className="h-auto rounded-lg px-3 py-1.5 text-[11px] font-extrabold">Refill Credits</Button>
                        </RolloverModal>
                        {data.invoices.some((invoice) => invoice.sourceId === `rollover_${r.id}`) ? (
                          <span className="px-2 py-1 text-center text-[10px] font-bold text-muted-foreground">Invoice Created</span>
                        ) : (
                          <GenerateInvoiceModal enrollments={data.enrollments} rollovers={data.rollovers} initialSourceId={`rollover_${r.id}`}>
                            <Button variant="ghost" className="h-auto rounded-lg bg-primary/10 px-2 py-1.5 text-[10px] font-extrabold text-primary hover:bg-primary/20">Create Invoice ➔</Button>
                          </GenerateInvoiceModal>
                        )}
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </>
          )}

          {activeTab === "invoice" && (
            <>
            <TableHeader className="bg-warm"><TableRow>
              <TableHead>Invoice ID</TableHead><TableHead>Invoice Date</TableHead><TableHead>Student & Parent</TableHead>
              <TableHead>Program / Items</TableHead><TableHead>In Charge</TableHead><TableHead>Amount</TableHead>
              <TableHead>Due Date</TableHead><TableHead>Status</TableHead><TableHead>View / Download</TableHead><TableHead>Update Status</TableHead>
            </TableRow></TableHeader>
            <TableBody>
            {data.invoices.length === 0 ? <TableRow><TableCell colSpan={10} className="text-center py-6 text-muted-foreground">No invoices found.</TableCell></TableRow> : data.invoices.map((inv) => (
                <TableRow key={inv.id}>
                <TableCell className="font-extrabold text-primary">{inv.id}</TableCell>
                <TableCell className="font-bold text-ink">{formatInvoiceDate(inv.invDate)}</TableCell>
                <TableCell>
                    <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-linear-to-br from-teal-500 to-blue-600 text-white grid place-items-center font-extrabold text-sm">{inv.student.slice(0, 2).toUpperCase()}</div>
                    <div><div className="font-extrabold text-ink">{inv.student}</div><div className="text-[11px] text-muted-foreground">Parent: {inv.parent}</div><div className="text-[10px] text-muted-foreground">{inv.phone || inv.email || "—"}</div></div>
                    </div>
                </TableCell>
                <TableCell className="max-w-56 whitespace-normal text-xs font-bold">{inv.program}{inv.session ? <div className="mt-1 text-[10px] font-normal text-muted-foreground">{inv.session}</div> : null}</TableCell>
                <TableCell><Badge className="bg-primary/10 text-primary">{inv.inCharge || "Staff"}</Badge></TableCell>
                <TableCell className="font-extrabold text-ink">{inv.amount}</TableCell>
                <TableCell className="font-bold text-rose-600">{formatInvoiceDate(inv.dueDate)}</TableCell>
                <TableCell><Badge className={getStatusColor(inv.status)}>{inv.status}</Badge></TableCell>
                <TableCell>
                    <DocumentPreviewModal invoice={inv}>
                        <Button variant="ghost" className="h-auto rounded-lg bg-primary/10 px-3 py-1.5 text-[10px] font-extrabold text-primary hover:bg-primary/20">📄 Preview{inv.status === "Paid" ? " & Receipt" : ""}</Button>
                    </DocumentPreviewModal>
                </TableCell>
                <TableCell>
                    <select
                        key={`${inv.id}-${inv.status}`}
                        className="bg-warm border border-border rounded-lg px-2 py-1 text-[10px] font-bold outline-none"
                        defaultValue=""
                        disabled={isUpdating}
                        onChange={(e) => {
                          const status = INVOICE_STATUSES.find(
                            (option) => option === e.target.value,
                          );
                          if (status) updateInvoiceStatus(inv.id, status);
                        }}
                    >
                        <option value="" disabled>Update Status</option>
                        <option value="Paid">Mark Paid</option>
                        <option value="Overdue">Mark Overdue</option>
                        <option value="Voided">Mark Voided</option>
                    </select>
                </TableCell>
                </TableRow>
            ))}
              </TableBody>
            </>
          )}

        </Table>
      </div>
    </div>
  );
}