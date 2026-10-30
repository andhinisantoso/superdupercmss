"use client";

import { usePathname } from "next/navigation";
import { Bell, Globe, Menu } from "lucide-react";

import { findNavMatch } from "@/components/layout/nav-config";
import { Button } from "@/components/ui/button";

export interface TopbarActor {
  name: string;
  initials: string;
  branchName: string;
}

interface TopbarProps {
  actor: TopbarActor;
  onOpenSidebar: () => void;
}

export function Topbar({ actor, onOpenSidebar }: TopbarProps) {
  const pathname = usePathname();
  const match = findNavMatch(pathname);
  const crumbs = ["Workspace", match?.parentLabel, match?.leaf.label].filter(
    (part): part is string => Boolean(part),
  );

  return (
    <header className="mb-6 flex items-start justify-between gap-3 pt-4 lg:pt-1 print:hidden">
      <div className="flex min-w-0 items-start gap-3">
        <Button
          type="button"
          variant="outline"
          size="icon"
          onClick={onOpenSidebar}
          aria-label="Open navigation"
          className="size-10 lg:hidden"
        >
          <Menu className="size-[18px]" />
        </Button>

        <div className="min-w-0">
          <p className="m-0 mb-1 truncate text-xs text-muted-foreground">
            {crumbs.join(" / ")}
          </p>
          <h1 className="m-0 truncate text-[22px] font-black tracking-[-0.8px] text-ink sm:text-[26px]">
            {match?.leaf.title ?? "Kodecoon Super CMS"}
          </h1>
        </div>
      </div>

      <div className="flex shrink-0 items-center gap-2 sm:gap-3">
        <span className="hidden items-center gap-1.5 rounded-full border border-border bg-card px-4 py-2.5 text-xs font-extrabold text-ink shadow-float sm:flex">
          <Globe className="size-3.5 text-primary" />
          {actor.branchName}
        </span>

        <Button
          type="button"
          variant="outline"
          size="icon"
          aria-label="Notifications: 3 report updates today"
          title="Notifications: 3 report updates today"
          className="relative"
        >
          <Bell className="size-[17px]" />
          <span className="absolute top-[7px] right-[7px] size-2 rounded-full border-2 border-card bg-danger" />
        </Button>

        <div className="flex items-center gap-2 rounded-full border border-[#EEF0F4] bg-card py-1 pr-3 pl-1.5 shadow-float">
          <span className="grid size-8 place-items-center rounded-full bg-primary text-[11px] font-extrabold text-white">
            {actor.initials}
          </span>
          <span className="hidden text-xs font-extrabold text-foreground sm:inline">
            {actor.name.split(" ")[0]}
          </span>
        </div>
      </div>
    </header>
  );
}
