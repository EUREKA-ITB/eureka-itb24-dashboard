import { defineConfig } from 'drizzle-kit';

import { envServer } from '-/lib/env/server';

export default defineConfig({
  schema: './src/lib/server/db/schema.ts',
  out: './src/migrations',
  dialect: 'postgresql',
  dbCredentials: {
    url: envServer.DATABASE_URL,
  },
  verbose: true,
  strict: true,
});
