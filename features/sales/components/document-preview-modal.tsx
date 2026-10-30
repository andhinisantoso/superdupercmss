"use client";

import { useState } from "react";
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";
import { SalesInvoice } from "@/lib/types/sales";

function formatDocumentDate(value?: string) {
  if (!value) return "—";
  const parsed = /^\d{4}-\d{2}-\d{2}$/.test(value)
    ? new Date(`${value}T00:00:00`)
    : new Date(value);
  return Number.isNaN(parsed.getTime())
    ? value
    : new Intl.DateTimeFormat("en-GB", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      }).format(parsed);
}

export function DocumentPreviewModal({ 
  children,
  invoice 
}: { 
  children: React.ReactNode;
  invoice: SalesInvoice;
}) {
  const [open, setOpen] = useState(false);
  const [docType, setDocType] = useState<"invoice" | "receipt">(invoice.status === "Paid" ? "receipt" : "invoice");
  const handleOpenChange = (nextOpen: boolean) => {
    setOpen(nextOpen);
    if (nextOpen) setDocType(invoice.status === "Paid" ? "receipt" : "invoice");
  };

  const handlePrint = () => {
    const cleanup = () => document.body.classList.remove("print-invoice");
    document.body.classList.add("print-invoice");
    window.addEventListener("afterprint", cleanup, { once: true });
    window.print();
  };

  const isPaid = invoice.status === "Paid";
  const formattedAmount = invoice.amount; // already Rp format from DB

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent className="max-w-4xl rounded-[24px] p-0 overflow-hidden bg-slate-50 print:!max-w-none print:!w-full print:!m-0 print:!shadow-none print:bg-white border-0">
        
        {/* Header (Non-Printable) */}
        <div className="flex justify-between items-center p-4 border-b border-border bg-white print:hidden">
          <div className="flex gap-2 bg-slate-100 p-1 rounded-xl">
            <button 
              className={`px-4 py-2 rounded-lg font-extrabold text-xs transition-colors ${docType === 'invoice' ? 'bg-white text-teal-700 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
              onClick={() => setDocType("invoice")}
            >
              📄 Official Invoice
            </button>
            <button 
              className={`px-4 py-2 rounded-lg font-extrabold text-xs transition-colors ${docType === 'receipt' ? 'bg-white text-green-700 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
              onClick={() => setDocType("receipt")}
              disabled={!isPaid}
            >
              🧾 Official Receipt {isPaid ? '' : '(Unpaid)'}
            </button>
          </div>
          <div className="flex items-center gap-2">
            <button onClick={handlePrint} className="bg-primary text-white px-4 py-2 rounded-xl font-extrabold text-xs flex items-center gap-2">
              <span>📥</span> Download / Print PDF
            </button>
          </div>
        </div>

        {/* Document Canvas */}
        <div data-invoice-print-root className="p-8 max-h-[80vh] overflow-y-auto print:max-h-none print:p-4">
          
          {docType === "invoice" ? (
            <div className="bg-white border border-slate-200 rounded-2xl p-10 font-sans text-slate-800 shadow-sm print:border-0 print:shadow-none print:p-0">
              <div className="flex justify-between items-start border-b-2 border-slate-100 pb-6 mb-8">
                <div>
                  <h2 className="text-3xl font-black tracking-wide text-primary mb-1">INVOICE</h2>
                  <div className="font-extrabold text-slate-900">Kodecoon Indonesia (Setiabudi)</div>
                  <div className="text-[11px] text-slate-500 leading-relaxed max-w-sm mt-1">
                    Setiabudi 2 Building, Jl. H. R. Rasuna Said No.Kav. 62 Suite 207A, Setiabudi, Jakarta Selatan 12910<br/>
                    Phone: +62 878-5969-8888 | Email: kodecoonacademyindonesia@gmail.com | Website: https://kodecoon.id
                  </div>
                </div>
                <table className="text-xs text-right border-separate border-spacing-y-1">
                  <tbody>
                    <tr><td className="font-bold text-slate-500 pr-3">Invoice No:</td><td className="font-extrabold text-slate-900">{invoice.id}</td></tr>
                    <tr><td className="font-bold text-slate-500 pr-3">Invoice Date:</td><td className="font-extrabold text-slate-900">{formatDocumentDate(invoice.invDate)}</td></tr>
                    <tr><td className="font-bold text-slate-500 pr-3">Payment Due:</td><td className="font-extrabold text-slate-900">{formatDocumentDate(invoice.dueDate)}</td></tr>
                    <tr><td className="font-bold text-slate-500 pr-3">Amount Due:</td><td className="font-black text-rose-600">{isPaid ? 'Rp 0.00' : formattedAmount}</td></tr>
                  </tbody>
                </table>
              </div>

              <div className="flex justify-between bg-slate-50 border border-slate-200 rounded-xl p-5 mb-8">
                <div>
                  <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Bill To</div>
                  <div className="font-extrabold text-sm text-slate-900">{invoice.parent}</div>
                  <div className="text-xs text-slate-600 mt-1">
                    Contact: {invoice.phone || "—"} | Email: {invoice.email || "—"}
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">In Charge</div>
                  <div className="font-extrabold text-xs text-slate-900">{invoice.inCharge}</div>
                </div>
              </div>

              <table className="w-full text-xs text-left mb-8 border-collapse">
                <thead>
                  <tr>
                    <th className="bg-slate-100 text-slate-600 font-extrabold uppercase py-3 px-4 border-b border-slate-300">Description</th>
                    <th className="bg-slate-100 text-slate-600 font-extrabold uppercase py-3 px-4 border-b border-slate-300 text-right">Qty</th>
                    <th className="bg-slate-100 text-slate-600 font-extrabold uppercase py-3 px-4 border-b border-slate-300 text-right">Unit Price</th>
                    <th className="bg-slate-100 text-slate-600 font-extrabold uppercase py-3 px-4 border-b border-slate-300 text-right">Total</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="py-4 px-4 border-b border-slate-100">
                      <strong className="text-slate-900 block mb-1">{invoice.program}</strong>
                      <span className="text-slate-500">Credits: {invoice.credits || "—"} | Term: {invoice.term}</span>
                      {invoice.session ? <span className="mt-1 block text-slate-500">Class session: {invoice.session}</span> : null}
                    </td>
                    <td className="py-4 px-4 border-b border-slate-100 text-right">1</td>
                    <td className="py-4 px-4 border-b border-slate-100 text-right">{formattedAmount}</td>
                    <td className="py-4 px-4 border-b border-slate-100 text-right font-bold">{formattedAmount}</td>
                  </tr>
                </tbody>
              </table>

              <div className="flex justify-end mb-8">
                <div className="w-72 border-t-2 border-slate-200 pt-3">
                  <div className="flex justify-between text-xs font-bold text-slate-600 py-1">
                    <span>Subtotal</span><span>{formattedAmount}</span>
                  </div>
                  <div className="flex justify-between text-sm font-black text-primary border-t border-slate-300 pt-2 mt-2">
                    <span>Total Amount</span><span>{formattedAmount}</span>
                  </div>
                  {isPaid && (
                    <div className="flex justify-between text-xs font-extrabold text-green-600 mt-2">
                      <span>Bank payment on {formatDocumentDate(invoice.paymentDate || invoice.invDate)}</span><span>-{formattedAmount}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-sm font-black text-slate-900 border-t border-dashed border-slate-300 pt-2 mt-2">
                    <span>Amount Due</span><span>{isPaid ? 'Rp 0.00' : formattedAmount}</span>
                  </div>
                </div>
              </div>

              <div className="mb-6 rounded-xl border border-slate-200 bg-slate-100 px-4 py-3 text-[11px] leading-relaxed text-slate-700">
                <strong className="text-slate-900">Payment Details:</strong><br />
                Payment can be made via bank transfer to our official account:<br />
                <strong>Bank Account:</strong> BCA — <strong>194 222 7676</strong> (PT Kodecoon Academy Indonesia)
              </div>

              <div className="bg-amber-50 border border-amber-300 rounded-xl p-4 text-[11px] text-amber-900 leading-relaxed mb-6">
                <strong className="text-amber-800 uppercase tracking-wide text-[10px] block mb-1">Absence Policy:</strong>
                • Inform Kodecoon Academy at least 7 days in advance for absences.<br/>
                • Exceptions apply for health-related issues with medical certificates.<br/>
                • Failure to notify within timeframe forfeits the lesson credit.
              </div>
            </div>
          ) : (
            <div className="bg-white border border-slate-200 rounded-2xl p-10 font-sans text-slate-800 shadow-sm print:border-0 print:shadow-none print:p-0">
              <div className="flex justify-between items-start border-b-2 border-slate-100 pb-6 mb-8">
                <div>
                  <h2 className="text-3xl font-black tracking-wide text-green-600 mb-1">RECEIPT</h2>
                  <div className="font-extrabold text-slate-900">Kodecoon Indonesia (Setiabudi)</div>
                  <div className="text-[11px] text-slate-500 leading-relaxed max-w-sm mt-1">
                    Setiabudi 2 Building, Jl. H. R. Rasuna Said No.Kav. 62 Suite 207A, Setiabudi, Jakarta Selatan 12910<br/>
                    Phone: +62 878-5969-8888 | Email: kodecoonacademyindonesia@gmail.com
                  </div>
                </div>
                <table className="text-xs text-right border-separate border-spacing-y-1">
                  <tbody>
                    <tr><td className="font-bold text-slate-500 pr-3">Receipt No:</td><td className="font-extrabold text-slate-900">{invoice.receiptNo || "—"}</td></tr>
                    <tr><td className="font-bold text-slate-500 pr-3">Payment Date:</td><td className="font-extrabold text-slate-900">{formatDocumentDate(invoice.paymentDate || invoice.invDate)}</td></tr>
                    <tr><td className="font-bold text-slate-500 pr-3">Payment Method:</td><td className="font-extrabold text-slate-900">{invoice.paymentMethod || "Bank Payment"}</td></tr>
                    <tr><td className="font-bold text-slate-500 pr-3">Collected By:</td><td className="font-extrabold text-slate-900">{invoice.inCharge}</td></tr>
                  </tbody>
                </table>
              </div>

              <div className="flex justify-between bg-green-50 border border-green-200 rounded-xl p-5 mb-8">
                <div>
                  <div className="text-[10px] font-black text-green-700 uppercase tracking-widest mb-1">Student & Customer</div>
                  <div className="font-extrabold text-sm text-slate-900">{invoice.student}</div>
                  <div className="text-xs text-slate-600 mt-1">Associated Invoice: #{invoice.id}</div>
                </div>
                <div className="text-right">
                  <div className="bg-green-600 text-white font-black text-xs px-4 py-2 rounded-full inline-block mt-2 tracking-wide">✓ FULLY PAID</div>
                </div>
              </div>

              <table className="w-full text-xs text-left mb-8 border-collapse">
                <thead>
                  <tr>
                    <th className="bg-slate-100 text-slate-600 font-extrabold uppercase py-3 px-4 border-b border-slate-300">Invoice Ref</th>
                    <th className="bg-slate-100 text-slate-600 font-extrabold uppercase py-3 px-4 border-b border-slate-300">Student</th>
                    <th className="bg-slate-100 text-slate-600 font-extrabold uppercase py-3 px-4 border-b border-slate-300 text-right">Qty</th>
                    <th className="bg-slate-100 text-slate-600 font-extrabold uppercase py-3 px-4 border-b border-slate-300 text-right">Unit Price</th>
                    <th className="bg-slate-100 text-slate-600 font-extrabold uppercase py-3 px-4 border-b border-slate-300 text-right">Amount</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="py-4 px-4 border-b border-slate-100 font-bold">{invoice.id}</td>
                    <td className="py-4 px-4 border-b border-slate-100">{invoice.student}</td>
                    <td className="py-4 px-4 border-b border-slate-100 text-right">1</td>
                    <td className="py-4 px-4 border-b border-slate-100 text-right">{formattedAmount}</td>
                    <td className="py-4 px-4 border-b border-slate-100 text-right font-bold">{formattedAmount}</td>
                  </tr>
                </tbody>
              </table>

              <div className="flex justify-end mb-8">
                <div className="w-72 border-t-2 border-slate-200 pt-3">
                  <div className="flex justify-between text-xs font-bold text-slate-600 py-1">
                    <span>Total Amount</span><span>{formattedAmount}</span>
                  </div>
                  <div className="flex justify-between text-sm font-black text-green-600 border-t border-slate-300 pt-2 mt-2">
                    <span>Amount Paid</span><span>{isPaid ? formattedAmount : "Rp 0.00"}</span>
                  </div>
                </div>
              </div>
            </div>
          )}

        </div>
      </DialogContent>
    </Dialog>
  );
}