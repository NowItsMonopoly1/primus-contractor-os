export function assertInternalAuth(req: Request){
  const token = process.env.PRIMUS_INTERNAL_TOKEN;
  const hdr = new Headers(req.headers).get('authorization') || '';
  if (!token || hdr !== `Bearer ${token}`) throw new Error('Unauthorized');
}
