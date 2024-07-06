import { pgTable, text, uuid } from "drizzle-orm/pg-core";

export const users = pgTable("users", {
  id: uuid("id").primaryKey().defaultRandom(),
  username: text("username").notNull(),
  fullName: text("full_name").notNull(),
});

export const passwords = pgTable("passwords", {
  id: uuid("id")
    .references(() => users.id, { onDelete: "cascade" })
    .primaryKey(),
  password: text("password").notNull(),
});
