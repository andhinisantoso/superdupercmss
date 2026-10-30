// Di server/queries/dashboard.ts (jika Anda memodifikasinya untuk baca database beneran)
export async function getDashboardData() {
  const user = await getCurrentUser();
  
  if (!user) throw new Error("Unauthorized"); // Hentikan jika user undefined
  
  // Sekarang user.branchId aman dipanggil
  // const data = await db.dashboard.findMany({ where: { branchId: user.branchId } });
}

export type Role =
  | "super_admin"
  | "general_manager"
  | "central_manager"
  | "teacher"
  | "parent";

export interface Actor {
  id: string;
  name: string;
  initials: string;
  role: Role;
  roleLabel: string;
  branchId: string | null;
  branchName: string;
}

const DEV_ACTOR: Actor = {
  id: "user-alexandra",
  name: "Alexandra R.",
  initials: "AR",
  role: "central_manager",
  roleLabel: "Central Manager",
  branchId: "branch-setiabudi",
  branchName: "Setiabudi",
};

// Phase 5 replaces this with the Better Auth session. Until then every
// server call resolves to the seeded dev user in one place.
export async function getCurrentUser(): Promise<Actor> {
  return DEV_ACTOR;
}
