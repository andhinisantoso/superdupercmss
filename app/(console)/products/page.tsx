import { Suspense } from "react";
import { getProductsData } from "@/server/queries/products";
import { ProductsStats } from "@/features/products/components/products-stats";
import { ProductsView } from "@/features/products/components/products-view";
import { Skeleton } from "@/components/ui/skeleton";

async function ProductsContent({ searchParams }: { searchParams: Record<string, string | string[] | undefined> }) {
  const q = typeof searchParams.q === "string" ? searchParams.q : undefined;
  const category = typeof searchParams.category === "string" ? searchParams.category : undefined;
  
  const data = await getProductsData(q, category);

  return (
    <div>
      <ProductsStats prodCount={data.products.length} vouchCount={data.vouchers.length} />
      <ProductsView products={data.products} vouchers={data.vouchers} />
    </div>
  );
}

export default async function Page({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const params = await searchParams;

  return (
    <div className="max-w-[1240px] w-full mx-auto">
      <Suspense fallback={<div className="space-y-4"><Skeleton className="h-24 w-full rounded-card"/><Skeleton className="h-[400px] w-full rounded-card"/></div>}>
        <ProductsContent searchParams={params} />
      </Suspense>
    </div>
  );
}