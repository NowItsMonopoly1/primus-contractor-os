// src/app/api/auth/api-keys/list/route.ts
import { NextResponse } from "next/server";
import { getCurrentUser } from "@/src/lib/auth";
import { listApiKeysForUser } from "@/src/lib/apiKeys";

export async function GET() {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const keys = await listApiKeysForUser(user.id);

  return NextResponse.json({
    keys: keys.map((k) => ({
      createdAt: k.createdAt,
      // don't send raw hash
      last4: k.keyHash.slice(-4),
    })),
  });
}
