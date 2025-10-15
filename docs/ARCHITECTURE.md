# Architecture
Ingest (Helius/Webhooks) -> ClickHouse (features) -> Score Cron -> KV Snapshot -> API -> UI.
Vercel Cron triggers /api/cron/score every 15m (authorized).
ClickHouse client in src/lib/db.ts. KV in src/lib/kv.ts. Scoring in src/lib/score.ts.
