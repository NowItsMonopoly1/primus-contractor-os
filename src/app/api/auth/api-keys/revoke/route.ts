// src/app/api/auth/api-keys/revoke/route.ts
import { NextResponse } from "next/server";
import { getCurrentUser } from "@/src/lib/auth";
import { revokeApiKey } from "@/src/lib/apiKeys";

export async function POST(req: Request) {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { apiKey } = await req.json();
  if (!apiKey) {
    return NextResponse.json({ error: "Missing apiKey" }, { status: 400 });
  }

  const ok = await revokeApiKey(user.id, apiKey);
  if (!ok) {
    return NextResponse.json({ error: "Key not found or not owned" }, { status: 404 });
  }

  return NextResponse.json({ revoked: true });
}
