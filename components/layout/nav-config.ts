import {
  BookOpen,
  Building2,
  CalendarDays,
  GraduationCap,
  LayoutDashboard,
  Package,
  Target,
  TrendingUp,
  type LucideIcon,
} from "lucide-react";

export interface NavLeaf {
  label: string;
  href: string;
  title: string;
  description: string;
}

export interface NavItem extends NavLeaf {
  icon: LucideIcon;
  children?: NavLeaf[];
}

export interface NavSection {
  label: string;
  items: NavItem[];
}

export const NAV_SECTIONS: NavSection[] = [
  {
    label: "WORKSPACE",
    items: [
      {
        label: "Dashboard",
        href: "/dashboard",
        icon: LayoutDashboard,
        title: "Dashboard",
        description:
          "Branch overview, credit reminders, and today's priorities.",
      },
      {
        label: "Schedule",
        href: "/schedule",
        icon: CalendarDays,
        title: "Schedule",
        description:
          "Classes, sessions, and replacement lessons across the branch.",
      },
      {
        label: "Students",
        href: "/students",
        icon: GraduationCap,
        title: "Students",
        description:
          "Student records, parents, enrollments, and credit balances.",
      },
      {
        label: "Products",
        href: "/products",
        icon: Package,
        title: "Products",
        description: "Tuition packages, pricing, credits, and validity.",
      },
      {
        label: "Program",
        href: "/program",
        icon: BookOpen,
        title: "Program",
        description: "Programs, courses, and topic roadmaps.",
      },
      {
        label: "Sales",
        href: "/sales",
        icon: Target,
        title: "Sales",
        description:
          "Trial pipeline, enrollments, rollovers, and invoice documents.",
        children: [
          {
            label: "Trial Class",
            href: "/sales/trial",
            title: "Trial Classes",
            description:
              "Trial pipeline: new, scheduled, done, converted, and lost.",
          },
          {
            label: "Enrollment",
            href: "/sales/enrollment",
            title: "Enrollments",
            description: "Create and manage enrollments, credits, and validity.",
          },
          {
            label: "Rollover",
            href: "/sales/rollover",
            title: "Rollover",
            description: "Renew packages and add credits to existing enrollments.",
          },
          {
            label: "Invoice",
            href: "/sales/invoice",
            title: "Invoices",
            description: "Draft, issue, and track invoice documents and PDFs.",
          },
        ],
      },
      {
        label: "Branch",
        href: "/branch",
        icon: Building2,
        title: "Branch Financial & Operations Report",
        description:
          "Branch revenue, operating expenses, payroll, and profitability.",
      },
      {
        label: "Performance",
        href: "/performance",
        icon: TrendingUp,
        title: "Central HQ Performance & Executive Achievements",
        description:
          "Central manager scorecard, achievements, and branch goals.",
      },
    ],
  },
];

export interface NavMatch {
  sectionLabel: string;
  item: NavItem;
  leaf: NavLeaf;
  parentLabel?: string;
}

export function findNavMatch(pathname: string): NavMatch | null {
  for (const section of NAV_SECTIONS) {
    for (const item of section.items) {
      if (item.children) {
        const child = item.children.find(
          (entry) =>
            pathname === entry.href || pathname.startsWith(`${entry.href}/`),
        );
        if (child) {
          return {
            sectionLabel: section.label,
            item,
            leaf: child,
            parentLabel: item.label,
          };
        }
      }

      if (
        pathname === item.href ||
        pathname.startsWith(`${item.href}/`)
      ) {
        return { sectionLabel: section.label, item, leaf: item };
      }
    }
  }

  return null;
}

export function findNavLeafByHref(href: string): NavMatch | null {
  for (const section of NAV_SECTIONS) {
    for (const item of section.items) {
      if (item.href === href) {
        return { sectionLabel: section.label, item, leaf: item };
      }

      const child = item.children?.find((entry) => entry.href === href);
      if (child) {
        return {
          sectionLabel: section.label,
          item,
          leaf: child,
          parentLabel: item.label,
        };
      }
    }
  }

  return null;
}
