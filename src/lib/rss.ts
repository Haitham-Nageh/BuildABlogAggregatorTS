import fetch from "node-fetch";
import { XMLParser } from "fast-xml-parser";

export type RSSItem = {
  title: string;
  link: string;
  description: string;
  pubDate: string;
};

export type RSSFeed = {
  channel: {
    title: string;
    link: string;
    description: string;
    item: RSSItem[];
  };
};

export async function fetchFeed(feedURL: string): Promise<RSSFeed> {
  const res = await fetch(feedURL, {
    headers: { "User-Agent": "gator" }
  });
  const text = await res.text();
  const parser = new XMLParser({ ignoreAttributes: false, attributeNamePrefix: "" });
  const parsed = parser.parse(text);

  if (!parsed.rss || !parsed.rss.channel) {
    throw new Error("Invalid RSS feed");
  }

  const channel = parsed.rss.channel;
  const items: RSSItem[] = [];

  let rawItems = channel.item || [];
  if (!Array.isArray(rawItems)) rawItems = [rawItems];

  for (const item of rawItems) {
    if (!item.title || !item.link || !item.description || !item.pubDate) continue;
    items.push({
      title: item.title,
      link: item.link,
      description: item.description,
      pubDate: item.pubDate
    });
  }

  return {
    channel: {
      title: channel.title || "",
      link: channel.link || "",
      description: channel.description || "",
      item: items
    }
  };
}

