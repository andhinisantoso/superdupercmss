import { Product, Voucher } from "@/lib/types/products";

export const PRODUCTS_BRANCH = {
  id: "branch-setiabudi",
} as const;

export const productsSeed: Product[] = [
  { id: "prod-1", title: "12 Sessions Regular Pack", code: "PKG-12REG", category: "Course Package", credits: 12, duration: "3 Months", price: "Rp 3.600.000", status: "Active" },
  { id: "prod-2", title: "24 Sessions Intensive Pack", code: "PKG-24INT", category: "Course Package", credits: 24, duration: "6 Months", price: "Rp 6.800.000", status: "Active" },
  { id: "prod-3", title: "48 Sessions Master Pack", code: "PKG-48MST", category: "Course Package", credits: 48, duration: "12 Months", price: "Rp 12.500.000", status: "Active" },
  { id: "prod-4", title: "Standard Registration Fee", code: "FEE-REG01", category: "Registration Fee", credits: 0, duration: "One-Time", price: "Rp 300.000", status: "Active" },
  { id: "prod-5", title: "Refundable Student Deposit", code: "DEP-SEC01", category: "Deposit", credits: 0, duration: "Refundable", price: "Rp 500.000", status: "Active" }
];

export const vouchersSeed: Voucher[] = [
  { id: "vouch-1", code: "EARLYBIRD20", title: "Early Bird Registration Promo", type: "Percentage (%)", value: "20%", period: "Oct 2026 - Dec 2026", status: "Active" },
  { id: "vouch-2", code: "SIBLING500", title: "Sibling Enrolment Discount", type: "Fixed Amount (IDR)", value: "Rp 500.000", period: "Ongoing", status: "Active" },
  { id: "vouch-3", code: "NEWTERM10", title: "New Term Special Promo", type: "Percentage (%)", value: "10%", period: "Nov 2026", status: "Active" }
];