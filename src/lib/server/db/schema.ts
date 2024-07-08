import { pgTable, text, uuid, varchar } from 'drizzle-orm/pg-core';

export const users = pgTable('users', {
  id: uuid('id').primaryKey().defaultRandom(),
  email: text('email').notNull(),
  fullName: text('full_name').notNull(),
});

export const passwords = pgTable('passwords', {
  id: uuid('id')
    .references(() => users.id, { onDelete: 'cascade' })
    .primaryKey(),
  password: text('password').notNull(),
  resetToken: varchar('reset_token', { length: 6 }),
});
