// src/app/api/feed/route.ts
import { NextRequest } from 'next/server';
import { kvGet } from '@/src/lib/kv';

export const runtime = 'edge'; // fast SSE

export async function GET(req: NextRequest) {
  const stream = new ReadableStream({
    async start(controller) {
      const enc = new TextEncoder();
      controller.enqueue(enc.encode(`retry: 10000\n`)); // backoff for clients

      // Emit a boot message
      controller.enqueue(enc.encode(`event: boot\ndata: ${JSON.stringify({ at: new Date().toISOString() })}\n\n`));

      // Minimal demo: poll KV every 5s and emit a digest item
      const timer = setInterval(async () => {
        const snap = await kvGet<any>('wallet_rankings:latest');
        const top = snap?.wallets?.[0];
        if (top) {
          controller.enqueue(enc.encode(`event: signal\ndata: ${JSON.stringify({
            t: new Date().toISOString(),
            type: 'whale_update',
            wallet: top.wallet,
            vol24h: top.vol24h,
            pnl7d: top.pnl7d
          })}\n\n`));
        }
      }, 5000);

      // keepalive every 15s
      const ping = setInterval(()=> controller.enqueue(enc.encode(`:\n\n`)), 15000);

      // close
      const close = () => { clearInterval(timer); clearInterval(ping); controller.close(); };
      // @ts-ignore
      req.signal?.addEventListener?.('abort', close);
    }
  });

  return new Response(stream, {
    headers: {
      'content-type': 'text/event-stream',
      'cache-control': 'no-cache, no-transform',
      'connection': 'keep-alive',
      'x-accel-buffering': 'no'
    }
  });
}
