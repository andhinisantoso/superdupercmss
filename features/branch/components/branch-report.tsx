"use client";

import {
  Building2,
  CalendarDays,
  Download,
  Pencil,
  Printer,
  Plus,
  Trash2,
  Users,
} from "lucide-react";
import { useRouter, useSearchParams } from "next/navigation";
import { useState, useTransition } from "react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { useToast } from "@/components/ui/toast";
import type {
  BranchExpense,
  BranchExpenseCategory,
  BranchReportData,
} from "@/lib/types/branch";
import {
  deleteBranchExpenseAction,
  saveBranchExpenseAction,
} from "@/server/actions/branch";

const EXPENSE_CATEGORIES: BranchExpenseCategory[] = [
  "Facility & Rent",
  "Marketing",
  "Asset Purchases",
  "Operations",
];

const CURRENCY = new Intl.NumberFormat("id-ID");

function formatIdr(amount: number) {
  return `Rp ${CURRENCY.format(amount)}`;
}

function formatDate(value: string) {
  const parsed = /^\d{4}-\d{2}-\d{2}$/.test(value)
    ? new Date(`${value}T00:00:00`)
    : new Date(value);
  if (Number.isNaN(parsed.getTime())) return value;
  return new Intl.DateTimeFormat("en-US", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(parsed);
}

function ExpenseDialog({
  expense,
  children,
}: {
  expense?: BranchExpense;
  children: React.ReactNode;
}) {
  const router = useRouter();
  const { toast } = useToast();
  const [open, setOpen] = useState(false);
  const [isPending, startTransition] = useTransition();
  const [errorMessage, setErrorMessage] = useState("");

  const handleSubmit = (formData: FormData) => {
    startTransition(async () => {
      try {
        const result = await saveBranchExpenseAction(
          { status: "idle" },
          formData,
        );
        if (result.status === "success") {
          setOpen(false);
          setErrorMessage("");
          toast(result.message ?? "Expense saved.");
          router.refresh();
          return;
        }
        setErrorMessage(result.message ?? "Could not save this expense.");
      } catch (error) {
        console.error("Failed to save branch expense", error);
        setErrorMessage("Could not save this expense. Please try again.");
      }
    });
  };

  return (
    <Dialog
      open={open}
      onOpenChange={(nextOpen) => {
        setOpen(nextOpen);
        if (nextOpen) setErrorMessage("");
      }}
    >
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>
            {expense ? "Edit Branch Spending" : "Record New Branch Spending"}
          </DialogTitle>
          <DialogDescription>
            Spending is recorded for the Setiabudi branch. Payroll entries are
            system-locked and cannot be changed here.
          </DialogDescription>
        </DialogHeader>
        <form action={handleSubmit} className="space-y-4">
          {expense ? <input type="hidden" name="id" value={expense.id} /> : null}
          <div className="space-y-1.5">
            <label htmlFor="branch-expense-location" className="text-xs font-bold text-ink">
              Branch Location
            </label>
            <Input
              id="branch-expense-location"
              value="Setiabudi"
              readOnly
              disabled
              className="bg-warm"
            />
          </div>
          <div className="space-y-1.5">
            <label htmlFor="branch-expense-category" className="text-xs font-bold text-ink">
              Category
            </label>
            <select
              id="branch-expense-category"
              name="category"
              defaultValue={expense?.category ?? "Marketing"}
              required
              className="h-10 w-full rounded-xl border border-border bg-warm px-3 text-sm text-ink outline-none focus-visible:ring-2 focus-visible:ring-primary/30"
            >
              {EXPENSE_CATEGORIES.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>
          </div>
          <div className="space-y-1.5">
            <label htmlFor="branch-expense-description" className="text-xs font-bold text-ink">
              Expense Description / Purpose
            </label>
            <Input
              id="branch-expense-description"
              name="description"
              defaultValue={expense?.description}
              placeholder="e.g. Purchase of 5 new STEM Robotics Kits"
              maxLength={160}
              required
            />
          </div>
          <div className="space-y-1.5">
            <label htmlFor="branch-expense-recipient" className="text-xs font-bold text-ink">
              Recipient / Vendor / Employee
            </label>
            <Input
              id="branch-expense-recipient"
              name="recipient"
              defaultValue={expense?.recipient}
              placeholder="e.g. Vendor or employee name"
              maxLength={120}
              required
            />
          </div>
          <div className="space-y-1.5">
            <label htmlFor="branch-expense-amount" className="text-xs font-bold text-ink">
              Amount (IDR)
            </label>
            <Input
              id="branch-expense-amount"
              name="amount"
              type="number"
              min={1}
              step={1}
              defaultValue={expense?.amount}
              placeholder="e.g. 2500000"
              required
            />
          </div>
          {errorMessage ? (
            <p role="alert" className="text-sm font-semibold text-danger-ink">
              {errorMessage}
            </p>
          ) : null}
          <DialogFooter>
            <Button
              type="button"
              variant="ghost"
              onClick={() => setOpen(false)}
              disabled={isPending}
            >
              Cancel
            </Button>
            <Button type="submit" disabled={isPending}>
              {isPending
                ? "Saving..."
                : expense
                  ? "Update Expense"
                  : "Save Expense"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}

function SpendingTable({
  expenses,
  onDelete,
  isDeleting,
}: {
  expenses: BranchExpense[];
  onDelete: (expense: BranchExpense) => void;
  isDeleting: boolean;
}) {
  return (
    <div className="overflow-x-auto rounded-2xl border border-border">
      <table className="w-full min-w-[900px] border-collapse text-left text-xs">
        <thead className="bg-warm">
          <tr>
            {[
              "Category",
              "Expense Item / Purpose",
              "Recipients / Staff",
              "Date",
              "Amount (IDR)",
              "Status",
              "Action",
            ].map((heading) => (
              <th
                key={heading}
                className="whitespace-nowrap border-b border-border px-4 py-4 text-[10px] font-extrabold uppercase tracking-wide text-muted-foreground"
              >
                {heading}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {expenses.length === 0 ? (
            <tr>
              <td
                colSpan={7}
                className="px-4 py-10 text-center text-sm text-muted-foreground"
              >
                No spending items recorded.
              </td>
            </tr>
          ) : (
            expenses.map((expense) => (
              <tr
                key={expense.id}
                className="border-b border-border/70 last:border-0 hover:bg-secondary/40"
              >
                <td className="px-4 py-4">
                  <Badge className="bg-primary/10 text-primary">
                    {expense.category}
                  </Badge>
                </td>
                <td className="px-4 py-4 font-bold text-ink">
                  {expense.description}
                </td>
                <td className="px-4 py-4 text-muted-foreground">
                  {expense.recipient}
                </td>
                <td className="whitespace-nowrap px-4 py-4">
                  {formatDate(expense.date)}
                </td>
                <td className="whitespace-nowrap px-4 py-4 font-extrabold text-rose-600">
                  {formatIdr(expense.amount)}
                </td>
                <td className="px-4 py-4">
                  <Badge className="bg-success-soft text-success-ink">
                    {expense.status}
                  </Badge>
                </td>
                <td className="px-4 py-4 text-center">
                  {expense.locked ? (
                    <Badge className="bg-gray-100 text-gray-600">
                      🔒 Fixed Payroll
                    </Badge>
                  ) : (
                    <div className="flex items-center justify-center gap-1.5">
                      <ExpenseDialog expense={expense}>
                        <Button
                          type="button"
                          variant="outline"
                          size="sm"
                          className="border-teal-100 bg-teal-50 text-teal-700 hover:bg-teal-600 hover:text-white"
                        >
                          <Pencil className="size-3.5" />
                          Edit
                        </Button>
                      </ExpenseDialog>
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        disabled={isDeleting}
                        onClick={() => onDelete(expense)}
                        className="border-rose-100 bg-rose-50 text-rose-700 hover:bg-rose-600 hover:text-white"
                      >
                        <Trash2 className="size-3.5" />
                        Delete
                      </Button>
                    </div>
                  )}
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}

export function BranchReport({ report }: { report: BranchReportData }) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { toast } = useToast();
  const [isDeleting, startDeleteTransition] = useTransition();
  const [actionMessage, setActionMessage] = useState("");

  const totalExpenses = report.expenses.reduce(
    (total, expense) => total + expense.amount,
    0,
  );
  const netProfit = report.revenue - totalExpenses;
  const margin = report.revenue
    ? Math.round((netProfit / report.revenue) * 100)
    : 0;
  const categoryTotal = (category: string) =>
    report.expenses.reduce(
      (total, expense) =>
        total +
        (expense.category.toLowerCase().includes(category) ||
        (category === "asset" &&
          !["salary", "facility", "marketing"].some((name) =>
            expense.category.toLowerCase().includes(name),
          ))
          ? expense.amount
          : 0),
      0,
    );

  const updatePeriod = (period: string) => {
    const params = new URLSearchParams(searchParams.toString());
    params.set("period", period);
    router.replace(`/branch?${params.toString()}`, { scroll: false });
  };

  const exportCsv = () => {
    const headers = [
      "Category",
      "Description",
      "Recipient",
      "Date",
      "Amount_IDR",
      "Status",
    ];
    const escape = (value: string | number) => {
      const text = String(value);
      const safeText = typeof value === "string" && /^[=+\-@]/.test(text)
        ? `'${text}`
        : text;
      return `"${safeText.replaceAll('"', '""')}"`;
    };
    const rows = report.expenses.map((expense) =>
      [
        expense.category,
        expense.description,
        expense.recipient,
        formatDate(expense.date),
        expense.amount,
        expense.status,
      ]
        .map(escape)
        .join(","),
    );
    const csv = [headers.map(escape).join(","), ...rows].join("\r\n");
    const url = URL.createObjectURL(
      new Blob([csv], { type: "text/csv;charset=utf-8" }),
    );
    const link = document.createElement("a");
    link.href = url;
    link.download = `Kodecoon_${report.branchName}_Branch_Financial_Report.csv`;
    link.click();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
    toast(`CSV exported for ${report.branchName} branch.`);
  };

  const deleteExpense = (expense: BranchExpense) => {
    if (!window.confirm(`Delete "${expense.description}"?`)) return;
    startDeleteTransition(async () => {
      try {
        const result = await deleteBranchExpenseAction(expense.id);
        if (result.status === "success") {
          setActionMessage("");
          toast(result.message ?? "Expense deleted.");
          router.refresh();
          return;
        }
        setActionMessage(result.message ?? "Could not delete the expense.");
      } catch (error) {
        console.error("Failed to delete branch expense", error);
        setActionMessage("Could not delete the expense. Please try again.");
      }
    });
  };

  const health =
    netProfit > 0
      ? { label: `Profitable (${margin}%)`, color: "bg-green-100 text-green-800" }
      : netProfit === 0
        ? { label: "Breakeven", color: "bg-amber-100 text-amber-800" }
        : { label: "Operating Loss", color: "bg-rose-100 text-rose-800" };

  return (
    <div data-branch-report className="min-w-0">
      <div className="print-only mb-5 border-b-2 border-primary pb-3">
        <h2 className="m-0 text-2xl font-black text-primary">
          KODECOON ACADEMY INDONESIA
        </h2>
        <p className="m-0 mt-1 text-xs text-slate-600">
          Official {report.branchName} Branch Profitability &amp; Expense
          Statement — {report.period}
        </p>
      </div>

      <section className="mb-5 grid items-center gap-5 rounded-[24px] bg-[linear-gradient(135deg,#133242_0%,#0C8C8E_100%)] p-6 text-white shadow-card sm:grid-cols-2 2xl:grid-cols-4">
        <div>
          <p className="m-0 text-[11px] font-extrabold uppercase tracking-[0.1em] text-cyan-100">
            Branch Revenue
          </p>
          <p className="mb-0 mt-1 text-2xl font-black text-sky-300">
            {formatIdr(report.revenue)}
          </p>
          <p className="m-0 mt-1 text-[11px] text-sky-100">
            Gross tuition &amp; enrollment sales
          </p>
        </div>
        <div>
          <p className="m-0 text-[11px] font-extrabold uppercase tracking-[0.1em] text-cyan-100">
            Total Branch Expenses (OpEx)
          </p>
          <p className="mb-0 mt-1 text-2xl font-black text-rose-300">
            {formatIdr(totalExpenses)}
          </p>
          <p className="m-0 mt-1 text-[11px] text-sky-100">
            Salaries, rent, assets &amp; operations
          </p>
        </div>
        <div>
          <p className="m-0 text-[11px] font-extrabold uppercase tracking-[0.1em] text-cyan-100">
            Net Profit
          </p>
          <p className="mb-0 mt-1 text-2xl font-black text-green-300">
            {formatIdr(netProfit)}
          </p>
          <p className="m-0 mt-1 text-[11px] text-sky-100">
            {netProfit > 0
              ? `Margin: +${margin}% Profit`
              : netProfit === 0
                ? "Breakeven result"
                : `Margin: ${margin}% Loss`}
          </p>
        </div>
        <div>
          <p className="m-0 text-[11px] font-extrabold uppercase tracking-[0.1em] text-cyan-100">
            Branch Health Status
          </p>
          <div className="mt-2">
            <Badge className={`px-3.5 py-1.5 text-xs ${health.color}`}>
              {health.label}
            </Badge>
          </div>
          <p className="m-0 mt-1 text-[11px] text-sky-100">
            Self-sustaining branch model
          </p>
        </div>
      </section>

      <section className="mb-5 flex flex-wrap items-center justify-between gap-4 rounded-[24px] border border-border bg-card p-4 shadow-card print:hidden">
        <div className="flex flex-wrap items-center gap-4">
          <label className="flex items-center gap-2 text-[13px] font-extrabold text-ink">
            <CalendarDays className="size-4 text-primary" />
            Period:
            <select
              value={report.period}
              onChange={(event) => updatePeriod(event.target.value)}
              className="rounded-xl border border-border bg-warm px-3.5 py-2 text-xs font-bold outline-none"
            >
              <option value="Oct 2026">October 2026 (Current Month)</option>
              <option value="Sep 2026">September 2026</option>
              <option value="Q3 2026">Q3 2026 Full Summary</option>
            </select>
          </label>
          <div className="flex items-center gap-2 text-[13px] font-extrabold text-ink">
            <Building2 className="size-4 text-primary" />
            Selected Branch:
            <span className="rounded-xl border border-border bg-slate-100 px-3.5 py-2 text-xs font-bold text-muted-foreground">
              {report.branchName} Branch
            </span>
          </div>
        </div>
        <div className="flex flex-wrap gap-2">
          <ExpenseDialog>
            <Button className="rounded-xl font-extrabold">
              <Plus className="size-4" />
              Record New Spending
            </Button>
          </ExpenseDialog>
          <Button
            type="button"
            variant="outline"
            onClick={exportCsv}
            className="rounded-xl font-extrabold"
          >
            <Download className="size-4" />
            Export CSV
          </Button>
          <Button
            type="button"
            variant="outline"
            onClick={() => window.print()}
            className="rounded-xl font-extrabold"
          >
            <Printer className="size-4" />
            Print / Export PDF
          </Button>
        </div>
      </section>

      <section className="mb-5 grid gap-4 sm:grid-cols-2 2xl:grid-cols-4">
        {[
          {
            title: "Employee Payroll Expense",
            amount: categoryTotal("salary"),
            description: "Includes Teachers & Branch Staff",
            icon: <Users className="size-5" />,
            accent: "border-primary",
            iconClass: "bg-primary/10 text-primary",
          },
          {
            title: "Facility & Fixed OpEx",
            amount: categoryTotal("facility"),
            description: "Rent, Electricity, Internet",
            icon: <span aria-hidden="true">🏠</span>,
            accent: "border-amber-500",
            iconClass: "bg-amber-50 text-amber-700",
          },
          {
            title: "Marketing Expense",
            amount: categoryTotal("marketing"),
            description: "Digital Ads & Campaigns",
            icon: <span aria-hidden="true">📣</span>,
            accent: "border-rose-500",
            iconClass: "bg-rose-50 text-rose-700",
          },
          {
            title: "Asset & Equipment Purchases",
            amount: categoryTotal("asset"),
            description: "Class Tools, Hardware & Office Stock",
            icon: <span aria-hidden="true">💻</span>,
            accent: "border-purple-500",
            iconClass: "bg-purple-50 text-purple-700",
          },
        ].map((item) => (
          <article
            key={item.title}
            className={`rounded-[20px] border border-border border-l-4 ${item.accent} bg-card p-5 shadow-card`}
          >
            <p className="m-0 text-[11px] font-extrabold uppercase tracking-wide text-muted-foreground">
              {item.title}
            </p>
            <p className="mb-0 mt-2 text-2xl font-black tracking-tight text-ink">
              {formatIdr(item.amount)}
            </p>
            <p className="m-0 mt-1 flex items-center gap-1.5 text-[11px] font-bold text-muted-foreground">
              <span className={`grid size-5 place-items-center rounded-md ${item.iconClass}`}>
                {item.icon}
              </span>
              {item.description}
            </p>
          </article>
        ))}
      </section>

      {actionMessage ? (
        <p
          role="alert"
          className="mb-4 text-sm font-semibold text-danger-ink print:hidden"
        >
          {actionMessage}
        </p>
      ) : null}

      <section className="mb-5 rounded-[24px] border border-border bg-card p-5 shadow-card">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="m-0 text-base font-black text-ink">
              Branch Expense &amp; Spending Breakdown
            </h2>
            <p className="m-0 mt-1 text-xs text-muted-foreground">
              All recorded expenditure items. Payroll is system-locked and
              cannot be modified.
            </p>
          </div>
          <Badge className="bg-rose-50 text-rose-700">
            {report.expenses.length} Spending Items
          </Badge>
        </div>
        <SpendingTable
          expenses={report.expenses}
          onDelete={deleteExpense}
          isDeleting={isDeleting}
        />
      </section>

      <section className="rounded-[24px] border border-border bg-card p-5 shadow-card">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="m-0 text-base font-black text-ink">
                Branch Employee Salaries &amp; Commissions Breakdown
              </h2>
              <Badge className="bg-gray-100 text-gray-600">
                🔒 Locked / Read-Only
              </Badge>
            </div>
            <p className="m-0 mt-1 text-xs text-muted-foreground">
              Monthly compensation paid to teachers and local branch personnel.
            </p>
          </div>
          <Badge className="bg-primary/10 text-primary">Staff Payroll</Badge>
        </div>
        <div className="overflow-x-auto rounded-2xl border border-border">
          <table className="w-full min-w-[700px] border-collapse text-left text-xs">
            <thead className="bg-warm">
              <tr>
                {[
                  "Employee Name",
                  "Role / Title",
                  "Base Salary",
                  "Teaching / Trial Bonus",
                  "Total Payout",
                  "Status",
                ].map((heading) => (
                  <th
                    key={heading}
                    className="whitespace-nowrap border-b border-border px-4 py-4 text-[10px] font-extrabold uppercase tracking-wide text-muted-foreground"
                  >
                    {heading}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {report.salaries.map((salary) => (
                <tr
                  key={salary.id}
                  className="border-b border-border/70 last:border-0 hover:bg-secondary/40"
                >
                  <td className="px-4 py-4 font-bold text-ink">{salary.name}</td>
                  <td className="px-4 py-4">{salary.role}</td>
                  <td className="whitespace-nowrap px-4 py-4">
                    {formatIdr(salary.baseSalary)}
                  </td>
                  <td className="whitespace-nowrap px-4 py-4 font-bold text-green-600">
                    +{formatIdr(salary.bonus)}
                  </td>
                  <td className="whitespace-nowrap px-4 py-4 font-extrabold text-ink">
                    {formatIdr(salary.totalPayout)}
                  </td>
                  <td className="px-4 py-4">
                    <Badge className="bg-success-soft text-success-ink">
                      {salary.status}
                    </Badge>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
