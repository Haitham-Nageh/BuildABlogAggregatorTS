import { getNextFeedToFetch, markFeedFetched } from "../lib/db/queries/feeds";
import { fetchFeed } from "../lib/rss";
import { createPost } from "../lib/db/queries/posts";

function parseDuration(durationStr: string): number {
  const regex = /^(\d+)(ms|s|m|h)$/;
  const match = durationStr.match(regex);
  if (!match) throw new Error(`Invalid duration: ${durationStr}`);
  
  const value = parseInt(match[1]);
  const unit = match[2];

  switch (unit) {
    case "ms": return value;
    case "s":  return value * 1000;
    case "m":  return value * 60 * 1000;
    case "h":  return value * 60 * 60 * 1000;
    default:   return 0;
  }
}

async function scrapeFeeds() {
  const feed = await getNextFeedToFetch();
  if (!feed) {
    console.log("No feeds found to fetch.");
    return;
  }

  console.log(`\n--- Fetching feed: ${feed.name} ---`);
  await markFeedFetched(feed.id);
  
  try {
    const rssData = await fetchFeed(feed.url);
    
for (const item of rssData.channel.item) {
    const publishedAt = item.pubDate ? new Date(item.pubDate) : null;
    
    await createPost({
      title: item.title,
      url: item.link,
      description: item.description || "",
      published_at: isNaN(publishedAt?.getTime() ?? 0) ? null : publishedAt,
      feed_id: feed.id,
    });
}
console.log(`Saved ${rssData.channel.item.length} posts from ${feed.name}`);

  } catch (err: any) {
    console.error(`Couldn't fetch feed ${feed.name}: ${err.message}`);
  }
}

export async function handlerAgg(cmdName: string, ...args: string[]) {

  if (!args[0]) throw new Error("Usage: agg <time_between_reqs>"); 

  const timeBetweenRequests = parseDuration(args[0]);

  console.log(`Collecting feeds every ${args[0]}...`);

  scrapeFeeds().catch(console.error);

  const interval = setInterval(() => {

    scrapeFeeds().catch(console.error);

  }, timeBetweenRequests);

  await new Promise<void>((resolve) => {

    process.on("SIGINT", () => {

      console.log("\nShutting down feed aggregator...");

      clearInterval(interval);

      resolve();

    });

  });

}

