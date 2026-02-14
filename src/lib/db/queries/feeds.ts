import { db } from "../index";
import { feeds,users } from "../schema";
import { eq,asc,sql } from "drizzle-orm";
export async function createFeed(name: string, url: string, user_id: number) {
  const result = await db
    .insert(feeds)
    .values({ name, url, user_id })
    .returning();
  return result[0];
}

export async function getAllFeeds() {
  return await db
    .select({
      feedName: feeds.name,
      feedUrl: feeds.url,
      userName: users.name,
    })
    .from(feeds)
    .innerJoin(users, eq(feeds.user_id, users.id));
}
export async function getFeedByUrl(url: string) {
  const result = await db.select().from(feeds).where(eq(feeds.url, url));
  return result[0];
}
export async function getNextFeedToFetch() {
  const result = await db
    .select()
    .from(feeds)
    .orderBy(sql`${feeds.last_fetched_at} ASC NULLS FIRST`)
    .limit(1);
  return result[0];
}

export async function markFeedFetched(feedId: number) {
  await db
    .update(feeds)
    .set({ 
        last_fetched_at: new Date(),
        updated_at: new Date() 
    })
    .where(eq(feeds.id, feedId));
}
