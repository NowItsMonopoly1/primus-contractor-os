// src/app/api/team/invite/route.ts
import { NextResponse } from "next/server";
import { getCurrentUser } from "@/src/lib/auth";
import { ensureTeamForUser, inviteMember } from "@/src/lib/team";

export async function POST(req: Request) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { teamId, email, role } = await req.json();
  if (!teamId || !email || !role) {
    return NextResponse.json({ error: "Missing fields" }, { status: 400 });
  }

  const team = await ensureTeamForUser(user);
  if (team.id !== teamId) {
    return NextResponse.json({ error: "Not team owner" }, { status: 403 });
  }

  await inviteMember(teamId, email, role);

  // TODO: Send actual email invite with magic link
  // Example: await sendTeamInviteEmail(email, team.name, role);

  return NextResponse.json({ ok: true, invited: email });
}
