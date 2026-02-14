import { db } from "../index";
import { posts, feedFollows, feeds } from "../schema";
import { eq, desc, inArray } from "drizzle-orm";

export async function createPost(post: {
  title: string;
  url: string;
  description: string;
  published_at: Date | null;
  feed_id: number;
}) {
  try {
    await db.insert(posts).values(post).onConflictDoNothing(); 
  
  } catch (err) {
    console.error("Error saving post:", err);
  }
}

export async function getPostsForUser(userId: number, limit: number = 2) {
  return await db
    .select({
      title: posts.title,
      url: posts.url,
      description: posts.description,
      published_at: posts.published_at,
      feedName: feeds.name,
    })
    .from(posts)
    .innerJoin(feeds, eq(posts.feed_id, feeds.id))
    .innerJoin(feedFollows, eq(feeds.id, feedFollows.feed_id))
    .where(eq(feedFollows.user_id, userId))
    .orderBy(desc(posts.published_at))
    .limit(limit);
}
