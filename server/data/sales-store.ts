import type {
  EnrollmentRecord,
  RolloverRecord,
  SalesInvoice,
  TrialCandidate,
} from "@/lib/types/sales";
import {
  enrollmentSeed,
  invoiceSeed,
  rolloverSeed,
  trialSeed,
} from "./sales-seed";

// Store in-memory
const globalStore = global as unknown as { 
  trialsStore: TrialCandidate[];
  enrollStore: EnrollmentRecord[];
  rolloverStore: RolloverRecord[];
  invoiceStore: SalesInvoice[];
};

if (!globalStore.trialsStore) {
  globalStore.trialsStore = structuredClone(trialSeed);
  globalStore.enrollStore = structuredClone(enrollmentSeed);
  globalStore.rolloverStore = structuredClone(rolloverSeed);
  globalStore.invoiceStore = structuredClone(invoiceSeed);
}

export const salesStore = {
  getTrials: () => globalStore.trialsStore,
  getEnrollments: () => globalStore.enrollStore,
  getRollovers: () => globalStore.rolloverStore,
  getInvoices: () => globalStore.invoiceStore,
  
  saveTrial: (trial: TrialCandidate) => {
    const idx = globalStore.trialsStore.findIndex(t => t.id === trial.id);
    if (idx !== -1) globalStore.trialsStore[idx] = trial;
    else globalStore.trialsStore.unshift(trial);
  },

  saveEnrollment: (enroll: EnrollmentRecord) => {
    const idx = globalStore.enrollStore.findIndex(e => e.id === enroll.id);
    if (idx !== -1) globalStore.enrollStore[idx] = enroll;
    else globalStore.enrollStore.unshift(enroll);
  },

  saveRollover: (rollover: RolloverRecord) => {
    globalStore.rolloverStore.unshift(rollover);
  },

  saveInvoice: (invoice: SalesInvoice) => {
    globalStore.invoiceStore.unshift(invoice);
  },
};