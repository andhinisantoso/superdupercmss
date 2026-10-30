import { productStore } from "../data/products-store";
import { assertCan } from "../policies/can";
import { getCurrentUser } from "../auth/current-user";
import { PRODUCTS_BRANCH } from "../data/products-seed";

export async function getProductsData(search?: string, category?: string) {
  const user = await getCurrentUser();
  assertCan(user, "products.read", { branchId: PRODUCTS_BRANCH.id });

  let products = productStore.getProducts();
  const vouchers = productStore.getVouchers();

  if (search || category) {
    const s = search?.toLowerCase() || "";
    products = products.filter(prod => {
      const matchSearch = !s || prod.title.toLowerCase().includes(s) || prod.code.toLowerCase().includes(s);
      const matchCategory = !category || category === "ALL" || prod.category === category;
      return matchSearch && matchCategory;
    });
  }

  return { products, vouchers };
}