// Mock KV for local development without Vercel KV credentials
const localCache = new Map<string, any>();

// Check if we're in a Vercel environment with KV configured
const hasVercelKV = process.env.KV_REST_API_URL && process.env.KV_REST_API_TOKEN;

let kv: any;
if (hasVercelKV) {
  // Use real Vercel KV if available
  const vercelKV = require('@vercel/kv');
  kv = vercelKV.kv;
} else {
  // Use mock for local development
  kv = {
    get: async (key: string) => localCache.get(key) || null,
    set: async (key: string, value: any, options?: any) => {
      localCache.set(key, value);
      return 'OK';
    }
  };
}

export const kvGet = async <T>(key: string) => (await kv.get<T>(key)) || null;
export const kvSet = async (key: string, value: any, ttlSec?: number) =>
  ttlSec ? kv.set(key, value, { ex: ttlSec }) : kv.set(key, value);
