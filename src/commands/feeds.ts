import { getAllFeeds } from "../lib/db/queries/feeds";

export async function handlerFeeds(cmdName: string, ...args: string[]) {
  const allFeeds = await getAllFeeds();

  if (allFeeds.length === 0) {
    console.log("No feeds found in the database.");
    return;
  }

  for (const feed of allFeeds) {
    console.log(`* Name: ${feed.feedName}`);
    console.log(`  URL:  ${feed.feedUrl}`);
    console.log(`  User: ${feed.userName}`);
    console.log("--------------------");
  }
}
