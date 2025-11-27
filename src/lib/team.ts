// src/lib/team.ts
import type { PrimusUser } from "./auth";

export type TeamRole = "owner" | "analyst" | "viewer";

export type Team = {
  id: string;
  ownerId: string;
  name: string;
};

export type TeamMember = {
  teamId: string;
  email: string;
  role: TeamRole;
};

/**
 * In-memory stores for demo.
 * 🔁 Replace with database (Prisma/Supabase) in production.
 */
const teams = new Map<string, Team>(); // teamId -> team
const members: TeamMember[] = [];

/**
 * Create a team for a user (if not exists).
 */
export async function ensureTeamForUser(user: PrimusUser): Promise<Team> {
  const existing = Array.from(teams.values()).find((t) => t.ownerId === user.id);
  if (existing) return existing;

  const id = "team_" + Math.random().toString(36).slice(2);
  const team: Team = { id, ownerId: user.id, name: `${user.email.split("@")[0]}'s Team` };
  teams.set(id, team);

  members.push({
    teamId: id,
    email: user.email,
    role: "owner",
  });

  return team;
}

export async function inviteMember(teamId: string, email: string, role: TeamRole) {
  members.push({ teamId, email: email.toLowerCase(), role });
}

export async function listMembers(teamId: string): Promise<TeamMember[]> {
  return members.filter((m) => m.teamId === teamId);
}

export async function removeMember(teamId: string, email: string) {
  const idx = members.findIndex(
    (m) => m.teamId === teamId && m.email === email.toLowerCase()
  );
  if (idx !== -1) {
    members.splice(idx, 1);
  }
}
