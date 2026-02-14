import { db } from "./db";
import { users } from "./db/schema";
import { eq } from "drizzle-orm";
import { readConfig } from "../config";
export type User = typeof users.$inferSelect;

export type UserCommandHandler = (
  cmdName: string,
  user: User,
  ...args: string[]
) => Promise<void>;

type CommandHandler = (cmdName: string, ...args: string[]) => Promise<void>;export function middlewareLoggedIn(handler: UserCommandHandler): CommandHandler {

  return async (cmdName: string, ...args: string[]) => {

    const user = await getCurrentUser();

    if (!user) {

      throw new Error("No user logged in");

    }
    return await handler(cmdName, user, ...args);

  };

}
export async function getCurrentUser() {
  const config = readConfig();
  if (!config.currentUserName) {
    throw new Error("No user currently logged in");
  }

  const user = await db
    .select()
    .from(users)
    .where(eq(users.name, config.currentUserName));

  if (!user[0]) {
    throw new Error("Current user not found in database");
  }

  return user[0];
}

