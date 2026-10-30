import { getSalesData } from "@/server/queries/sales";
import { SalesStats } from "@/features/sales/components/sales-stats";
import { SalesView } from "@/features/sales/components/sales-view";
import type { SalesTab } from "@/lib/types/sales";
import Link from "next/link";

const SALES_TABS = ["trial", "enroll", "rollover", "invoice"] as const satisfies readonly SalesTab[];
const SALES_TAB_HREFS: Record<SalesTab, string> = {
  trial: "/sales/trial",
  enroll: "/sales/enrollment",
  rollover: "/sales/rollover",
  invoice: "/sales/invoice",
};

type SalesPageContentProps = {
  searchParams: Record<string, string | string[] | undefined>;
  initialTab?: SalesTab;
};

export async function SalesPageContent({
  searchParams,
  initialTab,
}: SalesPageContentProps) {
  const requestedTab = typeof searchParams.tab === "string" ? searchParams.tab : "";
  const tab =
    initialTab ??
    SALES_TABS.find((salesTab) => salesTab === requestedTab) ??
    "trial";
  const q = typeof searchParams.q === "string" ? searchParams.q : undefined;
  const status = typeof searchParams.status === "string" ? searchParams.status : undefined;

  const data = await getSalesData(tab, q, status);
  return (
    <div>
      <div className="mb-6 flex gap-6 overflow-x-auto border-b border-border pb-1">
        {SALES_TABS.map((salesTab) => {
          const label = {
            trial: "Trial Class",
            enroll: "Enrollment",
            rollover: "Rollover",
            invoice: "Invoice",
          }[salesTab];

          return (
            <Link
              key={salesTab}
              href={SALES_TAB_HREFS[salesTab]}
              aria-current={tab === salesTab ? "page" : undefined}
              className={`shrink-0 border-b-2 pb-3 text-sm font-extrabold ${
                tab === salesTab
                  ? "border-primary text-primary"
                  : "border-transparent text-muted-foreground hover:text-ink"
              }`}
            >
              {label}
            </Link>
          );
        })}
      </div>

      <SalesStats stats={data.stats} invoiceStats={data.invoiceStats} activeTab={tab} />
      <SalesView data={data} activeTab={tab} />
    </div>
  );
}
