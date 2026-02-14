import { createUser, getUserByName } from "../lib/db/queries/users";
import { setUser } from "../config";

export async function handlerRegister(cmdName: string, ...args: string[]) {
  if (!args[0]) throw new Error("Username is required");

  const existingUser = await getUserByName(args[0]);
  if (existingUser) throw new Error("User already exists");

  const user = await createUser(args[0]);
  await setUser(user.name);

  console.log(`User created: ${JSON.stringify(user, null, 2)}`);
}
