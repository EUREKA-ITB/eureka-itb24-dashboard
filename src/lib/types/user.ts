import type { InferInsertModel, InferSelectModel } from 'drizzle-orm';

import type { users } from '-/lib/server/db/schema';

export interface User {
  id: string;
  email: string;
  fullName: string;
}

export type TSelectUser = InferSelectModel<typeof users>;
export type TInsertUser = InferInsertModel<typeof users>;
