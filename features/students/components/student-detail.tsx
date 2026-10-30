"use client";

import { useState } from "react";
import Link from "next/link";
import { Student } from "@/lib/types/students";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { TopupModal, InvoiceModal, FeedbackModal } from "./student-action-modals";

export function StudentDetail({ student }: { student: Student }) {
  const [activeTab, setActiveTab] = useState("overview");
  const [showPassword, setShowPassword] = useState(false);

  const totalSpent = student.purchases.reduce((acc, p) => acc + (parseInt(p.amount.replace(/[^0-9]/g, '')) || 0), 0);

  return (
    <div>
      <div className="flex justify-between items-center mb-4 flex-wrap gap-4">
        <Link href="/students" className="bg-white border border-border px-4 py-2 rounded-xl font-extrabold text-xs text-ink hover:bg-warm">
          ← Back to Directory
        </Link>
        <div className="flex gap-2.5">
          <TopupModal studentId={student.id} studentName={student.name} />
          <Link href={`/students?view=edit&id=${student.id}`} className="bg-primary/10 text-primary px-4 py-2 rounded-xl font-extrabold text-xs flex items-center hover:bg-primary hover:text-white">
            ✏️ Edit Profile
          </Link>
        </div>
      </div>

      <div className="bg-card rounded-card p-7 shadow-card mb-5">
        <div className="flex items-center gap-4 mb-6 pb-4 border-b border-border">
          <div className="w-14 h-14 rounded-full bg-gradient-to-br from-teal-500 to-blue-600 text-white grid place-items-center font-extrabold text-xl flex-shrink-0">
            {student.name.split(' ').map(n=>n[0]).join('').substring(0,2)}
          </div>
          <div>
            <div className="flex items-center gap-2.5">
              <h2 className="text-2xl font-extrabold text-ink m-0">{student.name}</h2>
              <Badge className="bg-success-soft text-success-ink font-bold">Active Student</Badge>
            </div>
            <div className="text-xs text-muted-foreground font-semibold mt-1">
              🎂 DOB: {student.dob} · 🏫 {student.school}
            </div>
          </div>
        </div>

        <div className="flex gap-2.5 border-b border-border mb-5 overflow-x-auto">
          {[
            { id: "overview", label: "Overview & Metrics" },
            { id: "schedules", label: "Schedules & Sessions" },
            { id: "plans", label: "Enrolled Plans" },
            { id: "purchases", label: "Invoices & Credits" },
            { id: "reports", label: "Progress Reports" }
          ].map(tab => (
            <button 
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-4 py-2.5 font-extrabold text-sm border-b-2 whitespace-nowrap transition-colors ${activeTab === tab.id ? "text-primary border-primary" : "text-muted-foreground border-transparent hover:text-ink"}`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* TAB: OVERVIEW */}
        {activeTab === "overview" && (
          <div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3.5 mb-5">
              {[
                { label: "Total Spending", value: `Rp ${totalSpent.toLocaleString('id-ID')}`, color: "text-primary" },
                { label: "Total Programs", value: `${student.plans.length} Programs`, color: "text-ink" },
                { label: "Attended Sessions", value: `${student.attendedCount} Sessions`, color: "text-success-ink" },
                { label: "Upcoming Booked", value: `${student.bookedCount} Sessions`, color: "text-amber-700" }
              ].map(st => (
                <div key={st.label} className="bg-warm border border-border p-4 rounded-2xl">
                  <div className="text-[11px] font-extrabold text-muted-foreground uppercase">{st.label}</div>
                  <div className={`text-xl font-extrabold mt-1 ${st.color}`}>{st.value}</div>
                </div>
              ))}
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="bg-warm border border-border rounded-2xl p-5">
                <h4 className="font-extrabold text-sm text-ink mb-3.5">🎓 Student Information & Timeline</h4>
                <div className="flex flex-col gap-3 text-sm">
                  <div><span className="text-muted-foreground font-bold">Full Name:</span> <strong className="text-ink">{student.name}</strong></div>
                  <div><span className="text-muted-foreground font-bold">First Joined Date:</span> <strong className="text-ink">{student.joinDate}</strong></div>
                  <div><span className="text-muted-foreground font-bold">Last Activity:</span> <strong className="text-primary">{student.lastEnroll}</strong></div>
                  <div><span className="text-muted-foreground font-bold">Remaining Credit:</span> <Badge className="ml-2 bg-warning-soft text-amber-700 text-xs">⚡ {student.creditLeft} Credits</Badge></div>
                </div>
              </div>
              <div className="bg-warm border border-border rounded-2xl p-5">
                <h4 className="font-extrabold text-sm text-ink mb-3.5">👨‍👩‍👧 Parent Account & App Vault</h4>
                <div className="flex flex-col gap-2.5 text-sm">
                  <div><span className="text-muted-foreground font-bold">Parent Name:</span> <strong className="text-ink">{student.parentName}</strong></div>
                  <div><span className="text-muted-foreground font-bold">Parent Email:</span> <strong className="text-ink">{student.parentEmail}</strong></div>
                  <div><span className="text-muted-foreground font-bold">Parent WhatsApp:</span> <strong className="text-ink">{student.parentPhone}</strong></div>
                  <div className="bg-white border border-dashed border-gray-300 rounded-xl p-3.5 flex items-center justify-between mt-2">
                    <div>
                      <div className="text-[10px] font-extrabold text-muted-foreground uppercase">Portal Password</div>
                      <div className="font-mono font-bold text-sm text-ink mt-0.5">{showPassword ? student.parentPassword : '••••••••'}</div>
                    </div>
                    <button onClick={() => setShowPassword(!showPassword)} className="bg-white border border-gray-300 px-3 py-1.5 rounded-lg text-[11px] font-extrabold text-ink hover:bg-gray-50">
                      👁️ Reveal
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB: SCHEDULES */}
        {activeTab === "schedules" && (
          <div>
            <h4 className="font-extrabold text-sm text-ink mb-3.5">📅 Upcoming Booked</h4>
            <div className="flex flex-col gap-2.5 mb-6">
              {student.schedules.upcoming.length === 0 ? <div className="text-xs text-muted-foreground">No upcoming booked sessions.</div> : student.schedules.upcoming.map((sc, i) => (
                <div key={i} className="bg-white border border-border rounded-xl p-3.5 flex justify-between items-center">
                  <div><div className="font-extrabold text-sm text-ink">{sc.title}</div><div className="text-xs text-muted-foreground">📅 {sc.date} · Teacher: {sc.teacher}</div></div>
                  <Badge className="bg-warning-soft text-amber-700">{sc.status}</Badge>
                </div>
              ))}
            </div>
            <h4 className="font-extrabold text-sm text-ink mb-3.5">🕒 Past Attended History</h4>
            <div className="flex flex-col gap-2.5">
              {student.schedules.past.length === 0 ? <div className="text-xs text-muted-foreground">No past sessions.</div> : student.schedules.past.map((sc, i) => (
                <div key={i} className="bg-white border border-border rounded-xl p-3.5 flex justify-between items-center">
                  <div><div className="font-extrabold text-sm text-ink">{sc.title}</div><div className="text-xs text-muted-foreground">📅 {sc.date} · Teacher: {sc.teacher}</div></div>
                  <Badge className="bg-success-soft text-success-ink">{sc.status}</Badge>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB: PLANS */}
        {activeTab === "plans" && (
          <div className="flex flex-col gap-3">
            <h4 className="font-extrabold text-sm text-ink mb-1">📚 Enrolled Learning Plans</h4>
            {student.plans.map((pl, i) => (
              <div key={i} className="bg-white border border-border rounded-2xl p-5">
                <div className="flex justify-between items-center mb-2">
                  <div className="font-extrabold text-sm text-ink">{pl.name}</div>
                  <Badge className={pl.status === 'Active' ? 'bg-primary/10 text-primary' : 'bg-success-soft text-success-ink'}>{pl.status}</Badge>
                </div>
                <div className="text-xs text-muted-foreground mb-2.5">Progress: {pl.progress} ({pl.date})</div>
                <div className="bg-warm p-3 rounded-xl text-xs text-ink">
                  <strong>Activity Log:</strong>
                  <ul className="list-disc pl-5 mt-1 space-y-0.5">
                    {pl.logs.map((lg, idx) => <li key={idx}>{lg}</li>)}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* TAB: PURCHASES */}
        {activeTab === "purchases" && (
          <div>
            <div className="flex justify-between items-center mb-3.5">
              <h4 className="font-extrabold text-sm text-ink">💳 Purchase Invoices</h4>
              <InvoiceModal studentId={student.id} studentName={student.name} />
            </div>
            <div className="border border-border rounded-2xl overflow-hidden">
              <Table className="text-xs">
                <TableHeader className="bg-warm"><TableRow>
                  <TableHead>Invoice Code</TableHead><TableHead>Date</TableHead><TableHead>Package</TableHead>
                  <TableHead>Type</TableHead><TableHead>Status</TableHead><TableHead>Amount</TableHead>
                </TableRow></TableHeader>
                <TableBody>
                  {student.purchases.length === 0 ? <TableRow><TableCell colSpan={6} className="text-center text-muted-foreground py-6">No invoices found.</TableCell></TableRow> : student.purchases.map(inv => (
                    <TableRow key={inv.invoiceCode}>
                      <TableCell className="font-extrabold text-ink">{inv.invoiceCode}</TableCell>
                      <TableCell>{inv.date}</TableCell>
                      <TableCell className="font-bold text-ink">{inv.name}</TableCell>
                      <TableCell><Badge className="bg-blue-soft text-blue-700">{inv.type}</Badge></TableCell>
                      <TableCell><Badge className={inv.status === 'Paid' ? 'bg-success-soft text-success-ink' : 'bg-warning-soft text-amber-700'}>{inv.status}</Badge></TableCell>
                      <TableCell className="font-extrabold text-primary">{inv.amount}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </div>
        )}

        {/* TAB: REPORTS */}
        {activeTab === "reports" && (
          <div>
            <div className="flex justify-between items-center mb-3.5">
              <h4 className="font-extrabold text-sm text-ink">📑 Progress Reports</h4>
              <FeedbackModal studentId={student.id} />
            </div>
            <div className="flex flex-col gap-3.5">
              {student.reports.length === 0 ? <div className="text-xs text-muted-foreground">No reports sent yet.</div> : student.reports.map((rep, i) => (
                <div key={i} className="bg-white border border-border rounded-2xl p-5">
                  <div className="flex justify-between items-center mb-2">
                    <div className="font-extrabold text-sm text-ink">📑 {rep.type}</div>
                    <Badge className="bg-purple-100 text-purple-700">{rep.status}</Badge>
                  </div>
                  <div className="text-xs text-muted-foreground mb-2">Teacher: <strong>{rep.teacher}</strong> · {rep.date}</div>
                  <div className="bg-warm p-3.5 rounded-xl text-[13px] text-ink font-semibold italic">&quot;{rep.content}&quot;</div>
                </div>
              ))}
            </div>
          </div>
        )}

      </div>
    </div>
  );
}