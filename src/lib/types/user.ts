import type { InferInsertModel, InferSelectModel } from 'drizzle-orm';

import type { users } from '-/lib/server/db/schema';

export type TUserTierEnum = TSelectUser['tier'];

export type User = TSelectUser;

export type TSelectUser = InferSelectModel<typeof users>;
export type TInsertUser = InferInsertModel<typeof users>;
