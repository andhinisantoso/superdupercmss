"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronRight, PanelLeftClose, PanelLeftOpen } from "lucide-react";

import { NAV_SECTIONS, type NavItem } from "@/components/layout/nav-config";
import { cn } from "@/lib/utils";

function isItemActive(item: NavItem, pathname: string) {
  if (item.children) {
    return pathname === item.href || pathname.startsWith(`${item.href}/`);
  }
  return pathname === item.href || pathname.startsWith(`${item.href}/`);
}

interface SidebarProps {
  collapsed: boolean;
  mobileOpen: boolean;
  onToggleCollapse: () => void;
  onNavigate: () => void;
}

export function Sidebar({
  collapsed,
  mobileOpen,
  onToggleCollapse,
  onNavigate,
}: SidebarProps) {
  const pathname = usePathname();
  const [openGroups, setOpenGroups] = React.useState<Record<string, boolean>>(
    {},
  );

  return (
    <aside
      aria-label="Main navigation"
      className={cn(
        "fixed inset-y-0 left-0 z-50 flex w-[268px] shrink-0 flex-col overflow-y-auto rounded-r-[28px] bg-card p-4 shadow-card transition-[transform,width] duration-200 lg:sticky lg:top-5 lg:z-auto lg:h-[calc(100dvh-2.5rem)] lg:translate-x-0 lg:rounded-[30px] lg:px-3.5 lg:py-[22px] print:hidden",
        collapsed ? "lg:w-[76px]" : "lg:w-[248px]",
        mobileOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0",
      )}
    >
      <div
        className={cn(
          "flex flex-wrap items-center gap-3 px-1.5 pb-6",
          collapsed && "lg:justify-center lg:px-0",
        )}
      >
        <span className="grid size-10 shrink-0 place-items-center rounded-[15px] bg-[linear-gradient(135deg,#0C8C8E,#133242)] text-lg font-black text-white shadow-[0_8px_18px_rgb(12_140_142/0.2)]">
          K
        </span>
        <div className={cn("min-w-0", collapsed && "lg:hidden")}>
          <p className="m-0 truncate text-[17px] font-extrabold tracking-[-0.5px] text-ink">
            Kodecoon
          </p>
          <p className="m-0 mt-0.5 text-[11px] text-muted-foreground">
            Education Super CMS
          </p>
        </div>
        <button
          type="button"
          onClick={onToggleCollapse}
          aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
          className={cn(
            "ml-auto hidden size-7 shrink-0 place-items-center rounded-full border border-border bg-card text-ink transition-colors hover:bg-secondary lg:grid",
            collapsed && "lg:mx-auto lg:ml-0 lg:mt-1",
          )}
        >
          {collapsed ? (
            <PanelLeftOpen className="size-3.5" />
          ) : (
            <PanelLeftClose className="size-3.5" />
          )}
        </button>
      </div>

      <nav className="flex flex-col gap-1.5">
        {NAV_SECTIONS.map((section) => (
          <React.Fragment key={section.label}>
            <p
              className={cn(
                "px-3.5 pt-3.5 pb-2 text-[10px] font-extrabold tracking-[0.15em] text-slate-400",
                collapsed && "lg:hidden",
              )}
            >
              {section.label}
            </p>

            {section.items.map((item) => {
              const active = isItemActive(item, pathname);
              const Icon = item.icon;

              if (item.children) {
                const groupOpen = openGroups[item.href] ?? active;

                return (
                  <div key={item.href} className="flex flex-col gap-0.5">
                    <button
                      type="button"
                      onClick={() =>
                        setOpenGroups((current) => ({
                          ...current,
                          [item.href]: !groupOpen,
                        }))
                      }
                      aria-expanded={groupOpen}
                      title={collapsed ? item.label : undefined}
                      className={cn(
                        "flex min-h-[44px] w-full items-center gap-3 rounded-[13px] px-3 py-2.5 text-left text-[13px] font-semibold text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground",
                        active && "bg-primary-soft font-extrabold text-primary",
                        collapsed && "lg:justify-center lg:gap-0 lg:px-0",
                      )}
                    >
                      <Icon className="size-[18px] shrink-0" strokeWidth={2.2} />
                      <span className={cn("truncate", collapsed && "lg:hidden")}>
                        {item.label}
                      </span>
                      <span
                        className={cn(
                          "ml-auto inline-flex transition-transform",
                          groupOpen && "rotate-90",
                          collapsed && "lg:hidden",
                        )}
                      >
                        <ChevronRight className="size-3.5" />
                      </span>
                    </button>

                    <div
                      className={cn(
                        "flex flex-col gap-0.5 pl-2",
                        !groupOpen && "hidden",
                        collapsed && "lg:hidden",
                      )}
                    >
                      {item.children.map((child) => {
                        const childActive =
                          pathname === child.href ||
                          pathname.startsWith(`${child.href}/`);

                        return (
                          <Link
                            key={child.href}
                            href={child.href}
                            onClick={onNavigate}
                            className={cn(
                              "flex min-h-[38px] items-center rounded-[10px] px-2.5 py-2 text-xs font-semibold text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground",
                              childActive &&
                                "bg-primary/10 font-extrabold text-primary",
                            )}
                          >
                            {child.label}
                          </Link>
                        );
                      })}
                    </div>
                  </div>
                );
              }

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={onNavigate}
                  title={collapsed ? item.label : undefined}
                  className={cn(
                    "flex min-h-[44px] items-center gap-3 rounded-[13px] px-3 py-2.5 text-[13px] font-semibold text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground",
                    active && "bg-primary-soft font-extrabold text-primary",
                    collapsed && "lg:justify-center lg:gap-0 lg:px-0",
                  )}
                >
                  <Icon className="size-[18px] shrink-0" strokeWidth={2.2} />
                  <span className={cn("truncate", collapsed && "lg:hidden")}>
                    {item.label}
                  </span>
                </Link>
              );
            })}
          </React.Fragment>
        ))}
      </nav>
    </aside>
  );
}
