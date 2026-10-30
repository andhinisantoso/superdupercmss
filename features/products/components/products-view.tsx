"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { Product, Voucher } from "@/lib/types/products";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ProductModal } from "./product-modal";
import { VoucherModal } from "./voucher-modal";
import { deleteProductAction, deleteVoucherAction } from "@/server/actions/products";

export function ProductsView({ products, vouchers }: { products: Product[]; vouchers: Voucher[] }) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const currentTab = searchParams.get("tab") || "catalog";

  const updateFilter = (key: string, value: string) => {
    const params = new URLSearchParams(searchParams.toString());
    if (value && value !== "ALL") params.set(key, value);
    else params.delete(key);
    router.push(`/products?${params.toString()}`);
  };

  const setTab = (tab: string) => updateFilter("tab", tab);

  const getCatBadge = (cat: string) => {
    if (cat === "Course Package") return "bg-primary/10 text-primary";
    if (cat === "Registration Fee") return "bg-blue-soft text-blue-700";
    return "bg-warning-soft text-amber-700";
  };

  return (
    <div>
      <section className="flex flex-wrap items-center justify-between gap-4 bg-card p-4 rounded-[24px] shadow-card mb-5 border border-border">
        <div className="flex bg-warm p-1 rounded-full gap-1">
          <button onClick={() => setTab("catalog")} className={`px-5 py-2 rounded-full font-extrabold text-xs transition-colors ${currentTab === "catalog" ? "bg-card text-primary shadow-sm" : "text-muted-foreground hover:bg-black/5"}`}>
            Course Packages & Fees
          </button>
          <button onClick={() => setTab("vouchers")} className={`px-5 py-2 rounded-full font-extrabold text-xs transition-colors ${currentTab === "vouchers" ? "bg-card text-primary shadow-sm" : "text-muted-foreground hover:bg-black/5"}`}>
            Vouchers & Discounts
          </button>
        </div>

        <div className="flex items-center gap-2">
          <ProductModal mode="fee">
            <Button variant="outline" className="bg-primary/10 text-primary border-0 rounded-xl font-extrabold text-xs hover:bg-primary/20"><span>+</span> Add Fee / Deposit</Button>
          </ProductModal>
          <ProductModal mode="package">
            <Button className="bg-primary text-white rounded-xl font-extrabold text-xs hover:bg-primary/90"><span>+</span> Add Product / Package</Button>
          </ProductModal>
        </div>
      </section>

      {currentTab === "catalog" && (
        <div>
          <div className="flex items-center justify-between gap-4 mb-4 bg-card p-3 rounded-2xl shadow-sm border border-border flex-wrap">
            <div className="flex items-center gap-2.5 flex-1">
              <div className="flex items-center gap-2 bg-warm border border-border rounded-xl px-3 py-2 w-full max-w-sm">
                <span className="text-muted-foreground">⌕</span>
                <Input 
                  type="text" 
                  placeholder="Cari nama produk, paket, kode..." 
                  className="border-0 outline-none bg-transparent text-xs w-full shadow-none h-auto p-0"
                  defaultValue={searchParams.get("q") || ""}
                  onChange={(e) => updateFilter("q", e.target.value)}
                />
              </div>
              <select 
                className="border border-border bg-warm px-3 py-2 rounded-xl text-xs font-bold text-ink outline-none"
                defaultValue={searchParams.get("category") || "ALL"}
                onChange={(e) => updateFilter("category", e.target.value)}
              >
                <option value="ALL">Semua Kategori</option>
                <option value="Course Package">Course Package</option>
                <option value="Registration Fee">Registration Fee</option>
                <option value="Deposit">Deposit</option>
                <option value="Material Fee">Material Fee</option>
              </select>
            </div>
            <Button variant="outline" className="rounded-xl font-extrabold text-xs bg-warm">📥 Export Product Data</Button>
          </div>

          <div className="bg-card rounded-[24px] shadow-card overflow-x-auto border border-border">
            <Table className="text-xs">
              <TableHeader className="bg-warm"><TableRow>
                <TableHead className="font-extrabold text-[11px] uppercase text-muted-foreground">Product Title</TableHead>
                <TableHead className="font-extrabold text-[11px] uppercase text-muted-foreground">Code</TableHead>
                <TableHead className="font-extrabold text-[11px] uppercase text-muted-foreground">Category</TableHead>
                <TableHead className="font-extrabold text-[11px] uppercase text-muted-foreground">Credits</TableHead>
                <TableHead className="font-extrabold text-[11px] uppercase text-muted-foreground">Duration</TableHead>
                <TableHead className="font-extrabold text-[11px] uppercase text-muted-foreground">Price</TableHead>
                <TableHead className="font-extrabold text-[11px] uppercase text-muted-foreground">Status</TableHead>
                <TableHead className="font-extrabold text-[11px] uppercase text-muted-foreground">Actions</TableHead>
              </TableRow></TableHeader>
              <TableBody>
                {products.length === 0 ? <TableRow><TableCell colSpan={8} className="text-center py-8 text-muted-foreground">Tidak ada paket atau biaya.</TableCell></TableRow> : products.map(prod => (
                  <TableRow key={prod.id}>
                    <TableCell className="font-extrabold text-ink">{prod.title}</TableCell>
                    <TableCell><code className="font-extrabold text-primary">{prod.code}</code></TableCell>
                    <TableCell><Badge className={getCatBadge(prod.category)}>{prod.category}</Badge></TableCell>
                    <TableCell className="font-extrabold text-ink">⚡ {prod.credits} Credits</TableCell>
                    <TableCell>{prod.duration}</TableCell>
                    <TableCell className="font-extrabold text-primary">{prod.price}</TableCell>
                    <TableCell><Badge className={prod.status === "Active" ? "bg-success-soft text-success-ink" : "bg-gray-100 text-gray-600"}>{prod.status}</Badge></TableCell>
                    <TableCell>
                      <div className="flex gap-2">
                        <ProductModal product={prod}><Button variant="ghost" className="bg-primary/10 text-primary h-auto py-1.5 px-3 text-[11px] font-extrabold rounded-lg hover:bg-primary/20">✏️ Edit</Button></ProductModal>
                        <Button variant="ghost" className="bg-danger-soft text-red-600 h-auto py-1.5 px-2.5 text-[11px] font-extrabold rounded-lg hover:bg-red-200" onClick={() => confirm(`Delete ${prod.title}?`) && deleteProductAction(prod.id)}>🗑️</Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </div>
      )}

      {currentTab === "vouchers" && (
        <div>
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-base font-extrabold text-ink m-0">Active Vouchers & Discounts</h3>
            <VoucherModal>
              <Button className="bg-purple-600 hover:bg-purple-700 text-white rounded-xl font-extrabold text-xs"><span>+</span> Create New Voucher</Button>
            </VoucherModal>
          </div>
          <div className="bg-card rounded-[24px] shadow-card overflow-x-auto border border-border">
            <Table className="text-xs">
              <TableHeader className="bg-warm"><TableRow>
                <TableHead className="font-extrabold text-[11px] uppercase text-muted-foreground">Voucher Code</TableHead>
                <TableHead className="font-extrabold text-[11px] uppercase text-muted-foreground">Title / Desc</TableHead>
                <TableHead className="font-extrabold text-[11px] uppercase text-muted-foreground">Type</TableHead>
                <TableHead className="font-extrabold text-[11px] uppercase text-muted-foreground">Value</TableHead>
                <TableHead className="font-extrabold text-[11px] uppercase text-muted-foreground">Valid Period</TableHead>
                <TableHead className="font-extrabold text-[11px] uppercase text-muted-foreground">Status</TableHead>
                <TableHead className="font-extrabold text-[11px] uppercase text-muted-foreground">Actions</TableHead>
              </TableRow></TableHeader>
              <TableBody>
                {vouchers.length === 0 ? <TableRow><TableCell colSpan={7} className="text-center py-8 text-muted-foreground">Tidak ada voucher.</TableCell></TableRow> : vouchers.map(v => (
                  <TableRow key={v.id}>
                    <TableCell><code className="font-extrabold bg-purple-100 text-purple-700 px-2 py-1 rounded-md">{v.code}</code></TableCell>
                    <TableCell className="font-extrabold text-ink">{v.title}</TableCell>
                    <TableCell><Badge className="bg-blue-soft text-blue-700">{v.type}</Badge></TableCell>
                    <TableCell className="font-extrabold text-success-ink">{v.value}</TableCell>
                    <TableCell>📅 {v.period}</TableCell>
                    <TableCell><Badge className={v.status === "Active" ? "bg-success-soft text-success-ink" : "bg-gray-100 text-gray-600"}>{v.status}</Badge></TableCell>
                    <TableCell>
                      <div className="flex gap-2">
                        <VoucherModal voucher={v}><Button variant="ghost" className="bg-purple-100 text-purple-700 h-auto py-1.5 px-3 text-[11px] font-extrabold rounded-lg hover:bg-purple-200">✏️ Edit</Button></VoucherModal>
                        <Button variant="ghost" className="bg-danger-soft text-red-600 h-auto py-1.5 px-2.5 text-[11px] font-extrabold rounded-lg hover:bg-red-200" onClick={() => confirm(`Delete ${v.code}?`) && deleteVoucherAction(v.id)}>🗑️</Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </div>
      )}
    </div>
  );
}