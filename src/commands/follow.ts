import { User } from "../lib/auth";
import { getFeedByUrl } from "../lib/db/queries/feeds";
import { createFeedFollow } from "../lib/db/queries/feed_follows";
export async function handlerFollow(cmdName: string, user: User, ...args: string[]) {

  if (!args[0]) throw new Error("URL is required"); 

  const feed = await getFeedByUrl(args[0]);

  if (!feed) throw new Error("Feed not found");

  const follow = await createFeedFollow(user.id, feed.id);

  console.log(`User ${follow.userName} is now following ${follow.feedName}`);

}
