// src/app/api/team/remove/route.ts
import { NextResponse } from "next/server";
import { getCurrentUser } from "@/src/lib/auth";
import { ensureTeamForUser, removeMember } from "@/src/lib/team";

export async function POST(req: Request) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { teamId, email } = await req.json();
  if (!teamId || !email) {
    return NextResponse.json({ error: "Missing fields" }, { status: 400 });
  }

  const team = await ensureTeamForUser(user);
  if (team.id !== teamId) {
    return NextResponse.json({ error: "Not team owner" }, { status: 403 });
  }

  // Prevent owner from removing themselves
  if (email.toLowerCase() === user.email.toLowerCase()) {
    return NextResponse.json({ error: "Cannot remove team owner" }, { status: 400 });
  }

  await removeMember(teamId, email);

  return NextResponse.json({ ok: true, removed: email });
}
