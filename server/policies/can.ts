import type { Actor } from "@/server/auth/current-user";

export type Action =
  | "dashboard.read"
  | "branch.read"
  | "branch.manage"
  | "performance.read"
  | "performance.manage"
  | "students.read"
  | "students.manage"
  | "schedule.read"
  | "schedule.manage"
  | "products.read"
  | "products.manage"
  | "sales.read"
  | "sales.manage"
  | "program.read";

export interface ResourceScope {
  branchId: string;
}

const ALL_BRANCH_ROLES = new Set(["super_admin", "general_manager"]);

export function can(
  actor: Actor,
  _action: Action,
  resource: ResourceScope,
): boolean {
  if (actor.role === "teacher" || actor.role === "parent") {
    return false;
  }

  if (ALL_BRANCH_ROLES.has(actor.role)) {
    return true;
  }

  return actor.branchId === resource.branchId;
}

export function assertCan(
  actor: Actor,
  action: Action,
  resource: ResourceScope,
): void {
  if (!can(actor, action, resource)) {
    throw new Error(
      `Forbidden: ${actor.role} cannot ${action} for ${resource.branchId}`,
    );
  }
}