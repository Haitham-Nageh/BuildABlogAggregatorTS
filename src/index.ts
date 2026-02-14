import { handlerLogin } from "./commands/login";
import { handlerRegister } from "./commands/register";
import { handlerReset } from "./commands/reset";
import { handlerUsers } from "./commands/users";
import { handlerAgg } from "./commands/agg";
import { handlerAddFeed } from "./commands/addfeed";
import { handlerFeeds } from "./commands/feeds";
import { handlerFollow } from "./commands/follow";
import { handlerFollowing } from "./commands/following";
import { middlewareLoggedIn } from "./lib/auth";
import { handlerUnfollow } from "./commands/unfollow";
import { handlerBrowse } from "./commands/browse";
type CommandHandler = (cmdName: string, ...args: string[]) => Promise<void>;

const commands: Record<string, CommandHandler> = {
  login: handlerLogin,
  register: handlerRegister,
  reset: handlerReset,
  users: handlerUsers,
  agg: handlerAgg,
  feeds: handlerFeeds,
addfeed: middlewareLoggedIn(handlerAddFeed),
  follow: middlewareLoggedIn(handlerFollow),
  following: middlewareLoggedIn(handlerFollowing),
unfollow: middlewareLoggedIn(handlerUnfollow),
browse: middlewareLoggedIn(handlerBrowse),
};

async function runCommand(
  registry: Record<string, CommandHandler>,
  cmdName: string,
  ...args: string[]
) {
  const handler = registry[cmdName];
  if (!handler) throw new Error("Unknown command");
  await handler(cmdName, ...args);
}

async function main() {
  const args = process.argv.slice(2);
  if (!args[0]) {
    console.error("Not enough arguments provided");
    process.exit(1);
  }

  const cmdName = args[0];
  const cmdArgs = args.slice(1);

  try {
    await runCommand(commands, cmdName, ...cmdArgs);
  } catch (err: any) {
    console.error(err.message);
    process.exit(1);
  }

  process.exit(0);
}

main();
