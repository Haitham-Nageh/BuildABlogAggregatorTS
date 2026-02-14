import { getUserByName } from "../lib/db/queries/users";
import { setUser } from "../config";

export async function handlerLogin(cmdName: string, ...args: string[]) {
  if (!args[0]) throw new Error("Username is required");

  const user = await getUserByName(args[0]);
  if (!user) throw new Error("User does not exist");

  await setUser(user.name);
  console.log(`Logged in as: ${user.name}`);
}
