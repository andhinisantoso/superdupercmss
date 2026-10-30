import { programSeed } from "../data/program-seed";
import { assertCan } from "../policies/can";
import { getCurrentUser } from "../auth/current-user";

const PROGRAM_BRANCH = { id: "branch-setiabudi" } as const;

export async function getProgramTracks() {
  const user = await getCurrentUser();
  assertCan(user, "program.read", { branchId: PROGRAM_BRANCH.id });
  return programSeed;
}

export async function getProgramTrackById(id: string) {
  const user = await getCurrentUser();
  assertCan(user, "program.read", { branchId: PROGRAM_BRANCH.id });
  const track = programSeed.find(p => p.id === id);
  if (!track) throw new Error("Program track not found");
  return track;
}