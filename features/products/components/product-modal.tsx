"use client";

import { useState, useTransition } from "react";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { IDLE_FORM_STATE } from "@/lib/types/forms";
import type { FormState } from "@/lib/types/forms";
import type { Product } from "@/lib/types/products";
import { saveProductAction } from "@/server/actions/products";

type ProductMode = "fee" | "package";

export function ProductModal({
  product,
  mode,
  children,
}: {
  product?: Product;
  mode?: ProductMode;
  children: React.ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const [state, setState] = useState<FormState>(IDLE_FORM_STATE);
  const [isPending, startTransition] = useTransition();
  const initialMode: ProductMode =
    mode ?? (product?.category === "Course Package" ? "package" : "fee");

  function handleOpenChange(nextOpen: boolean) {
    setOpen(nextOpen);
    if (!nextOpen) setState(IDLE_FORM_STATE);
  }

  function handleSubmit(formData: FormData) {
    startTransition(async () => {
      try {
        const nextState = await saveProductAction(state, formData);
        setState(nextState);
        if (nextState.status === "success") handleOpenChange(false);
      } catch (error) {
        console.error("Failed to save product", error);
        setState({
          status: "error",
          message: "Failed to save product. Please try again.",
        });
      }
    });
  }

  const title = product ? `Edit Product: ${product.title}` : initialMode === "fee"
    ? "Add Fee / Deposit"
    : "Add Product / Package";

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent className="max-w-xl rounded-[24px] p-7">
        <DialogHeader className="mb-4 border-b border-border pb-3.5">
          <DialogTitle className="text-lg font-extrabold text-ink">
            {title}
          </DialogTitle>
        </DialogHeader>

        <form action={handleSubmit} className="flex flex-col gap-4">
          {product ? <input type="hidden" name="id" value={product.id} /> : null}

          <div className="grid grid-cols-2 gap-3">
            <div className="flex flex-col gap-1">
              <label
                htmlFor="product-title"
                className="text-[11px] font-extrabold uppercase tracking-wide text-muted-foreground"
              >
                Product Name *
              </label>
              <Input
                id="product-title"
                name="title"
                defaultValue={product?.title}
                required
                className="rounded-xl bg-warm"
              />
            </div>
            <div className="flex flex-col gap-1">
              <label
                htmlFor="product-code"
                className="text-[11px] font-extrabold uppercase tracking-wide text-muted-foreground"
              >
                Product Code *
              </label>
              <Input
                id="product-code"
                name="code"
                defaultValue={product?.code}
                required
                className="rounded-xl bg-warm uppercase"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="flex flex-col gap-1">
              <label
                htmlFor="product-category"
                className="text-[11px] font-extrabold uppercase tracking-wide text-muted-foreground"
              >
                Category *
              </label>
              <select
                id="product-category"
                name="category"
                defaultValue={product?.category ?? (initialMode === "package" ? "Course Package" : "Registration Fee")}
                className="rounded-xl border border-border bg-warm px-3 py-2.5 text-xs font-semibold outline-none focus:border-primary"
              >
                {initialMode === "package" ? (
                  <option value="Course Package">Course Package</option>
                ) : (
                  <>
                    <option value="Registration Fee">Registration Fee</option>
                    <option value="Deposit">Deposit</option>
                    <option value="Material Fee">Material Fee</option>
                  </>
                )}
              </select>
            </div>
            <div className="flex flex-col gap-1">
              <label
                htmlFor="product-status"
                className="text-[11px] font-extrabold uppercase tracking-wide text-muted-foreground"
              >
                Status *
              </label>
              <select
                id="product-status"
                name="status"
                defaultValue={product?.status ?? "Active"}
                className="rounded-xl border border-border bg-warm px-3 py-2.5 text-xs font-semibold outline-none focus:border-primary"
              >
                <option value="Active">Active</option>
                <option value="Draft">Draft</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="flex flex-col gap-1">
              <label
                htmlFor="product-credits"
                className="text-[11px] font-extrabold uppercase tracking-wide text-muted-foreground"
              >
                Credits *
              </label>
              <Input
                id="product-credits"
                type="number"
                name="credits"
                defaultValue={product?.credits ?? (initialMode === "package" ? 12 : 0)}
                min={0}
                required
                className="rounded-xl bg-warm"
              />
            </div>
            <div className="flex flex-col gap-1">
              <label
                htmlFor="product-duration"
                className="text-[11px] font-extrabold uppercase tracking-wide text-muted-foreground"
              >
                Duration *
              </label>
              <Input
                id="product-duration"
                name="duration"
                defaultValue={product?.duration ?? (initialMode === "package" ? "3 Months" : "One-Time")}
                required
                className="rounded-xl bg-warm"
              />
            </div>
          </div>

          <div className="flex flex-col gap-1">
            <label
              htmlFor="product-price"
              className="text-[11px] font-extrabold uppercase tracking-wide text-muted-foreground"
            >
              Price *
            </label>
            <Input
              id="product-price"
              name="price"
              defaultValue={product?.price}
              required
              className="rounded-xl bg-warm"
            />
          </div>

          {state.status === "error" && state.message ? (
            <p role="alert" className="text-sm text-red-600">
              {state.message}
            </p>
          ) : null}

          <div className="mt-2 flex justify-end gap-2 border-t border-border pt-4">
            <Button
              type="button"
              variant="ghost"
              className="rounded-xl bg-warm font-bold"
              onClick={() => handleOpenChange(false)}
              disabled={isPending}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={isPending}
              className="rounded-xl bg-purple-600 font-extrabold text-white hover:bg-purple-700"
            >
              {isPending ? "Saving..." : "Save Product"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
