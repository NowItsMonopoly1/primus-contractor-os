import { createClient } from '@clickhouse/client';
export const ch = () => {
  if (!process.env.CLICKHOUSE_URL) throw new Error('CLICKHOUSE_URL missing');
  return createClient({
    host: process.env.CLICKHOUSE_URL!,
    username: process.env.CLICKHOUSE_USER || 'default',
    password: process.env.CLICKHOUSE_PASSWORD || '',
  });
};
