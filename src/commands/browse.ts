import { User } from "../lib/auth";
import { getPostsForUser } from "../lib/db/queries/posts";

export async function handlerBrowse(cmdName: string, user: User, ...args: string[]) {
  const limit = args[0] ? parseInt(args[0]) : 2;
  const userPosts = await getPostsForUser(user.id, limit);

  if (userPosts.length === 0) {
    console.log("No posts found. Try following some feeds first!");
    return;
  }

  console.log(`--- Latest ${userPosts.length} posts for ${user.name} ---`);
  userPosts.forEach((p) => {
    console.log(`\n[${p.feedName}] ${p.title}`);
    console.log(`Published: ${p.published_at?.toLocaleString()}`);
    console.log(`Link: ${p.url}`);
    console.log(`Desc: ${p.description?.substring(0, 100)}...`);
  });
}
