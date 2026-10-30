import type { BranchReportData, BranchReportPeriod } from "@/lib/types/branch";
import { assertCan } from "@/server/policies/can";
import { getCurrentUser } from "@/server/auth/current-user";
import { BRANCH, branchSalarySeed } from "@/server/data/branch-seed";
import { branchStore } from "@/server/data/branch-store";

export async function getBranchReport(
  period: BranchReportPeriod,
): Promise<BranchReportData> {
  const actor = await getCurrentUser();
  assertCan(actor, "branch.read", { branchId: BRANCH.id });

  return {
    branchName: BRANCH.name,
    branchLocation: BRANCH.location,
    period,
    revenue: 84_000_000,
    expenses: branchStore.getExpenses(),
    salaries: structuredClone(branchSalarySeed),
  };
}
