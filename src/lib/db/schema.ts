import { pgTable, serial, integer, text, timestamp, uniqueIndex } from "drizzle-orm/pg-core";

export const users = pgTable("users", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  created_at: timestamp("created_at").defaultNow().notNull(),
  updated_at: timestamp("updated_at").defaultNow().notNull(),
}, (table) => ({
  unique_name: uniqueIndex("users_name_idx").on(table.name),
}));

export const feeds = pgTable("feeds", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  url: text("url").notNull(),
  user_id: integer("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  last_fetched_at: timestamp("last_fetched_at"),
  created_at: timestamp("created_at").defaultNow().notNull(),
  updated_at: timestamp("updated_at").defaultNow().notNull(),
}, (table) => ({
  unique_url: uniqueIndex("feeds_url_idx").on(table.url),
}));

export const feedFollows = pgTable("feed_follows", {
  id: serial("id").primaryKey(),
  created_at: timestamp("created_at").defaultNow().notNull(),
  updated_at: timestamp("updated_at").defaultNow().notNull(),
  user_id: integer("user_id")
    .notNull()
    .references(() => users.id, { onDelete: "cascade" }),
  feed_id: integer("feed_id")
    .notNull()
    .references(() => feeds.id, { onDelete: "cascade" }),
}, (table) => ({
  user_feed_unique: uniqueIndex("user_feed_unique_idx").on(table.user_id, table.feed_id),
}));
export const posts = pgTable("posts", {
  id: serial("id").primaryKey(),
  created_at: timestamp("created_at").defaultNow().notNull(),
  updated_at: timestamp("updated_at").defaultNow().notNull(),
  title: text("title").notNull(),
  url: text("url").notNull().unique(),
  description: text("description"),
  published_at: timestamp("published_at"),
  feed_id: integer("feed_id")
    .notNull()
    .references(() => feeds.id, { onDelete: "cascade" }),
});
