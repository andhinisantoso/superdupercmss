import { TrialCandidate, EnrollmentRecord, RolloverRecord, SalesInvoice } from "@/lib/types/sales";

export const SALES_BRANCH = {
  id: "branch-setiabudi",
} as const;

export const trialSeed: TrialCandidate[] = [
  { id: 'T-101', student: 'Leo Vance', age: '10 yrs (Grade 5)', parent: 'Sarah Vance', phone: '+62 812-9988-123', email: 'sarah.vance@gmail.com', consultant: 'Central Manager (Alexandra)', instructor: 'Teacher - Kevin (Setiabudi)', program: 'Robotic Coder Basic', date: '2026-10-29', time: '15:30 WIB', background: 'Basic Scratch before', notes: 'Interested in building robots', feedback: 'Enthusiastic student', status: 'Scheduled' },
  { id: 'T-102', student: 'Maya Lin', age: '12 yrs (Grade 7)', parent: 'David Lin', phone: '+62 811-2233-445', email: 'david.lin@gmail.com', consultant: 'Central Manager (Budi)', instructor: 'Teacher - Clarissa (Setiabudi)', program: 'Web Dev Intro', date: '2026-10-28', time: '14:00 WIB', background: 'No prior experience', notes: 'Wants to build website', feedback: 'Completed with high score', status: 'Completed' },
  { id: 'T-103', student: 'Ethan Ray', age: '8 yrs (Grade 3)', parent: 'Diana Ray', phone: '+62 813-7766-554', email: 'diana.ray@yahoo.com', consultant: 'Central Manager (Alexandra)', instructor: 'Teacher - Daniel (Setiabudi)', program: 'Roblox Studio', date: '2026-10-27', time: '16:00 WIB', background: 'Plays Roblox daily', notes: 'First time coding', feedback: 'Decided to enroll immediately', status: 'Enrolled' }
];

export const enrollmentSeed: EnrollmentRecord[] = [
  { id: 'E-201', student: 'Ethan Ray', parent: 'Diana Ray', email: 'diana.ray@yahoo.com', program: 'Robotic Coder Basic', package: '24 Lesson Type Based Coding (24 Credits - Rp 4,800,000)', session: '[ROB-101] Saturday, 10:00 - 11:30 WIB (Offline - Setiabudi Branch)', date: '27 Oct 2026', validUntil: '27 Apr 2027', status: 'Success Payment' },
  { id: 'E-202', student: 'Chloe Bennett', parent: 'Mark Bennett', email: 'm.bennett@yahoo.com', program: 'Python PCB3 Track', package: '12 Lesson Type Based Coding (12 Credits - Rp 2,500,000)', session: '[PYT-202] Wednesday, 15:30 - 17:00 WIB (Online - Zoom Room 1)', date: '25 Oct 2026', validUntil: '25 Apr 2027', status: 'Pending Payment' }
];

export const rolloverSeed: RolloverRecord[] = [
  { id: 'R-301', student: 'Marcus Aurel', product: '24 Lesson Type Based Coding (24 Credits - Rp 4,800,000)', course: 'Scratch PCB1', creditsAdded: 24, session: '[SCR-102] Sunday, 09:00 - 10:30 WIB (Online - Zoom Room 2)', dateAdded: '28 Oct 2026', validUntil: '28 Apr 2027', status: 'Success Payment' },
  { id: 'R-302', student: 'Chloe Bennett', product: '12 Lesson Type Based Coding (12 Credits - Rp 2,500,000)', course: 'Python PCB3', creditsAdded: 12, session: '[PYT-202] Wednesday, 15:30 - 17:00 WIB (Online - Zoom Room 1)', dateAdded: '29 Oct 2026', validUntil: '29 Apr 2027', status: 'Pending Payment' }
];

export const invoiceSeed: SalesInvoice[] = [
  { id: 'K-STB-I26-107', invDate: '2026-10-25', student: 'Eleanor Liauw', parent: 'Eleanor Liauw', phone: '+62 811-1811-805', email: 'Otanuwidjaja@gmail.com', program: '(J116) PREP CLASS | FLL EXPLORE STB 2027 (Andhini)', credits: '14.00', term: '25 Oct 2026 to 24 Apr 2027', inCharge: 'Nurita', amount: 'Rp 25,600,000.00', rawAmount: 25600000, dueDate: '2026-10-25', status: 'Paid', receiptNo: 'K-STB-R26-095', paymentDate: '2026-10-26', paymentMethod: 'Bank Payment' },
  { id: 'INV-2026-001', invDate: '2026-10-27', student: 'Ethan Ray', parent: 'Diana Ray', phone: '+62 812-9922-111', email: 'diana.ray@yahoo.com', program: 'Robotic Coder Basic (24 Lesson)', credits: '24.00', term: '27 Oct 2026 to 27 Apr 2027', inCharge: 'Alexandra (Central Manager)', amount: 'Rp 4,800,000', rawAmount: 4800000, dueDate: '2026-11-01', status: 'Paid', receiptNo: 'K-STB-R26-096', paymentDate: '2026-10-28', paymentMethod: 'Bank Payment' },
  { id: 'INV-2026-002', invDate: '2026-10-25', student: 'Chloe Bennett', parent: 'Mark Bennett', phone: '+62 811-8899-001', email: 'm.bennett@yahoo.com', program: 'Python PCB3 (12 Lesson)', credits: '12.00', term: '25 Oct 2026 to 25 Apr 2027', inCharge: 'Kevin (Branch Staff)', amount: 'Rp 2,500,000', rawAmount: 2500000, dueDate: '2026-10-30', status: 'Overdue' }
];

// Reused across app for references
export const refProducts = [
  { id: '24_lesson', name: '24 Lesson Type Based Coding', credits: 24, price: 'Rp 4,800,000' },
  { id: '12_lesson', name: '12 Lesson Type Based Coding', credits: 12, price: 'Rp 2,500,000' },
  { id: '48_lesson', name: '48 Lesson Master Track Package', credits: 48, price: 'Rp 8,900,000' },
  { id: 'trial_pack', name: 'Single Trial Class Access', credits: 1, price: 'Rp 150,000' }
];

export const refSessions = [
  { id: 'ROB-101', label: '[ROB-101] Saturday, 10:00 - 11:30 WIB (Offline)' },
  { id: 'PYT-202', label: '[PYT-202] Wednesday, 15:30 - 17:00 WIB (Online)' },
  { id: 'WEB-301', label: '[WEB-301] Friday, 16:00 - 17:30 WIB (Offline)' },
  { id: 'SCR-102', label: '[SCR-102] Sunday, 09:00 - 10:30 WIB (Online)' },
  { id: 'RBX-101', label: '[RBX-101] Tuesday, 16:30 - 18:00 WIB (Offline)' }
];