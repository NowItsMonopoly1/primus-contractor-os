import { kv } from '@vercel/kv';

/** Get a value from KV and cast to the desired type. */
export async function kvGet<T>(key: string): Promise<T | null> {
  const v = await kv.get(key);
  return (v as T) ?? null;
}

/** Set a value in KV with optional TTL (seconds). */
export async function kvSet(key: string, value: unknown, ttlSec?: number) {
  if (ttlSec) {
    return kv.set(key, value, { ex: ttlSec });
  }
  return kv.set(key, value);
}
