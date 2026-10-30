export type SalesRecordStatus =
  | "Scheduled"
  | "Completed"
  | "Enrolled"
  | "Pending Payment"
  | "Success Payment";

export interface TrialCandidate {
  id: string;
  student: string;
  age: string;
  parent: string;
  phone: string;
  email: string;
  consultant: string;
  instructor: string;
  program: string;
  date: string;
  time: string;
  background: string;
  notes: string;
  feedback: string;
  status: "Scheduled" | "Completed" | "Canceled" | "Enrolled";
}

export interface EnrollmentRecord {
  id: string;
  student: string;
  parent: string;
  email: string;
  program: string;
  package: string;
  session: string;
  date: string;
  validUntil: string;
  status: "Pending Payment" | "Success Payment";
}

export interface RolloverRecord {
  id: string;
  student: string;
  product: string;
  course: string;
  creditsAdded: number;
  session: string;
  dateAdded: string;
  validUntil: string;
  status: "Pending Payment" | "Success Payment";
}

export interface SalesReferences {
  products: Array<{
    id: string;
    name: string;
    credits: number;
    price: string;
  }>;
  sessions: Array<{
    id: string;
    label: string;
  }>;
  students: Array<{
    id: string;
    name: string;
    parent: string;
    phone: string;
    email: string;
    program: string;
    credits: number;
  }>;
}

export interface SalesData {
  trials: TrialCandidate[];
  enrollments: EnrollmentRecord[];
  rollovers: RolloverRecord[];
  invoices: SalesInvoice[];
  stats: {
    trials: number;
    enrolls: number;
    rollovers: number;
    invoices: number;
  };
  invoiceStats: {
    paidRevenue: number;
    paidCount: number;
    unpaidRevenue: number;
    unpaidCount: number;
  };
  references: SalesReferences;
}

export type SalesTab = "trial" | "enroll" | "rollover" | "invoice";
export type InvoiceStatus = SalesInvoice["status"];

export interface SalesInvoice {
  id: string;
  sourceId?: string;
  invDate: string;
  student: string;
  parent: string;
  phone: string;
  email: string;
  program: string;
  credits: string;
  term: string;
  session?: string;
  inCharge: string;
  amount: string;
  rawAmount: number;
  dueDate: string;
  status: "Paid" | "Overdue" | "Pending Payment" | "Voided";
  receiptNo?: string;
  paymentDate?: string;
  paymentMethod?: string;
}

export interface InvoiceCreationData {
  sourceId: string;
  studentName: string;
  parentName: string;
  program: string;
  package: string;
  session: string;
  basePrice: number;
}