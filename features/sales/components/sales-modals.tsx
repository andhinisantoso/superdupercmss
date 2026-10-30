"use client";

import { useState, useTransition } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useToast } from "@/components/ui/toast";
import { IDLE_FORM_STATE } from "@/lib/types/forms";
import type { FormState } from "@/lib/types/forms";
import type {
  EnrollmentRecord,
  SalesReferences,
  TrialCandidate,
} from "@/lib/types/sales";
import {
  processRolloverAction,
  saveEnrollmentAction,
  saveTrialAction,
  updateEnrollmentAction,
} from "@/server/actions/sales";

type SalesFormAction = (previousState: FormState, formData: FormData) => Promise<FormState>;

function useSalesFormAction(action: SalesFormAction, onSuccess: () => void) {
  const { toast } = useToast();
  const [state, setState] = useState<FormState>(IDLE_FORM_STATE);
  const [isPending, startTransition] = useTransition();

  function formAction(formData: FormData) {
    startTransition(async () => {
      try {
        const nextState = await action(state, formData);
        setState(nextState);
        if (nextState.status === "success") {
          onSuccess();
          toast(nextState.message ?? "Sales details saved successfully.");
          setState(IDLE_FORM_STATE);
        }
      } catch (error) {
        console.error("Sales form submission failed", error);
        setState({ status: "error", message: "Request failed. Please try again." });
      }
    });
  }

  return { state, formAction, isPending };
}

function todayDate() {
  return new Date().toISOString().slice(0, 10);
}

export function TrialModal({ children, trial }: { children?: React.ReactNode, trial?: TrialCandidate }) {
  const [open, setOpen] = useState(false);
  const [date, setDate] = useState("");
  const { state, formAction, isPending } = useSalesFormAction(saveTrialAction, () => setOpen(false));

  function handleOpenChange(nextOpen: boolean) {
    setOpen(nextOpen);
    if (nextOpen && !trial) setDate(todayDate());
    if (!nextOpen) setDate("");
  }

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      {children && <DialogTrigger asChild>{children}</DialogTrigger>}
      <DialogContent className="max-w-xl rounded-[24px] p-7">
        <DialogHeader className="border-b border-border pb-3.5 mb-4"><DialogTitle className="text-lg font-extrabold text-ink">{trial ? 'Edit Trial Detail' : 'Schedule New Trial Class'}</DialogTitle></DialogHeader>
        <form action={formAction} className="flex flex-col gap-4">
          {trial?.id && <input type="hidden" name="id" value={trial.id} />}
          <div className="grid grid-cols-2 gap-3">
            <div><label className="text-[11px] font-extrabold text-muted-foreground uppercase">Student Name *</label><Input name="student" defaultValue={trial?.student} required className="bg-warm mt-1 rounded-xl"/></div>
            <div><label className="text-[11px] font-extrabold text-muted-foreground uppercase">Age / Grade *</label><Input name="age" defaultValue={trial?.age} required className="bg-warm mt-1 rounded-xl"/></div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div><label className="text-[11px] font-extrabold text-muted-foreground uppercase">Parent Name *</label><Input name="parent" defaultValue={trial?.parent} required className="bg-warm mt-1 rounded-xl"/></div>
            <div><label className="text-[11px] font-extrabold text-muted-foreground uppercase">Parent Phone *</label><Input name="phone" defaultValue={trial?.phone} required className="bg-warm mt-1 rounded-xl"/></div>
          </div>
          <div><label className="text-[11px] font-extrabold text-muted-foreground uppercase">Parent Email *</label><Input name="email" type="email" defaultValue={trial?.email} required className="bg-warm mt-1 rounded-xl"/></div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-[11px] font-extrabold text-muted-foreground uppercase">Consultant *</label>
              <select name="consultant" defaultValue={trial?.consultant || "Central Manager (Alexandra)"} className="w-full bg-warm border border-border rounded-xl px-3 py-2 text-sm mt-1 outline-none">
                <option>Central Manager (Alexandra)</option><option>Central Manager (Budi)</option>
                <option>Teacher - Kevin (Setiabudi)</option><option>Teacher - Clarissa (Setiabudi)</option><option>Teacher - Daniel (Setiabudi)</option>
              </select>
            </div>
            <div>
              <label className="text-[11px] font-extrabold text-muted-foreground uppercase">Instructor *</label>
              <select name="instructor" defaultValue={trial?.instructor || "Teacher - Kevin (Setiabudi)"} className="w-full bg-warm border border-border rounded-xl px-3 py-2 text-sm mt-1 outline-none">
                <option>Teacher - Kevin (Setiabudi)</option><option>Teacher - Clarissa (Setiabudi)</option><option>Teacher - Daniel (Setiabudi)</option>
                <option>Central Manager (Alexandra)</option><option>Central Manager (Budi)</option>
              </select>
            </div>
          </div>
          <div>
            <label className="text-[11px] font-extrabold text-muted-foreground uppercase">Interested Program *</label>
            <select name="program" defaultValue={trial?.program || "Python Starter"} className="w-full bg-warm border border-border rounded-xl px-3 py-2 text-sm mt-1 outline-none">
              <option>Python Starter</option><option>Web Dev Intro</option><option>Roblox Studio</option><option>Scratch Creative</option>
              <option>Robotic Coder Basic</option><option>Python PCB3 Track</option><option>Web Dev Advanced Track</option>
            </select>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div><label className="text-[11px] font-extrabold text-muted-foreground uppercase">Schedule Date *</label><Input name="date" type="date" value={trial?.date || date} onChange={(event) => setDate(event.target.value)} required className="bg-warm mt-1 rounded-xl"/></div>
            <div><label className="text-[11px] font-extrabold text-muted-foreground uppercase">Schedule Time *</label><Input name="time" defaultValue={trial?.time || "15:30"} required className="bg-warm mt-1 rounded-xl"/></div>
          </div>
          {trial?.id && (
            <div>
              <label className="text-[11px] font-extrabold text-muted-foreground uppercase">Status</label>
              <select name="status" defaultValue={trial?.status} className="w-full bg-warm border border-border rounded-xl px-3 py-2 text-sm mt-1 outline-none">
                <option value="Scheduled">Scheduled</option><option value="Completed">Completed</option><option value="Canceled">Canceled</option><option value="Enrolled">Enrolled</option>
              </select>
            </div>
          )}
          <div className="grid grid-cols-2 gap-3">
            <div><label className="text-[11px] font-extrabold text-muted-foreground uppercase">Student Background</label><textarea name="background" defaultValue={trial?.background} rows={3} className="mt-1 w-full rounded-xl border border-border bg-warm px-3 py-2 text-sm" /></div>
            <div><label className="text-[11px] font-extrabold text-muted-foreground uppercase">Class Notes</label><textarea name="notes" defaultValue={trial?.notes} rows={3} className="mt-1 w-full rounded-xl border border-border bg-warm px-3 py-2 text-sm" /></div>
          </div>
          <div><label className="text-[11px] font-extrabold text-muted-foreground uppercase">Trial Feedback / Remarks</label><textarea name="feedback" defaultValue={trial?.feedback} rows={3} className="mt-1 w-full rounded-xl border border-border bg-warm px-3 py-2 text-sm" /></div>
          <div className="flex justify-end gap-2 mt-2 pt-4 border-t border-border">
            <Button type="button" variant="ghost" onClick={() => setOpen(false)}>Cancel</Button>
            <Button type="submit" disabled={isPending}>{isPending ? "Saving..." : "Save Trial"}</Button>
          </div>
          {state.status === "error" && state.message ? <p role="alert" className="text-sm text-red-600">{state.message}</p> : null}
        </form>
      </DialogContent>
    </Dialog>
  );
}

export function EnrollModal({ children, refs, trialCandidates }: { children: React.ReactNode, refs: SalesReferences, trialCandidates: TrialCandidate[] }) {
  const [open, setOpen] = useState(false);
  const [startDate, setStartDate] = useState("");
  const { state, formAction, isPending } = useSalesFormAction(saveEnrollmentAction, () => setOpen(false));
  
  // States for autofill logic
  const [selectedCandidate, setSelectedCandidate] = useState("");
  const [stdName, setStdName] = useState("");
  const [prtName, setPrtName] = useState("");
  const [stdPhone, setStdPhone] = useState("");
  const [stdEmail, setStdEmail] = useState("");
  const [parentPassword, setParentPassword] = useState("");
  const [prog, setProg] = useState("Robotic Coder Basic");
  const [credits, setCredits] = useState(24);

  function handleOpenChange(nextOpen: boolean) {
    setOpen(nextOpen);
    if (nextOpen) setStartDate(todayDate());
    else {
      setStartDate("");
      setSelectedCandidate("");
      setStdName("");
      setPrtName("");
      setStdPhone("");
      setStdEmail("");
      setParentPassword("");
      setProg("Robotic Coder Basic");
      setCredits(24);
    }
  }

  const handleCandidateSelect = (val: string) => {
    setSelectedCandidate(val);
    if (val.startsWith("trial_")) {
      const t = trialCandidates.find(x => x.id === val.slice("trial_".length));
      if(t) {
        setStdName(t.student); setPrtName(t.parent); setStdPhone(t.phone); setStdEmail(t.email); setProg(t.program);
      }
    } else if (val.startsWith("student_")) {
      const student = refs.students.find((item) => item.id === val.slice("student_".length));
      if (student) {
        setStdName(student.name);
        setPrtName(student.parent);
        setStdPhone(student.phone);
        setStdEmail(student.email);
        setProg(student.program);
      }
    } else {
      setStdName("");
      setPrtName("");
      setStdPhone("");
      setStdEmail("");
      setParentPassword("");
    }
  };

  const handleProductSelect = (val: string) => {
    const p = refs.products.find((x) => x.id === val);
    if(p) setCredits(p.credits);
  };

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent className="max-w-2xl rounded-[24px] p-7 max-h-[90vh] overflow-auto">
        <DialogHeader className="border-b border-border pb-3.5 mb-4"><DialogTitle className="text-lg font-extrabold text-ink">Enroll New Student</DialogTitle></DialogHeader>
        <form action={formAction} className="flex flex-col gap-4">
          <div className="bg-primary/10 p-3 rounded-xl border border-primary/20">
            <label className="text-[11px] font-extrabold text-primary uppercase">Select Existing Trial Candidate</label>
            <select name="candidateRef" value={selectedCandidate} onChange={(e) => handleCandidateSelect(e.target.value)} className="w-full bg-white border border-primary/30 rounded-xl px-3 py-2 text-sm mt-1 outline-none text-ink">
              <option value="">-- Manual Entry --</option>
              <optgroup label="Trial Candidates">
                {trialCandidates.map(t => <option key={t.id} value={`trial_${t.id}`}>Trial: {t.student} (Parent: {t.parent})</option>)}
              </optgroup>
              <optgroup label="Existing Active Students">
                {refs.students.map((student) => <option key={student.id} value={`student_${student.id}`}>Student: {student.name} ({student.credits} credits)</option>)}
              </optgroup>
            </select>
          </div>
          
          <div className="grid grid-cols-2 gap-3">
            <div><label className="text-[11px] font-extrabold text-muted-foreground uppercase">Student Name *</label><Input name="student" value={stdName} onChange={e=>setStdName(e.target.value)} required className="bg-warm mt-1 rounded-xl"/></div>
            <div><label className="text-[11px] font-extrabold text-muted-foreground uppercase">Parent Name *</label><Input name="parent" value={prtName} onChange={e=>setPrtName(e.target.value)} required className="bg-warm mt-1 rounded-xl"/></div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div><label className="text-[11px] font-extrabold text-muted-foreground uppercase">Parent Phone / WhatsApp</label><Input name="parentPhone" value={stdPhone} onChange={e=>setStdPhone(e.target.value)} className="bg-warm mt-1 rounded-xl"/></div>
            <div><label className="text-[11px] font-extrabold text-muted-foreground uppercase">Parent Email *</label><Input name="email" type="email" value={stdEmail} onChange={e=>setStdEmail(e.target.value)} required className="bg-warm mt-1 rounded-xl"/></div>
          </div>
          <div className="grid grid-cols-[1fr_auto] items-end gap-2">
            <div><label className="text-[11px] font-extrabold text-muted-foreground uppercase">Parent Portal Password</label><Input name="parentPassword" value={parentPassword} onChange={(e) => setParentPassword(e.target.value)} className="bg-warm mt-1 rounded-xl" /></div>
            <Button type="button" variant="outline" onClick={() => {
              const characters = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%";
              const randomValues = crypto.getRandomValues(new Uint32Array(10));
              setParentPassword(Array.from(randomValues, (value) => characters[value % characters.length]).join(""));
            }}>Generate Password</Button>
            <div>
              <label className="text-[11px] font-extrabold text-muted-foreground uppercase">Program Track *</label>
              <select name="program" value={prog} onChange={e=>setProg(e.target.value)} className="w-full bg-warm border border-border rounded-xl px-3 py-2 text-sm mt-1 outline-none">
                {[...new Set([prog, "Robotic Coder Basic", "Python PCB3 Track", "Web Dev Advanced Track", "Scratch PCB1 Track", "Roblox Studio Intro Track"])].map((program) => <option key={program}>{program}</option>)}
              </select>
            </div>
          </div>

          <div>
            <label className="text-[11px] font-extrabold text-muted-foreground uppercase">Product Package (Name, Credit, Price) *</label>
            <select name="productPackage" onChange={(e) => handleProductSelect(e.target.value)} className="w-full bg-warm border border-border rounded-xl px-3 py-2 text-sm mt-1 outline-none font-semibold">
              {refs.products.map((p) => <option key={p.id} value={p.id}>{p.name} ({p.credits} Credits - {p.price})</option>)}
            </select>
            <div className="bg-amber-50 border border-amber-200 text-amber-700 px-3 py-2 rounded-xl text-[11px] font-bold mt-2 flex items-center gap-2">
              <span>⏰</span> Valid for 6 Months after payment is completed.
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div><label className="text-[11px] font-extrabold text-muted-foreground uppercase">Credits Allocated *</label><Input type="number" name="credits" min={1} value={credits} onChange={(e) => setCredits(Number(e.target.value))} required className="bg-warm mt-1 rounded-xl font-bold"/></div>
            <div><label className="text-[11px] font-extrabold text-muted-foreground uppercase">Start Date</label><Input type="date" name="startDate" value={startDate} onChange={(event) => setStartDate(event.target.value)} required className="bg-warm mt-1 rounded-xl"/></div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-[11px] font-extrabold text-muted-foreground uppercase">Class Session *</label>
              <select name="session" className="w-full bg-warm border border-border rounded-xl px-3 py-2 text-sm mt-1 outline-none font-semibold">
                {refs.sessions.map((s) => <option key={s.id} value={s.label}>{s.label}</option>)}
              </select>
            </div>
            <div>
              <label className="text-[11px] font-extrabold text-muted-foreground uppercase">Payment Status *</label>
              <select name="paymentStatus" className="w-full bg-warm border border-border rounded-xl px-3 py-2 text-sm mt-1 outline-none">
                <option value="Pending Payment">Pending Payment</option><option value="Success Payment">Success Payment</option>
              </select>
            </div>
          </div>
          
          <div className="flex justify-end gap-2 mt-2 pt-4 border-t border-border">
            <Button type="button" variant="ghost" onClick={() => setOpen(false)}>Cancel</Button>
            <Button type="submit" disabled={isPending}>{isPending ? "Enrolling..." : "Enroll Student"}</Button>
          </div>
          {state.status === "error" && state.message ? <p role="alert" className="text-sm text-red-600">{state.message}</p> : null}
        </form>
      </DialogContent>
    </Dialog>
  );
}

function toInputDate(value: string) {
  if (/^\d{4}-\d{2}-\d{2}$/.test(value)) return value;
  const parsed = new Date(value);
  return Number.isNaN(parsed.getTime()) ? "" : parsed.toISOString().slice(0, 10);
}

function productIdForPackage(packageName: string, refs: SalesReferences) {
  return refs.products.find((product) => packageName.startsWith(product.name))?.id ?? refs.products[0]?.id ?? "";
}

export function ManageEnrollmentModal({
  children,
  enrollment,
  refs,
}: {
  children: React.ReactNode;
  enrollment: EnrollmentRecord;
  refs: SalesReferences;
}) {
  const [open, setOpen] = useState(false);
  const { state, formAction, isPending } = useSalesFormAction(
    updateEnrollmentAction,
    () => setOpen(false),
  );
  const initialProduct = productIdForPackage(enrollment.package, refs);
  const initialCredits =
    Number(enrollment.package.match(/\((\d+)\s+Credits/)?.[1]) ||
    refs.products.find((product) => product.id === initialProduct)?.credits ||
    1;
  const initialProgram = enrollment.program;

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent className="max-h-[90vh] max-w-2xl overflow-y-auto rounded-[24px] p-7">
        <DialogHeader className="mb-4 border-b border-border pb-3.5">
          <DialogTitle className="text-lg font-extrabold text-ink">Manage Student Enrollment</DialogTitle>
        </DialogHeader>
        <form action={formAction} className="flex flex-col gap-4">
          <input type="hidden" name="id" value={enrollment.id} />
          <div className="grid grid-cols-2 gap-3">
            <div><label className="text-[11px] font-extrabold uppercase text-muted-foreground">Student Name</label><Input name="student" defaultValue={enrollment.student} required className="mt-1 rounded-xl bg-warm" /></div>
            <div><label className="text-[11px] font-extrabold uppercase text-muted-foreground">Parent Name</label><Input name="parent" defaultValue={enrollment.parent} required className="mt-1 rounded-xl bg-warm" /></div>
          </div>
          <div><label className="text-[11px] font-extrabold uppercase text-muted-foreground">Parent Email</label><Input name="email" type="email" defaultValue={enrollment.email} required className="mt-1 rounded-xl bg-warm" /></div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-[11px] font-extrabold uppercase text-muted-foreground">Enrolled Program</label>
              <select name="program" defaultValue={initialProgram} className="mt-1 w-full rounded-xl border border-border bg-warm px-3 py-2 text-sm">
                {[initialProgram, "Robotic Coder Basic", "Python PCB3 Track", "Web Dev Advanced Track", "Scratch PCB1 Track", "Roblox Studio Intro Track"].filter((item, index, list) => list.indexOf(item) === index).map((program) => <option key={program}>{program}</option>)}
              </select>
            </div>
            <div>
              <label className="text-[11px] font-extrabold uppercase text-muted-foreground">Product Package</label>
              <select name="productPackage" defaultValue={initialProduct} className="mt-1 w-full rounded-xl border border-border bg-warm px-3 py-2 text-sm">
                {refs.products.map((product) => <option key={product.id} value={product.id}>{product.name} ({product.credits} Credits - {product.price})</option>)}
              </select>
            </div>
          </div>
          <div>
            <label className="text-[11px] font-extrabold uppercase text-muted-foreground">Class Session</label>
            <select name="session" defaultValue={enrollment.session} className="mt-1 w-full rounded-xl border border-border bg-warm px-3 py-2 text-sm">
              {refs.sessions.map((session) => <option key={session.id} value={session.label}>{session.label}</option>)}
              {!refs.sessions.some((session) => session.label === enrollment.session) && <option value={enrollment.session}>{enrollment.session}</option>}
            </select>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div><label className="text-[11px] font-extrabold uppercase text-muted-foreground">Allocated Credits</label><Input type="number" name="credits" min={1} defaultValue={initialCredits} required className="mt-1 rounded-xl bg-warm" /></div>
            <div><label className="text-[11px] font-extrabold uppercase text-muted-foreground">Join Date</label><Input type="date" name="startDate" defaultValue={toInputDate(enrollment.date)} required className="mt-1 rounded-xl bg-warm" /></div>
          </div>
          <div>
            <label className="text-[11px] font-extrabold uppercase text-muted-foreground">Payment Status</label>
            <select name="paymentStatus" defaultValue={enrollment.status} className="mt-1 w-full rounded-xl border border-border bg-warm px-3 py-2 text-sm">
              <option value="Pending Payment">Pending Payment</option><option value="Success Payment">Success Payment</option>
            </select>
          </div>
          <div className="flex justify-end gap-2 border-t border-border pt-4">
            <Button type="button" variant="ghost" onClick={() => setOpen(false)}>Cancel</Button>
            <Button type="submit" disabled={isPending}>{isPending ? "Saving..." : "Save Changes"}</Button>
          </div>
          {state.status === "error" && state.message ? <p role="alert" className="text-sm text-red-600">{state.message}</p> : null}
        </form>
      </DialogContent>
    </Dialog>
  );
}

export function RolloverModal({
  children,
  refs,
  initialStudentName,
}: {
  children: React.ReactNode;
  refs: SalesReferences;
  initialStudentName?: string;
}) {
  const [open, setOpen] = useState(false);
  const { state, formAction, isPending } = useSalesFormAction(processRolloverAction, () => setOpen(false));
  const [selectedStudentId, setSelectedStudentId] = useState("");
  const [credits, setCredits] = useState(refs.products[0]?.credits ?? 1);
  const [course, setCourse] = useState("");
  const selectedStudent = refs.students.find((student) => student.id === selectedStudentId);

  function handleOpenChange(nextOpen: boolean) {
    setOpen(nextOpen);
    if (nextOpen) {
      const student = refs.students.find((item) => item.name === initialStudentName);
      setSelectedStudentId(student?.id ?? "");
      setCourse(student?.program ?? "");
      setCredits(refs.products[0]?.credits ?? 1);
    } else {
      setSelectedStudentId("");
      setCourse("");
    }
  }

  const handleProductSelect = (val: string) => {
    const p = refs.products.find((x) => x.id === val);
    if (p) setCredits(p.credits);
  };

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent className="max-h-[90vh] max-w-xl overflow-y-auto rounded-[24px] p-7">
        <DialogHeader className="border-b border-border pb-3.5 mb-4"><DialogTitle className="text-lg font-extrabold text-ink">Process Credit Rollover</DialogTitle></DialogHeader>
        <form action={formAction} className="flex flex-col gap-4">
          
          <div className="bg-primary/10 p-3 rounded-xl border border-primary/20">
            <label className="text-[11px] font-extrabold text-primary uppercase">Select Student</label>
            <select name="studentId" value={selectedStudentId} onChange={(event) => {
              const nextStudent = refs.students.find((student) => student.id === event.target.value);
              setSelectedStudentId(event.target.value);
              if (nextStudent) setCourse(nextStudent.program);
            }} required className="mt-1 w-full rounded-xl border border-primary/30 bg-white px-3 py-2 text-sm">
              <option value="">-- Choose Active Student --</option>
              {refs.students.map((student) => <option key={student.id} value={student.id}>{student.name} ({student.credits} credits remaining - {student.program})</option>)}
            </select>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div><label className="text-[11px] font-extrabold uppercase text-muted-foreground">Current Course</label><Input value={selectedStudent?.program ?? ""} readOnly className="mt-1 rounded-xl bg-warm" /></div>
            <div><label className="text-[11px] font-extrabold uppercase text-muted-foreground">Current Credits</label><Input value={selectedStudent ? `${selectedStudent.credits} Credits Left` : ""} readOnly className="mt-1 rounded-xl bg-warm" /></div>
          </div>

          <div>
            <label className="text-[11px] font-extrabold text-muted-foreground uppercase">Target Product Package *</label>
            <select name="productPackage" defaultValue={refs.products[0]?.id} onChange={(e) => handleProductSelect(e.target.value)} className="w-full bg-warm border border-border rounded-xl px-3 py-2 text-sm mt-1 outline-none font-semibold">
              {refs.products.map((p) => <option key={p.id} value={p.id}>{p.name} ({p.credits} Credits - {p.price})</option>)}
            </select>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-[11px] font-extrabold text-muted-foreground uppercase">Course Track *</label>
              <select name="course" value={course || refs.students[0]?.program || "Robotic Coder Basic"} onChange={(event) => setCourse(event.target.value)} className="w-full bg-warm border border-border rounded-xl px-3 py-2 text-sm mt-1 outline-none">
                {[...new Set(["Robotic Coder Basic", "Python PCB3 Track", "Web Dev Advanced Track", "Scratch PCB1 Track", "Roblox Studio Intro Track", ...refs.students.map((student) => student.program)])].map((program) => <option key={program}>{program}</option>)}
              </select>
            </div>
            <div><label className="text-[11px] font-extrabold text-muted-foreground uppercase">Credits Adding *</label><Input type="number" name="creditsAdded" min={1} value={credits} onChange={(event) => setCredits(Number(event.target.value))} required className="bg-warm mt-1 rounded-xl font-bold"/></div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-[11px] font-extrabold text-muted-foreground uppercase">Class Session *</label>
              <select name="session" className="w-full bg-warm border border-border rounded-xl px-3 py-2 text-sm mt-1 outline-none font-semibold">
                {refs.sessions.map((s) => <option key={s.id} value={s.label}>{s.label}</option>)}
              </select>
            </div>
            <div>
              <label className="text-[11px] font-extrabold text-muted-foreground uppercase">Payment Status *</label>
              <select name="paymentStatus" className="w-full bg-warm border border-border rounded-xl px-3 py-2 text-sm mt-1 outline-none">
                <option value="Pending Payment">Pending Payment</option><option value="Success Payment">Success Payment</option>
              </select>
            </div>
          </div>
          
          <div className="flex justify-end gap-2 mt-2 pt-4 border-t border-border">
            <Button type="button" variant="ghost" onClick={() => setOpen(false)}>Cancel</Button>
            <Button type="submit" disabled={isPending || !selectedStudentId}>{isPending ? "Processing..." : "Process Rollover"}</Button>
          </div>
          {state.status === "error" && state.message ? <p role="alert" className="text-sm text-red-600">{state.message}</p> : null}
        </form>
      </DialogContent>
    </Dialog>
  );
}