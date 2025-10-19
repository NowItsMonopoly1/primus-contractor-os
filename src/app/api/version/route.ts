export const runtime = 'edge';

export async function GET() {
  const data = {
    commit: process.env.VERCEL_GIT_COMMIT_SHA || null,
    branch: process.env.VERCEL_GIT_COMMIT_REF || null,
    repo: process.env.VERCEL_GIT_REPO_SLUG || null,
    builtAt: new Date().toISOString()
  };
  return new Response(JSON.stringify(data, null, 2), {
    headers: { 'content-type': 'application/json' }
  });
}
