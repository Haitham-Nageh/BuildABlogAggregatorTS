import { User } from "../lib/auth";

import { createFeed } from "../lib/db/queries/feeds";

import { createFeedFollow } from "../lib/db/queries/feed_follows";

import { feeds } from "../lib/db/schema";

export type Feed = typeof feeds.$inferSelect;

export function printFeed(feed: Feed, user: User) {

  console.log(`Feed ID: ${feed.id}`);

  console.log(`Name: ${feed.name}`);

  console.log(`URL: ${feed.url}`);

  console.log(`Added by: ${user.name}`);

  console.log(`Created at: ${feed.created_at}`);

  console.log(`Updated at: ${feed.updated_at}`);

}
export async function handlerAddFeed(cmdName: string, user: User, ...args: string[]) {

  if (!args[0] || !args[1]) {

    throw new Error("Name and URL are required");

  }

  const name = args[0];

  const url = args[1];

  const feed = await createFeed(name, url, user.id);

  printFeed(feed, user);

  await createFeedFollow(user.id, feed.id);

  console.log(`Successfully followed: ${feed.name}`);

}
