import type { BranchExpense } from "@/lib/types/branch";
import { branchExpenseSeed } from "./branch-seed";

const globalBranchStore = global as typeof globalThis & {
  branchExpenseStore?: BranchExpense[];
};

if (!globalBranchStore.branchExpenseStore) {
  globalBranchStore.branchExpenseStore = structuredClone(branchExpenseSeed);
}

function expenses() {
  return globalBranchStore.branchExpenseStore!;
}

export const branchStore = {
  getExpenses: () => expenses(),
  saveExpense: (expense: BranchExpense) => {
    const index = expenses().findIndex((item) => item.id === expense.id);
    if (index < 0) expenses().unshift(expense);
    else expenses()[index] = expense;
  },
  deleteExpense: (id: string) => {
    const index = expenses().findIndex((item) => item.id === id);
    if (index < 0) return false;
    expenses().splice(index, 1);
    return true;
  },
};
