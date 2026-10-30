"use server";

import { randomUUID } from "node:crypto";
import { revalidatePath } from "next/cache";

import { productSchema, voucherSchema } from "@/lib/schemas/products";
import type { FormState } from "@/lib/types/forms";
import type { Product, Voucher } from "@/lib/types/products";
import { getCurrentUser } from "@/server/auth/current-user";
import { PRODUCTS_BRANCH } from "@/server/data/products-seed";
import { productStore } from "@/server/data/products-store";
import { assertCan } from "@/server/policies/can";

export async function saveProductAction(
  _previousState: FormState,
  formData: FormData,
): Promise<FormState> {
  const user = await getCurrentUser();
  assertCan(user, "products.manage", { branchId: PRODUCTS_BRANCH.id });

  const parsed = productSchema.safeParse(Object.fromEntries(formData.entries()));
  if (!parsed.success) {
    return {
      status: "error",
      fieldErrors: parsed.error.flatten().fieldErrors,
      message: "Invalid product details.",
    };
  }

  try {
    const product: Product = {
      ...parsed.data,
      id: parsed.data.id ?? `prod-${randomUUID()}`,
    };
    productStore.saveProduct(product);
    revalidatePath("/products");
    return { status: "success", message: "Product saved successfully." };
  } catch (error) {
    console.error("Failed to save product", error);
    return { status: "error", message: "Failed to save product." };
  }
}

export async function deleteProductAction(id: string): Promise<void> {
  const user = await getCurrentUser();
  assertCan(user, "products.manage", { branchId: PRODUCTS_BRANCH.id });
  productStore.deleteProduct(id);
  revalidatePath("/products");
}

export async function saveVoucherAction(
  _previousState: FormState,
  formData: FormData,
): Promise<FormState> {
  const user = await getCurrentUser();
  assertCan(user, "products.manage", { branchId: PRODUCTS_BRANCH.id });

  const parsed = voucherSchema.safeParse(Object.fromEntries(formData.entries()));
  if (!parsed.success) {
    return {
      status: "error",
      fieldErrors: parsed.error.flatten().fieldErrors,
      message: "Invalid voucher details.",
    };
  }

  try {
    const voucher: Voucher = {
      ...parsed.data,
      id: parsed.data.id ?? `vouch-${randomUUID()}`,
    };
    productStore.saveVoucher(voucher);
    revalidatePath("/products");
    return { status: "success", message: "Voucher saved successfully." };
  } catch (error) {
    console.error("Failed to save voucher", error);
    return { status: "error", message: "Failed to save voucher." };
  }
}

export async function deleteVoucherAction(id: string): Promise<void> {
  const user = await getCurrentUser();
  assertCan(user, "products.manage", { branchId: PRODUCTS_BRANCH.id });
  productStore.deleteVoucher(id);
  revalidatePath("/products");
}
