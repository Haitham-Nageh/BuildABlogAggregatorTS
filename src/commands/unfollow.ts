import { User } from "../lib/auth";
import { deleteFeedFollow } from "../lib/db/queries/feed_follows";

export async function handlerUnfollow(cmdName: string, user: User, ...args: string[]) {
  const url = args[0];
  if (!url) {
    throw new Error("Feed URL is required to unfollow");
  }

  await deleteFeedFollow(user.id, url);
  
  console.log(`Successfully unfollowed feed: ${url}`);
}
