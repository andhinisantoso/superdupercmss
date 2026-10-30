import { dashboardSeed } from "../data/dashboard-seed";
import { getCurrentUser } from "../auth/current-user";
import { PERFORMANCE_BRANCH } from "../data/performance-seed";
import { assertCan } from "../policies/can";

export async function getDashboardData() {
  const user = await getCurrentUser();

  assertCan(user, "dashboard.read", {
    branchId: PERFORMANCE_BRANCH.id,
  });

  return dashboardSeed;
}