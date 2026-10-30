import { Product, Voucher } from "@/lib/types/products";
import { productsSeed, vouchersSeed } from "./products-seed";

// Store in-memory
const globalStore = global as unknown as { 
  productsStore: Product[];
  vouchersStore: Voucher[];
};

if (!globalStore.productsStore) {
  globalStore.productsStore = structuredClone(productsSeed);
  globalStore.vouchersStore = structuredClone(vouchersSeed);
}

export const productStore = {
  getProducts: () => globalStore.productsStore,
  getVouchers: () => globalStore.vouchersStore,
  
  saveProduct: (product: Product) => {
    const idx = globalStore.productsStore.findIndex(p => p.id === product.id);
    if (idx !== -1) globalStore.productsStore[idx] = product;
    else globalStore.productsStore.unshift(product);
  },
  
  deleteProduct: (id: string) => {
    globalStore.productsStore = globalStore.productsStore.filter(p => p.id !== id);
  },

  saveVoucher: (voucher: Voucher) => {
    const idx = globalStore.vouchersStore.findIndex(v => v.id === voucher.id);
    if (idx !== -1) globalStore.vouchersStore[idx] = voucher;
    else globalStore.vouchersStore.unshift(voucher);
  },

  deleteVoucher: (id: string) => {
    globalStore.vouchersStore = globalStore.vouchersStore.filter(v => v.id !== id);
  }
};