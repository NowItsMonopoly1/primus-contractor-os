import { NextResponse } from 'next/server';
import { walletNarrative } from '@/lib/ai';
export async function POST(req: Request){
  const { wallets } = await req.json().catch(()=>({wallets:[]}));
  return NextResponse.json({ narrative: walletNarrative(wallets || []) });
}
