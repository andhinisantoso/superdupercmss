"use client";

import * as React from "react";
import { Suspense } from "react";

import { Sidebar } from "@/components/layout/sidebar";
import { Topbar, type TopbarActor } from "@/components/layout/topbar";

export function AppShell({
  actor,
  children,
}: {
  actor: TopbarActor;
  children: React.ReactNode;
}) {
  const [collapsed, setCollapsed] = React.useState(false);
  const [mobileOpen, setMobileOpen] = React.useState(false);

  return (
    <div className="min-h-dvh bg-background p-0 lg:p-5 print:block print:p-0">
      <div className="mx-auto flex min-h-dvh w-full max-w-[1720px] gap-0 lg:min-h-0 lg:gap-[22px]">
        {mobileOpen ? (
          <button
            type="button"
            aria-label="Close navigation"
            onClick={() => setMobileOpen(false)}
            className="fixed inset-0 z-40 bg-ink/40 backdrop-blur-[2px] lg:hidden"
          />
        ) : null}

        <Suspense fallback={<div className="hidden lg:block lg:w-[248px] lg:shrink-0" />}>
          <Sidebar
            collapsed={collapsed}
            mobileOpen={mobileOpen}
            onToggleCollapse={() => setCollapsed((current) => !current)}
            onNavigate={() => setMobileOpen(false)}
          />
        </Suspense>

        <div className="min-w-0 flex-1 px-4 pb-8 pt-0 sm:px-5 lg:px-1 lg:pt-0 print:px-0">
          <Suspense fallback={<div className="mb-6 h-[56px] lg:h-[62px]" />}>
            <Topbar
              actor={actor}
              onOpenSidebar={() => setMobileOpen(true)}
            />
          </Suspense>
          <main className="min-w-0">{children}</main>
        </div>
      </div>
    </div>
  );
}
