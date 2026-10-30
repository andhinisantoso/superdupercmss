export type BranchExpenseCategory =
  | "Facility & Rent"
  | "Marketing"
  | "Asset Purchases"
  | "Operations";

export type BranchReportPeriod = "Oct 2026" | "Sep 2026" | "Q3 2026";

export interface BranchExpense {
  id: string;
  category: string;
  description: string;
  recipient: string;
  date: string;
  amount: number;
  status: string;
  locked: boolean;
}

export interface BranchSalary {
  id: string;
  name: string;
  role: string;
  baseSalary: number;
  bonus: number;
  totalPayout: number;
  status: string;
}

export interface BranchReportData {
  branchName: string;
  branchLocation: string;
  period: BranchReportPeriod;
  revenue: number;
  expenses: BranchExpense[];
  salaries: BranchSalary[];
}
