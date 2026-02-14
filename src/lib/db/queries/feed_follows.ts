import { db } from "../index";
import { feedFollows, feeds, users } from "../schema";
import { eq, and } from "drizzle-orm";

export async function createFeedFollow(user_id: number, feed_id: number) {
  const [inserted] = await db.insert(feedFollows)
    .values({ user_id, feed_id })
    .returning();

  return await db
    .select({
      id: feedFollows.id,
      feedName: feeds.name,
      userName: users.name,
    })
    .from(feedFollows)
    .innerJoin(feeds, eq(feedFollows.feed_id, feeds.id))
    .innerJoin(users, eq(feedFollows.user_id, users.id))
    .where(eq(feedFollows.id, inserted.id))
    .then(res => res[0]);
}

export async function getFeedFollowsForUser(user_id: number) {
  return await db
    .select({
      feedName: feeds.name,
      userName: users.name,
    })
    .from(feedFollows)
    .innerJoin(feeds, eq(feedFollows.feed_id, feeds.id))
    .innerJoin(users, eq(feedFollows.user_id, users.id))
    .where(eq(feedFollows.user_id, user_id));
}
export async function deleteFeedFollow(userId: number, feedUrl: string) {

  await db.delete(feedFollows)

    .where(

      and(

        eq(feedFollows.user_id, userId),

        eq(

          feedFollows.feed_id,

          db.select({ id: feeds.id }).from(feeds).where(eq(feeds.url, feedUrl))

        )

      )

    );

}
