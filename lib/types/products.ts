import { FormState } from "./forms";

export interface Product {
  id: string;
  title: string;
  code: string;
  category: "Course Package" | "Registration Fee" | "Deposit" | "Material Fee";
  credits: number;
  duration: string;
  price: string;
  status: "Active" | "Draft";
}

export interface Voucher {
  id: string;
  code: string;
  title: string;
  type: "Percentage (%)" | "Fixed Amount (IDR)";
  value: string;
  period: string;
  status: "Active" | "Expired";
}