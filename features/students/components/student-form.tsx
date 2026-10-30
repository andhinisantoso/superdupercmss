"use client";

import { useActionState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Student } from "@/lib/types/students";
import { saveStudentAction } from "@/server/actions/students";
import { IDLE_FORM_STATE } from "@/lib/types/forms";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export function StudentForm({ student }: { student?: Student | null }) {
  const router = useRouter();
  const [state, formAction, isPending] = useActionState(saveStudentAction, IDLE_FORM_STATE);

  useEffect(() => {
    if (state.status === "success") {
      router.push("/students");
      router.refresh();
    }
  }, [state.status, router]);

  const isEdit = !!student;

  return (
    <div>
      <div className="mb-4">
        <Link href="/students" className="bg-white border border-border px-4 py-2 rounded-xl font-extrabold text-xs text-ink hover:bg-warm">
          ← Back to Students Directory
        </Link>
      </div>

      <div className="bg-card rounded-card p-7 shadow-card">
        <div className="mb-6 pb-4 border-b border-border">
          <h2 className="text-[22px] font-extrabold text-ink m-0">{isEdit ? `Edit Profile: ${student.name}` : "Add New Student Record"}</h2>
          <div className="text-xs text-muted-foreground mt-1">Enter complete student details, initial program plan, and parent credentials.</div>
        </div>

        <form action={formAction} className="flex flex-col gap-5">
          {isEdit && <input type="hidden" name="id" value={student.id} />}
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="flex flex-col gap-1">
              <label className="text-[11px] font-extrabold text-muted-foreground uppercase tracking-wide">Student Full Name *</label>
              <Input name="name" defaultValue={student?.name} required className="bg-warm rounded-xl" placeholder="e.g. Nathan Wijaya" />
            </div>
            <div className="flex flex-col gap-1">
              <label className="text-[11px] font-extrabold text-muted-foreground uppercase tracking-wide">Date of Birth *</label>
              <Input type="date" name="dob" defaultValue={student?.dob} required className="bg-warm rounded-xl" />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="flex flex-col gap-1">
              <label className="text-[11px] font-extrabold text-muted-foreground uppercase tracking-wide">School Name & Grade *</label>
              <Input name="school" defaultValue={student?.school} required className="bg-warm rounded-xl" placeholder="e.g. Jakarta Intercultural School" />
            </div>
            <div className="flex flex-col gap-1">
              <label className="text-[11px] font-extrabold text-muted-foreground uppercase tracking-wide">Primary Program *</label>
              <select name="activeProgram" defaultValue={student?.activePrograms[0] || "Web Dev Advanced"} className="bg-warm border border-border rounded-xl px-3 py-2 text-sm font-semibold outline-none">
                <option value="Web Dev Advanced">Web Dev Advanced</option>
                <option value="Fullstack React">Fullstack React</option>
                <option value="Python PCB3">Python PCB3</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="flex flex-col gap-1">
              <label className="text-[11px] font-extrabold text-muted-foreground uppercase tracking-wide">Join Date *</label>
              <Input type="date" name="joinDate" defaultValue={student?.joinDate || new Date().toISOString().split('T')[0]} required className="bg-warm rounded-xl" />
            </div>
            <div className="flex flex-col gap-1">
              <label className="text-[11px] font-extrabold text-muted-foreground uppercase tracking-wide">Last Activity Date *</label>
              <Input type="date" name="lastEnroll" defaultValue={student?.lastEnroll || new Date().toISOString().split('T')[0]} required className="bg-warm rounded-xl" />
            </div>
          </div>

          <div className="border-t border-border pt-4">
            <h4 className="text-sm font-extrabold text-ink mb-3.5">👨‍👩‍👧 Parent & Portal Credentials</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-3">
              <div className="flex flex-col gap-1">
                <label className="text-[11px] font-extrabold text-muted-foreground uppercase tracking-wide">Parent Full Name *</label>
                <Input name="parentName" defaultValue={student?.parentName} required className="bg-warm rounded-xl" placeholder="e.g. Hendra Wijaya" />
              </div>
              <div className="flex flex-col gap-1">
                <label className="text-[11px] font-extrabold text-muted-foreground uppercase tracking-wide">Parent Phone *</label>
                <Input name="parentPhone" defaultValue={student?.parentPhone} required className="bg-warm rounded-xl" placeholder="+62 812-xxxx-xxxx" />
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="flex flex-col gap-1">
                <label className="text-[11px] font-extrabold text-muted-foreground uppercase tracking-wide">Parent Email *</label>
                <Input type="email" name="parentEmail" defaultValue={student?.parentEmail} required className="bg-warm rounded-xl" placeholder="parent@example.com" />
              </div>
              <div className="flex flex-col gap-1">
                <label className="text-[11px] font-extrabold text-muted-foreground uppercase tracking-wide">Parent Password *</label>
                <Input type="text" name="parentPassword" defaultValue={student?.parentPassword} required className="bg-warm rounded-xl" placeholder="SecretPass2026" />
              </div>
            </div>
          </div>

          <div className="border-t border-border pt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="flex flex-col gap-1">
              <label className="text-[11px] font-extrabold text-muted-foreground uppercase tracking-wide">Initial Credits Allocated *</label>
              <Input type="number" name="creditLeft" defaultValue={student?.creditLeft || 12} min="0" required className="bg-warm rounded-xl" />
            </div>
            <div className="flex flex-col gap-1">
              <label className="text-[11px] font-extrabold text-muted-foreground uppercase tracking-wide">Initial Package Product</label>
              <select name="product" className="bg-warm border border-border rounded-xl px-3 py-2 text-sm font-semibold outline-none" disabled={isEdit}>
                <option value="12 Sessions Regular Pack">12 Sessions Regular Pack (+12 Credits)</option>
                <option value="24 Sessions Intensive Pack">24 Sessions Intensive Pack (+24 Credits)</option>
              </select>
            </div>
          </div>

          <div className="flex justify-end gap-2.5 mt-2">
            <Link href="/students" className="bg-warm px-5 py-3 rounded-xl font-bold text-sm text-ink hover:bg-gray-200">Cancel</Link>
            <Button type="submit" disabled={isPending} className="bg-primary text-white px-7 py-3 rounded-xl font-extrabold text-sm h-auto hover:bg-primary/90">
              {isPending ? "Saving..." : "Save Student Record"}
            </Button>
          </div>
          {state.message && state.status === "error" && <p className="text-red-500 text-sm mt-2 text-right">{state.message}</p>}
        </form>
      </div>
    </div>
  );
}