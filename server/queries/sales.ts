import { connection } from "next/server";
import { salesStore } from "../data/sales-store";
import { assertCan } from "../policies/can";
import { getCurrentUser } from "../auth/current-user";
import { refProducts, refSessions, SALES_BRANCH } from "../data/sales-seed";
import { studentsStore } from "../data/students-store";
import type { SalesData, SalesTab } from "@/lib/types/sales";

function getInvoiceDate(value: string) {
  const parsed = new Date(value);
  return Number.isNaN(parsed.getTime()) ? null : parsed;
}

export async function getSalesData(
  tab: SalesTab,
  search?: string,
  status?: string,
): Promise<SalesData> {
  const user = await getCurrentUser();
  assertCan(user, "sales.read", { branchId: SALES_BRANCH.id });

  await connection();
  const now = new Date();
  const thirtyDaysAgo = new Date(now);
  thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);
  const recentInvoices = salesStore.getInvoices().filter((invoice) => {
    const date = getInvoiceDate(invoice.invDate);
    return date !== null && date >= thirtyDaysAgo && date <= now;
  });
  const paidInvoices = recentInvoices.filter((invoice) => invoice.status === "Paid");
  const unpaidInvoices = recentInvoices.filter((invoice) =>
    invoice.status === "Overdue" || invoice.status === "Pending Payment",
  );

  const data: SalesData = {
    trials: salesStore.getTrials(),
    enrollments: salesStore.getEnrollments(),
    rollovers: salesStore.getRollovers(),
    invoices: salesStore.getInvoices(),
    stats: {
      trials: salesStore.getTrials().length,
      enrolls: salesStore.getEnrollments().length,
      rollovers: studentsStore.getAll().filter((student) => student.creditLeft <= 3).length,
      invoices: salesStore.getInvoices().length,
    },
    invoiceStats: {
      paidRevenue: paidInvoices.reduce((total, invoice) => total + invoice.rawAmount, 0),
      paidCount: paidInvoices.length,
      unpaidRevenue: unpaidInvoices.reduce((total, invoice) => total + invoice.rawAmount, 0),
      unpaidCount: unpaidInvoices.length,
    },
    references: {
      products: refProducts,
      sessions: refSessions,
      students: studentsStore.getAll().map((student) => ({
        id: student.id,
        name: student.name,
        parent: student.parentName,
        phone: student.parentPhone,
        email: student.parentEmail,
        program: student.activePrograms[0] ?? "Robotic Coder Basic",
        credits: student.creditLeft,
      })),
    }
  };

  const s = search?.toLowerCase() || "";
  const filterBySearchAndStatus = <T extends { status: string }>(
    items: T[],
    searchableFields: (keyof T)[],
  ): T[] => {
    return items.filter(item => {
      const matchSearch = !s || searchableFields.some(field => String(item[field] ?? "").toLowerCase().includes(s));
      const matchStatus = !status || status === "ALL" || item.status === status;
      return matchSearch && matchStatus;
    });
  };

  if (tab === "trial") {
    data.trials = filterBySearchAndStatus(data.trials, ["student", "parent", "program", "status", "id"]);
  } else if (tab === "enroll") {
    data.enrollments = filterBySearchAndStatus(data.enrollments, ["student", "parent", "program", "package", "status", "id"]);
  } else if (tab === "rollover") {
    data.rollovers = filterBySearchAndStatus(data.rollovers, ["student", "product", "course", "status", "id"]);
  } else if (tab === "invoice") {
    data.invoices = filterBySearchAndStatus(data.invoices, ["student", "parent", "program", "status", "id"]);
  }

  return data;
}

export async function getTrialById(id: string) {
  const user = await getCurrentUser();
  assertCan(user, "sales.read", { branchId: SALES_BRANCH.id });
  return salesStore.getTrials().find(t => t.id === id) || null;
}