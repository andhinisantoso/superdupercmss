import { AppShell } from "@/components/layout/app-shell";
import { getCurrentUser } from "@/server/auth/current-user";

export default async function ConsoleLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const actor = await getCurrentUser();

  return (
    <AppShell
      actor={{
        name: actor.name,
        initials: actor.initials,
        branchName: actor.branchName,
      }}
    >
      {children}
    </AppShell>
  );
}
