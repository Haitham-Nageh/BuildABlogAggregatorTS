import { User } from "../lib/auth";
import { getFeedFollowsForUser } from "../lib/db/queries/feed_follows";

export async function handlerFollowing(cmdName: string, user: User, ...args: string[]) {

  const follows = await getFeedFollowsForUser(user.id);

  if (follows.length === 0) {

    console.log("Not following any feeds.");

    return;

  }

  console.log(`Feeds followed by ${user.name}:`);

  follows.forEach(f => console.log(`* ${f.feedName}`));

}
