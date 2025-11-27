// src/app/api/auth/api-keys/create/route.ts
import { NextResponse } from "next/server";
import { getCurrentUser } from "@/src/lib/auth";
import { createApiKeyForUser } from "@/src/lib/apiKeys";

export async function POST() {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const apiKey = await createApiKeyForUser(user.id);

  // Return the plain key ONCE – user must copy it now
  return NextResponse.json({ apiKey });
}
