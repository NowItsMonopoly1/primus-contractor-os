// src/lib/apiKeys.ts
import crypto from "crypto";

/**
 * Minimal in-memory store as a default.
 * 🔁 Replace with Prisma/Supabase/etc for persistence.
 */
type ApiKeyRecord = {
  keyHash: string;
  userId: string;
  createdAt: number;
  revoked: boolean;
};

const apiKeyStore = new Map<string, ApiKeyRecord>(); // keyHash -> record

export function generateApiKey(): string {
  return "primus_" + crypto.randomBytes(24).toString("hex");
}

export async function createApiKeyForUser(userId: string): Promise<string> {
  const apiKey = generateApiKey();
  const keyHash = hashApiKey(apiKey);

  apiKeyStore.set(keyHash, {
    keyHash,
    userId,
    createdAt: Date.now(),
    revoked: false,
  });

  return apiKey;
}

export async function revokeApiKey(userId: string, key: string): Promise<boolean> {
  const keyHash = hashApiKey(key);
  const record = apiKeyStore.get(keyHash);
  if (!record || record.userId !== userId) return false;
  record.revoked = true;
  apiKeyStore.set(keyHash, record);
  return true;
}

export async function listApiKeysForUser(userId: string): Promise<ApiKeyRecord[]> {
  return Array.from(apiKeyStore.values()).filter(
    (r) => r.userId === userId && !r.revoked
  );
}

export async function validateApiKey(key: string): Promise<ApiKeyRecord | null> {
  const keyHash = hashApiKey(key);
  const record = apiKeyStore.get(keyHash);
  if (!record || record.revoked) return null;
  return record;
}

function hashApiKey(key: string): string {
  return crypto.createHash("sha256").update(key).digest("hex");
}
