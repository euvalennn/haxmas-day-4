import { sqliteTable, integer, text } from "drizzle-orm/sqlite-core";

export const presents = sqliteTable("presents", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  present: text("present").notNull(),
  from: text("from").notNull(),
  to: text("to").notNull(),
  createdAt: integer("created_at").notNull(),
});
