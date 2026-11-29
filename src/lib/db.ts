import { neon } from '@neondatabase/serverless';

const databaseUrl = import.meta.env.DATABASE_URL;
if (!databaseUrl) {
  throw new Error('Missing DATABASE_URL environment variable.');
}

export const sql = neon(databaseUrl);
